import { router } from "expo-router";
import { StyleSheet, Text, View, Pressable } from "react-native";
import { colors } from "../constants/theme";

export default function Home() {
  return (
    <View style={styles.container}>
      <View style={styles.heroIcon}><Text style={styles.spark}>✦</Text></View>
      <Text style={styles.title}>AI Chat Assistant</Text>
      <Text style={styles.subtitle}>A smart, fast assistant for learning, brainstorming, writing, and everyday questions.</Text>
      <Pressable style={styles.primary} onPress={()=>router.push("/chat")}>
        <Text style={styles.primaryText}>Start New Chat</Text>
      </Pressable>
      <Pressable style={styles.secondary} onPress={()=>router.push("/history")}>
        <Text style={styles.secondaryText}>Chat History</Text>
      </Pressable>
      <View style={styles.features}>
        <Text style={styles.feature}>✓ Persistent chat history</Text>
        <Text style={styles.feature}>✓ Secure AI integration</Text>
        <Text style={styles.feature}>✓ Responsive mobile UI</Text>
      </View>
    </View>
  );
}
const styles=StyleSheet.create({
  container:{flex:1,backgroundColor:colors.background,alignItems:"center",justifyContent:"center",padding:28},
  heroIcon:{width:92,height:92,borderRadius:28,backgroundColor:"#ECECFF",alignItems:"center",justifyContent:"center",marginBottom:22},
  spark:{fontSize:46,color:colors.primary},
  title:{fontSize:30,fontWeight:"800",color:colors.text,textAlign:"center"},
  subtitle:{fontSize:16,lineHeight:24,color:colors.muted,textAlign:"center",marginTop:12,maxWidth:360},
  primary:{width:"100%",backgroundColor:colors.primary,borderRadius:16,padding:16,alignItems:"center",marginTop:30},
  primaryText:{color:"#fff",fontSize:16,fontWeight:"800"},
  secondary:{width:"100%",borderWidth:1,borderColor:colors.border,backgroundColor:"#fff",borderRadius:16,padding:16,alignItems:"center",marginTop:12},
  secondaryText:{color:colors.text,fontSize:16,fontWeight:"700"},
  features:{marginTop:28,gap:8},
  feature:{color:colors.muted,fontSize:13}
});