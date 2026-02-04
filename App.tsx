import { NavigationContainer } from '@react-navigation/native';
import { Text, View } from 'react-native';
import styles from './styles/styles'
import BottomTab from './navigation/BottomNavigation'

export default function App() {
  return (
    <View style={styles.container}>
      <NavigationContainer>
        <BottomTab />
      </NavigationContainer>
    </View>
  );
}
