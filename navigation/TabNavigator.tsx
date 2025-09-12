// navigation/TabNavigator.js
import React from "react";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import Home from "../screens/Home";
import SocialCircle from "../screens/SocialCircle";
import GrowthScreen from "../screens/GrowthScreen";
import AIQuestionsScreen from "../screens/Reflection";
import PeopleScreen from "../screens/People";
import BottomTab from "../components/bottomTab";

const Tab = createBottomTabNavigator();

export default function TabNavigator({ screenProps = {}, HomeComponent }) {
  const HomeScreen = HomeComponent || Home;
  return (
    <Tab.Navigator
      tabBar={props => <BottomTab {...props} />}
      screenOptions={{
        headerShown: false,
      }}
    >
      <Tab.Screen name="Home" component={HomeScreen} initialParams={screenProps} />
      <Tab.Screen name="Social" component={SocialCircle} />
      <Tab.Screen name="Create" component={GrowthScreen} />
      <Tab.Screen name="Reflection" component={AIQuestionsScreen} />
      <Tab.Screen name="Profile" component={PeopleScreen} />
    </Tab.Navigator>
  );
}
