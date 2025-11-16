import React, { useEffect } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import SplashScreen from 'react-native-splash-screen'; // ✅ Add this
import Login from './src/screens/Login/Login';
import Home from './src/screens/Home/Home';
import Profile from './src/screens/UserProfile/UserProfile';
import FormScreen from './src/screens/Form/FormScreen';
import SubmittedData from './src/screens/Form/SubmittedDataScreen';

const Stack = createNativeStackNavigator();

const App = () => {
  useEffect(() => {
    SplashScreen.hide(); // ✅ Hides splash after app loads
  }, []);

  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Login">
        <Stack.Screen name="Login" component={Login} />
        <Stack.Screen name="Home" component={Home} options={{ headerShown: false }} />
        <Stack.Screen name="Profile" component={Profile} />
        <Stack.Screen name="FormScreen" component={FormScreen} />
        <Stack.Screen name="SubmittedData" component={SubmittedData} />


      </Stack.Navigator>
    </NavigationContainer>
  );
};

export default App;
