import { View, Text ,ScrollView} from "react-native";
import styles from "../styles/styles";

export default function CurrentScreen(){
    return(
        <ScrollView contentContainerStyle={styles.current}>
           
            <View  style={styles.cityname}>
            <Text>City_Name</Text>
            </View>

            <View style={styles.weather}>
                <Text>
                    weather
                </Text>
            </View>
            <View style={styles.present}>
                <Text>
                    Present day weather
                </Text>
            </View>
            <View style={styles.allday}>
                <Text>
                    All days weather
                </Text>
            </View>
        </ScrollView>
    )
}