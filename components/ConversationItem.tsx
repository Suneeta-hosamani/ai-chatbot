import { Pressable, StyleSheet, Text, View } from "react-native";
import { Conversation } from "../types/chat";
import { colors } from "../constants/theme";

export default function ConversationItem({ item, onOpen, onDelete }:{
  item:Conversation; onOpen:()=>void; onDelete:()=>void
}) {
  const last = item.messages[item.messages.length-1]?.content || "No messages";
  return (
    <Pressable onPress={onOpen} style={({pressed})=>[styles.card,pressed&&{opacity:.7}]}>
      <View style={styles.icon}><Text style={styles.star}>✦</Text></View>
      <View style={styles.info}>
        <Text style={styles.title} numberOfLines={1}>{item.title}</Text>
        <Text style={styles.preview} numberOfLines={1}>{last}</Text>
        <Text style={styles.date}>{new Date(item.updatedAt).toLocaleString()}</Text>
      </View>
      <Text onPress={onDelete} style={styles.delete}>Delete</Text>
    </Pressable>
  );
}
const styles=StyleSheet.create({
  card:{flexDirection:"row",alignItems:"center",padding:15,backgroundColor:"#fff",borderRadius:18,borderWidth:1,borderColor:colors.border,marginBottom:10},
  icon:{width:44,height:44,borderRadius:14,backgroundColor:"#ECECFF",alignItems:"center",justifyContent:"center"},
  star:{fontSize:21,color:colors.primary},
  info:{flex:1,marginLeft:12},
  title:{fontSize:16,fontWeight:"700",color:colors.text},
  preview:{fontSize:13,color:colors.muted,marginTop:3},
  date:{fontSize:10,color:"#9A9EAD",marginTop:5},
  delete:{fontSize:12,color:colors.danger,fontWeight:"700",padding:5}
});