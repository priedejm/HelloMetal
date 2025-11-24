import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, TouchableOpacity, View, Alert, Vibration } from 'react-native';

export default function Home({navigation}) {

  function vibrateAndAlert(){
    Alert.alert("Hello Metal");
    Vibration.vibrate(1000, 3);
  }

  return (
    <View style={styles.container}>
      <TouchableOpacity onPress={() => vibrateAndAlert()} style={{paddingBottom: 30}}>
        <Text>Hello Metal!</Text>
      </TouchableOpacity>

      <TouchableOpacity onPress={() => navigation.navigate("DogScreen")}>
        <Text>DOG</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
