import { router, useLocalSearchParams } from "expo-router";
import { useEffect, useRef, useState } from "react";
import { Alert, KeyboardAvoidingView, Platform, ScrollView, StyleSheet, Text, View } from "react-native";
import { colors } from "../constants/theme";
import { Conversation, Message } from "../types/chat";
import { loadConversations, saveConversations } from "../services/storageService";
import { sendMessage } from "../services/aiService";
import ChatBubble from "../components/ChatBubble";
import LoadingIndicator from "../components/LoadingIndicator";
import MessageInput from "../components/MessageInput";

function makeId(){ return `${Date.now()}-${Math.random().toString(36).slice(2,8)}`; }
function friendlyError(error:any){
  switch(error?.message){
    case "NETWORK": return "Unable to connect. Please check your internet connection.";
    case "TIMEOUT": return "The request timed out. Please try again.";
    case "INVALID_API_KEY": return "The AI service is not configured correctly.";
    case "RATE_LIMIT": return "The AI service is busy right now. Please try again shortly.";
    default: return "Unable to get a response. Please try again.";
  }
}
export default function Chat(){
  const { id } = useLocalSearchParams<{id?:string}>();
  const [conversation,setConversation]=useState<Conversation>({
    id: id || makeId(), title:"New Conversation", messages:[], createdAt:new Date().toISOString(), updatedAt:new Date().toISOString()
  });
  const [input,setInput]=useState(""); const [loading,setLoading]=useState(false); const scroll=useRef<ScrollView>(null);

  useEffect(()=>{(async()=>{
    if(!id) return;
    try{ const all=await loadConversations(); const found=all.find(c=>c.id===id); if(found) setConversation(found); }
    catch{ Alert.alert("Storage error","Could not load this conversation."); }
  })()},[id]);

  async function persist(updated:Conversation){
    const all=await loadConversations();
    const next=[updated,...all.filter(c=>c.id!==updated.id)];
    await saveConversations(next);
  }
  async function onSend(){
    const text=input.trim(); if(!text || loading) return;
    const user:Message={id:makeId(),role:"user",content:text,timestamp:new Date().toISOString()};
    const updated={...conversation,messages:[...conversation.messages,user],updatedAt:new Date().toISOString(),title:conversation.messages.length===0?text.slice(0,38):conversation.title};
    setConversation(updated); setInput(""); setLoading(true);
    try{
      await persist(updated);
      const answer=await sendMessage(updated.messages);
      const assistant:Message={id:makeId(),role:"assistant",content:answer,timestamp:new Date().toISOString()};
      const final={...updated,messages:[...updated.messages,assistant],updatedAt:new Date().toISOString()};
      setConversation(final); await persist(final);
    }catch(e){ Alert.alert("Message failed",friendlyError(e)); }
    finally{ setLoading(false); }
  }
  return (
    <KeyboardAvoidingView style={styles.root} behavior={Platform.OS==="ios"?"padding":undefined}>
      <View style={styles.header}>
        <Text onPress={()=>router.back()} style={styles.action}>‹</Text>
        <View style={styles.headerCenter}><Text style={styles.title}>AI Assistant</Text><Text style={styles.status}>Online assistant</Text></View>
        <Text onPress={()=>router.replace("/chat")} style={styles.action}>＋</Text>
      </View>
      <ScrollView ref={scroll} contentContainerStyle={styles.messages} onContentSizeChange={()=>scroll.current?.scrollToEnd({animated:true})} keyboardShouldPersistTaps="handled">
        {conversation.messages.length===0 && <View style={styles.empty}><Text style={styles.emptyIcon}>✦</Text><Text style={styles.emptyTitle}>How can I help?</Text><Text style={styles.emptyText}>Ask a question, explain a concept, or start brainstorming.</Text></View>}
        {conversation.messages.map(m=><ChatBubble key={m.id} message={m}/>)}
        {loading && <LoadingIndicator/>}
      </ScrollView>
      <MessageInput value={input} onChange={setInput} onSend={onSend} disabled={loading}/>
    </KeyboardAvoidingView>
  );
}
const styles=StyleSheet.create({
  root:{flex:1,backgroundColor:colors.background},
  header:{height:72,paddingHorizontal:15,flexDirection:"row",alignItems:"center",backgroundColor:"#fff",borderBottomWidth:1,borderBottomColor:colors.border},
  action:{fontSize:35,color:colors.primary,width:45,textAlign:"center"},
  headerCenter:{flex:1,alignItems:"center"},
  title:{fontSize:17,fontWeight:"800",color:colors.text},
  status:{fontSize:11,color:colors.success,marginTop:2},
  messages:{paddingVertical:18,flexGrow:1},
  empty:{flex:1,alignItems:"center",justifyContent:"center",paddingHorizontal:40,minHeight:500},
  emptyIcon:{fontSize:42,color:colors.primary},
  emptyTitle:{fontSize:24,fontWeight:"800",color:colors.text,marginTop:10},
  emptyText:{fontSize:14,color:colors.muted,textAlign:"center",lineHeight:21,marginTop:6}
});