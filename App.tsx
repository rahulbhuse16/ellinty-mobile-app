import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View } from 'react-native';
import AppNavigator from './navigation/AppNavigator';
import * as SplashScreen from 'expo-splash-screen';
import { useEffect, useState } from 'react';
import { useFonts } from 'expo-font';

SplashScreen.preventAutoHideAsync(); // Keep splash screen visible while we load resources

let customFonts={
  'title_font': require('./assets/fonts/Comfortaa-Regular.ttf'),
  'primary_font':require('./assets/fonts/verdana.ttf'),
  'secondary_font':require('./assets/fonts/centurygothic.ttf'),
}
export default function App() {

  const [fontsLoaded, error] = useFonts(customFonts);
 
  useEffect(() => {
    if (fontsLoaded) {
      SplashScreen.hideAsync(); // Hide the splash screen once fonts are loaded
    }
  }, [fontsLoaded]);
  return (
    <AppNavigator/>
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
