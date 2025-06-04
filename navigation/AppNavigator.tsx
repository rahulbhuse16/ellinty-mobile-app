// navigation/AppNavigator.js
import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import PromptPage from "../screens/PromptPage"
import TabNavigator from './TabNavigator';



const Stack = createNativeStackNavigator();

export default function AppNavigator() {
  return (
    <NavigationContainer>
      <Stack.Navigator>
    <Stack.Screen component={TabNavigator} name='Prompt' options={{headerShown:false}}/>
      </Stack.Navigator>
    </NavigationContainer>
  );
}
