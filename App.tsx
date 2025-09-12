import { StyleSheet, Text, View,StatusBar } from 'react-native';
import AppNavigator from './navigation/AppNavigator';
import * as SplashScreen from 'expo-splash-screen';
import { useEffect, useState } from 'react';
import { useFonts } from 'expo-font';
import SoundTrackScreen from './screens/SoundTrackScreen';
import ChatScreen from './screens/ChatScreen';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import GrowthScreen from './screens/GrowthScreen';
import GamesScreen from './screens/GamesScreen';
import WelcomeScreen from './screens/WelcomeScreen';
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
        <SafeAreaView style={styles.container}>
            <StatusBar
            barStyle={'dark-content'}
            backgroundColor={'transparent'}
          />
        <AppNavigator/>
        </SafeAreaView>

  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  
  },
});
