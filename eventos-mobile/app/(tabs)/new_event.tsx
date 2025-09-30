import { ThemedText } from "@/components/themed-text";
import { TextInput, View } from "react-native";

export default function NewEventPage(){
    return (
        <View style={{paddingHorizontal:20, paddingVertical:35}}>
            <ThemedText>Texto Informativo qq</ThemedText>
            <TextInput style={{borderWidth:1,borderColor:"#fff",height:40}} />
        </View>
    )
}