import { StatusBar } from 'expo-status-bar';
import { useEffect, useState } from 'react';
import { StyleSheet, Text, TouchableOpacity, View, ActivityIndicator, } from 'react-native';
import { Image } from 'expo-image';

interface DogResponse {
  message: string;
  status: string;
}

interface Props {
  navigation: {
    goBack: () => void;
  }
}

export default function Dog(props: Props) {
  const [imageURL, setImageURL] = useState(null);

  useEffect(() => {
    fetchRandomDogImage();
  },[])

  async function fetchRandomDogImage(){
    const response = await fetch('https://dog.ceo/api/breeds/image/random');
    const jsonResponse: DogResponse = await response.json();
    console.log("response", jsonResponse.message);
    setImageURL(jsonResponse.message)
  }

  return (
    <View style={styles.container}>
        { imageURL === null ? <ActivityIndicator size={30}/> 
        :
          <Image 
            source={{uri: imageURL}}
            style={{height: 300, width: 300}}
            cachePolicy='disk'
          />
        }


        <TouchableOpacity onPress={() => props.navigation.goBack()} style={{top: 20}}>
          <Text>Back</Text>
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
