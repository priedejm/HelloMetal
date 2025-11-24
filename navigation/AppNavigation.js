import { createNativeStackNavigator } from '@react-navigation/native-stack';
import Home from '../screens/Home';
import Dog from '../screens/Dog';

const Stack = createNativeStackNavigator();

export default function AppNavigation() {
  return (
    <Stack.Navigator>
      <Stack.Screen name="HomeScreen" component={Home} />
      <Stack.Screen name="DogScreen" component={Dog} />
    </Stack.Navigator>
  );
}