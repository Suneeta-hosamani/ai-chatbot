import { Pressable, StyleSheet, Text, TextInput, View } from "react-native";
import { colors } from "../constants/theme";

export default function MessageInput({ value, onChange, onSend, disabled }:{
  value:string; onChange:(v:string)=>void; onSend:()=>void; disabled?:boolean
}) {
  const canSend = value.trim().length > 0 && !disabled;
  return (
    <View style={styles.container}>
      <TextInput
        value={value}
        onChangeText={onChange}
        placeholder="Message your AI assistant..."
        placeholderTextColor={colors.muted}
        multiline
        maxLength={4000}
        editable={!disabled}
        style={styles.input}
      />
      <Pressable onPress={onSend} disabled={!canSend} style={[styles.send, !canSend && styles.disabled]}>
        <Text style={styles.icon}>↑</Text>
      </Pressable>
    </View>
  );
}
const styles=StyleSheet.create({
  container:{flexDirection:"row",alignItems:"flex-end",padding:10,borderTopWidth:1,borderTopColor:colors.border,backgroundColor:"#fff"},
  input:{flex:1,maxHeight:120,minHeight:48,borderWidth:1,borderColor:colors.border,borderRadius:18,paddingHorizontal:15,paddingTop:12,paddingBottom:12,fontSize:16,color:colors.text,backgroundColor:"#F9FAFD"},
  send:{marginLeft:8,width:48,height:48,borderRadius:24,backgroundColor:colors.primary,alignItems:"center",justifyContent:"center"},
  disabled:{opacity:.4},
  icon:{fontSize:25,color:"#fff",fontWeight:"700"}
});