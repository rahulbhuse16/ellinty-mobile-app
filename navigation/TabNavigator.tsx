// navigation/TabNavigator.js
import React from "react";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { View, Text, Platform, StyleSheet } from "react-native";
import PromptPage from "../screens/PromptPage";
import { Ionicons } from "@expo/vector-icons";
import Home from "../screens/People";
import PeopleScreen from "../screens/People";
import SocialCircle from "../screens/SocialCircle";
import AIQuestionsScreen from "../screens/Reflection";
import GamesScreen from "../screens/GamesScreen";
import FlirtOrFactScreen from "../screens/FlirtOrFactScreen";
import GrowthScreen from "../screens/GrowthScreen";
import WelcomeScreen from "../screens/WelcomeScreen";
import SoundTrackScreen from "../screens/SoundTrackScreen";

const Tab = createBottomTabNavigator();

const styles = StyleSheet.create({
  addButton: {
    justifyContent: "center",
    alignItems: "center",
    borderColor: "#fff",
    borderWidth: 0.8,
    width: 40,
    height: 40,
    borderRadius: 10,
    ...Platform.select({
      ios: {
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.25,
        shadowRadius: 3.84,
      },
      android: {
        elevation: 5,
      },
    }),
  }
});

export default function TabNavigator() {
  return (
    <Tab.Navigator
      screenOptions={{
        tabBarShowLabel: false,
        headerShown: false,
        tabBarStyle: {
          position: "absolute",
          backgroundColor: "#13051E",
          marginHorizontal: 20,
          marginBottom: Platform.OS === 'ios' ? 30 : 10,
          borderRadius: 20,
          paddingTop:Platform.OS=="ios"?10:0,
          height: 60,
          borderTopWidth: 0,
          
          ...Platform.select({
            ios: {
              shadowColor: '#000',
              shadowOffset: { width: 0, height: 2 },
              shadowOpacity: 0.25,
              shadowRadius: 3.84,
            },
            android: {
              elevation: 5,
            },
          }),
        },
        tabBarItemStyle: {
          height: "100%",
          padding: 0,
          margin: 0,
        },
        tabBarActiveTintColor: "#fff",
        tabBarInactiveTintColor: "#463E4D",
        tabBarIconStyle: {
          flex: 1,
          justifyContent: "center",
          alignItems: "center",
        },
      }}
    >


      <Tab.Screen
        name="Home"
        component={SoundTrackScreen}
        options={{
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="home-outline" size={24} color={color} />
          ),
        }}
      />

      <Tab.Screen
        name="Social"
        component={SocialCircle}
        options={{
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="heart-outline" size={24} color={color} />
          ),
        }}
      />

      <Tab.Screen
        name="Create"
        component={GrowthScreen}
        options={{
          tabBarIcon: ({ color }) => (
            <View style={[styles.addButton, { borderColor: color }]}>
              <Ionicons name="add" size={30} color={color} />
            </View>
          ),
        }}
      />

      <Tab.Screen
        name="Reflection"
        component={AIQuestionsScreen}
        options={{
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="search-outline" size={24} color={color} />
          ),
        }}
      />

      <Tab.Screen
        name="Profile"
        component={PeopleScreen}
        options={{
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="list-outline" size={24} color={color} />
          ),
        }}
      />
    </Tab.Navigator>
  );
}
