import { router, useFocusEffect } from "expo-router";
import { useCallback, useState } from "react";
import { Alert, FlatList, Pressable, StyleSheet, Text, View } from "react-native";
import ConversationItem from "../components/ConversationItem";
import EmptyState from "../components/EmptyState";
import { colors } from "../constants/theme";
import { Conversation } from "../types/chat";
import { loadConversations, saveConversations } from "../services/storageService";

export default function History(){
  const [items,setItems]=useState<Conversation[]>([]);
  const refresh=useCallback(async()=>{try{setItems(await loadConversations())}catch{Alert.alert("Storage error","Could not load chat history.")}},[]);
  useFocusEffect(useCallback(()=>{refresh()},[refresh]));
  async function remove(item:Conversation){
    Alert.alert("Delete conversation?","This cannot be undone.",[
      {text:"Cancel",style:"cancel"},
      {text:"Delete",style:"destructive",onPress:async()=>{const next=items.filter(x=>x.id!==item.id);setItems(next);await saveConversations(next);}}
    ]);
  }
  return <View style={styles.root}>
    <View style={styles.header}>
      <Text onPress={()=>router.back()} style={styles.back}>‹</Text>
      <Text style={styles.headerTitle}>Chat History</Text>
      <Pressable onPress={()=>router.push("/chat")}><Text style={styles.new}>＋</Text></Pressable>
    </View>
    {items.length===0?<EmptyState onStart={()=>router.push("/chat")}/>:<FlatList data={items} keyExtractor={x=>x.id} contentContainerStyle={styles.list} renderItem={({item})=><ConversationItem item={item} onOpen={()=>router.push({pathname:"/chat",params:{id:item.id}})} onDelete={()=>remove(item)}/>}/>}
  </View>
}
const styles=StyleSheet.create({
  root:{flex:1,backgroundColor:colors.background},
  header:{height:72,flexDirection:"row",alignItems:"center",paddingHorizontal:15,backgroundColor:"#fff",borderBottomWidth:1,borderBottomColor:colors.border},
  back:{fontSize:35,color:colors.primary,width:45},
  headerTitle:{flex:1,fontSize:19,fontWeight:"800",color:colors.text},
  new:{fontSize:30,color:colors.primary},
  list:{padding:16}
});