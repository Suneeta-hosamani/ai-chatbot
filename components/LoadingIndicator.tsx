import { StyleSheet, Text, View } from "react-native";
import { colors } from "../constants/theme";

export default function LoadingIndicator() {
  return (
    <View style={styles.wrap}>
      <View style={styles.card}>
        <Text style={styles.text}>AI is thinking...</Text>
        <Text style={styles.dots}>● ● ●</Text>
      </View>
    </View>
  );
}
const styles=StyleSheet.create({
  wrap:{paddingHorizontal:16,marginBottom:10},
  card:{alignSelf:"flex-start",paddingHorizontal:15,paddingVertical:11,borderRadius:18,backgroundColor:"#fff",borderWidth:1,borderColor:colors.border},
  text:{fontSize:13,color:colors.muted},
  dots:{fontSize:12,color:colors.primary,marginTop:3}
});