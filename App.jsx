<<<<<<< HEAD
import React, { useEffect } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import SplashScreen from 'react-native-splash-screen'; // ✅ Add this
import Login from './src/screens/Login/Login';
import Home from './src/screens/Home/Home';
import Profile from './src/screens/UserProfile/UserProfile';
import FormScreen from './src/screens/Form/FormScreen';
import SubmittedData from './src/screens/Form/SubmittedDataScreen';
=======
import React, {useEffect, useState} from 'react';
import {View, ActivityIndicator, StyleSheet} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {NavigationContainer} from '@react-navigation/native';
import {createNativeStackNavigator} from '@react-navigation/native-stack';
import SplashScreen from 'react-native-splash-screen';
import {
  Login,
  Register,
  Home,
  UserProfile,
  FormControls,
  GesturesDemo,
  ListsDemo,
  AlertsDemo,
  AnimationDemo,
  CalendarDemo,
  MediaDemo,
  SignatureDemo,
} from './src/screens';
>>>>>>> ca064e9 (changes)

const Stack = createNativeStackNavigator();
const SESSION_KEY = 'session_user';

const App = () => {
  const [initialRoute, setInitialRoute] = useState(null);
  const [initialParams, setInitialParams] = useState(null);

  useEffect(() => {
    (async () => {
      SplashScreen.hide();
      const raw = await AsyncStorage.getItem(SESSION_KEY);
      if (raw) {
        const user = JSON.parse(raw);
        setInitialParams({user});
        setInitialRoute('Home');
      } else {
        setInitialRoute('Login');
      }
    })();
  }, []);

  if (!initialRoute) {
    return (
      <View style={styles.loading}>
        <ActivityIndicator size="large" color="#FCCA19" />
      </View>
    );
  }

  return (
    <NavigationContainer>
<<<<<<< HEAD
      <Stack.Navigator initialRouteName="Login">
        <Stack.Screen name="Login" component={Login} />
        <Stack.Screen name="Home" component={Home} options={{ headerShown: false }} />
        <Stack.Screen name="Profile" component={Profile} />
        <Stack.Screen name="FormScreen" component={FormScreen} />
        <Stack.Screen name="SubmittedData" component={SubmittedData} />


=======
      <Stack.Navigator initialRouteName={initialRoute}>
        <Stack.Screen
          name="Login"
          component={Login}
          options={{title: 'Sign In'}}
        />
        <Stack.Screen
          name="Register"
          component={Register}
          options={{title: 'Create Account'}}
        />
        <Stack.Screen
          name="Home"
          component={Home}
          options={{headerShown: false}}
          initialParams={initialParams}
        />
        <Stack.Screen
          name="Profile"
          component={UserProfile}
          options={{title: 'My Profile'}}
        />
        <Stack.Screen
          name="FormControls"
          component={FormControls}
          options={{title: 'Form Controls'}}
        />
        <Stack.Screen
          name="GesturesDemo"
          component={GesturesDemo}
          options={{title: 'Gestures'}}
        />
        <Stack.Screen
          name="ListsDemo"
          component={ListsDemo}
          options={{title: 'Lists'}}
        />
        <Stack.Screen
          name="AlertsDemo"
          component={AlertsDemo}
          options={{title: 'Alerts & Modals'}}
        />
        <Stack.Screen
          name="AnimationDemo"
          component={AnimationDemo}
          options={{title: 'Animations'}}
        />
        <Stack.Screen
          name="CalendarDemo"
          component={CalendarDemo}
          options={{title: 'Calendar & Events'}}
        />
        <Stack.Screen
          name="MediaDemo"
          component={MediaDemo}
          options={{title: 'Media & Files'}}
        />
        <Stack.Screen
          name="SignatureDemo"
          component={SignatureDemo}
          options={{title: 'Signature Pad'}}
        />
>>>>>>> ca064e9 (changes)
      </Stack.Navigator>
    </NavigationContainer>
  );
};

const styles = StyleSheet.create({
  loading: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
});

export default App;
