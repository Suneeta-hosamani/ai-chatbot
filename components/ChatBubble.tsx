import { StyleSheet, Text, View } from "react-native";
import { Message } from "../types/chat";
import { colors } from "../constants/theme";

export default function ChatBubble({ message }: { message: Message }) {
  const user = message.role === "user";
  const time = new Date(message.timestamp).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
  return (
    <View style={[styles.row, user ? styles.userRow : styles.assistantRow]}>
      <View style={[styles.bubble, user ? styles.userBubble : styles.assistantBubble]}>
        <Text style={[styles.text, user && styles.userText]}>{message.content}</Text>
        <Text style={[styles.time, user && styles.userTime]}>{time}</Text>
      </View>
    </View>
  );
}
const styles = StyleSheet.create({
  row:{width:"100%",marginBottom:10,paddingHorizontal:16},
  userRow:{alignItems:"flex-end"},
  assistantRow:{alignItems:"flex-start"},
  bubble:{maxWidth:"84%",paddingHorizontal:15,paddingVertical:11,borderRadius:18},
  userBubble:{backgroundColor:colors.userBubble,borderBottomRightRadius:5},
  assistantBubble:{backgroundColor:colors.assistantBubble,borderWidth:1,borderColor:colors.border,borderBottomLeftRadius:5},
  text:{fontSize:16,lineHeight:23,color:colors.text},
  userText:{color:"#fff"},
  time:{fontSize:10,color:colors.muted,marginTop:5,alignSelf:"flex-end"},
  userTime:{color:"#DDE0FF"}
});