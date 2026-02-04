import { View, Text,TextInput } from "react-native";
import styles from '../styles/styles';
import { Ionicons } from "@expo/vector-icons";
export default function SearchScreen(){
    return(
        <View style={styles.search}>
            
            <View style={styles.searchbar}>
                <TextInput placeholder="seach the city" 
                style={{borderWidth:1,borderColor:"black",padding:14,borderRadius:8,width: 330,
                backgroundColor: "#c5eaea",fontSize:16,fontWeight: "400",}}/>
                
                <Ionicons name="add-circle" size={80} color="#0631ef" 
                style={{position:"absolute",top:550,left:250}} />   
            </View>

            <View style={styles.fav}>
            </View>
        </View>
    )   
}