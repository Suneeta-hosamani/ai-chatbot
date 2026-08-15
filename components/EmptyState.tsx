import { StyleSheet, Text, View } from "react-native";
import { colors } from "../constants/theme";

export default function EmptyState({ onStart }:{onStart:()=>void}) {
  return (
    <View style={styles.wrap}>
      <View style={styles.icon}><Text style={styles.bot}>✦</Text></View>
      <Text style={styles.title}>No conversations yet</Text>
      <Text style={styles.subtitle}>Start a new conversation with your AI assistant.</Text>
      <Text onPress={onStart} style={styles.button}>Start Chat</Text>
    </View>
  );
}
const styles=StyleSheet.create({
  wrap:{flex:1,alignItems:"center",justifyContent:"center",padding:30},
  icon:{width:72,height:72,borderRadius:22,backgroundColor:"#ECECFF",alignItems:"center",justifyContent:"center",marginBottom:18},
  bot:{fontSize:34,color:colors.primary},
  title:{fontSize:22,fontWeight:"800",color:colors.text},
  subtitle:{fontSize:15,color:colors.muted,textAlign:"center",marginTop:8,lineHeight:22},
  button:{marginTop:24,backgroundColor:colors.primary,color:"#fff",fontWeight:"700",paddingHorizontal:24,paddingVertical:13,borderRadius:14,overflow:"hidden"}
});