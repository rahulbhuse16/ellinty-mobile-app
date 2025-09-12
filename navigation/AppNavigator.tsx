// navigation/AppNavigator.js
import React, { useState } from "react";
import { NavigationContainer, useNavigation } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import PromptPage from "../screens/PromptPage";
import TabNavigator from "./TabNavigator";
import Drawer from "./Drawer";
import { View, Pressable } from "react-native";
import Home from "../screens/Home";
import VideoCall from "../screens/VideoCall";
import DailyRecommendations from "../screens/DailyRecommondation";
import RelationShipDashBoard from "../screens/RelationShipDashBoard";
import RelationShipCoaching from "../screens/RelationShipCoaching";
import VoiceJournal from "../screens/VoiceJournal";
import AIJournal from "../screens/AIJournal";
import DeepProfile from "../screens/DeepProfile";
import PersonalCoachingAndTherapy from "../screens/PersonalCoachingAndTherapy";
import PersonalSanctuary from "../screens/PersonalSanctuary";
import Matches from "../screens/Matches";
import NaturalLanguageSearch from "../screens/NaturalLanguageSearch";
import NaturalLanguageResults from "../screens/NaturalLanguageResults";
import GamesScreen from "../screens/GamesScreen";
import AuthScreen from "../screens/Authentication";
import ReferAndEarn from "../screens/ReferAndEarn";
import ChatEllinty from "../screens/ChatElinty";
import CreateEvent from "../components/CreateEvent";

const Stack = createNativeStackNavigator();

function MainWithDrawer() {
  const [drawerVisible, setDrawerVisible] = useState(false);
  const [activeItem, setActiveItem] = useState("Home");

  const navigation = useNavigation();

  // Handler to toggle drawer
  const toggleDrawer = () => setDrawerVisible((v) => !v);
  const closeDrawer = () => setDrawerVisible(false);

  // Custom Home with drawer toggle
  const HomeWithDrawer = (props) => (
    <Home {...props} onLogoPress={toggleDrawer} />
  );

  const onPress = (item: any) => {
    console.warn(item);
    setActiveItem(item);
    closeDrawer();
    navigation.navigate(item);
  };

  return (
    <View style={{ flex: 1 }}>
      <TabNavigator
        screenProps={{ onLogoPress: toggleDrawer }}
        HomeComponent={HomeWithDrawer}
      />
      {drawerVisible && (
        <View
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            zIndex: 100,
          }}
        >
          <Drawer
            activeItem={activeItem}
            onMenuPress={(item) => {
              onPress(item);
            }}
            onLogout={closeDrawer}
            onProfilePress={closeDrawer}
          />
        </View>
      )}
    </View>
  );
}

export default function AppNavigator() {
  return (
    <NavigationContainer>
      <Stack.Navigator>
        <Stack.Screen
          component={AuthScreen}
          name="Auth"
          options={{ headerShown: false }}
        />
        <Stack.Screen
          component={MainWithDrawer}
          name="Prompt"
          options={{ headerShown: false }}
        />
        <Stack.Screen
          component={VideoCall}
          name="VideoCall"
          options={{ headerShown: false }}
        />
        <Stack.Screen
          component={DailyRecommendations}
          name="DailyRecommendations"
          options={{ headerShown: false }}
        />
        <Stack.Screen
          component={RelationShipDashBoard}
          name="RelationShipDashBoard"
          options={{ headerShown: false }}
        />
         <Stack.Screen
          component={RelationShipCoaching}
          name="RelationShipCoaching"
          options={{ headerShown: false }}
        />
        <Stack.Screen
          component={VoiceJournal}
          name="VoiceJournal"
          options={{ headerShown: false }}
        />
        <Stack.Screen
          component={AIJournal}
          name="AIJournal"
          options={{ headerShown: false }}
        />
        <Stack.Screen
          component={DeepProfile}
          name="DeepProfile"
          options={{ headerShown: false }}
        />
         <Stack.Screen
          component={PersonalCoachingAndTherapy}
          name="AICoach"
          options={{ headerShown: false }}
        />
        <Stack.Screen
          component={PersonalSanctuary}
          name="PersonalSanctuary"
          options={{ headerShown: false }}
        />
         <Stack.Screen
          component={Matches}
          name="Matches"
          options={{ headerShown: false }}
        />
        <Stack.Screen
          component={NaturalLanguageSearch}
          name="NLPSearch"
          options={{ headerShown: false }}
        />
        <Stack.Screen
          component={NaturalLanguageResults}
          name="NLPResults"
          options={{ headerShown: false }}
        />
        <Stack.Screen
          component={GamesScreen}
          name="ConnectionGameSuite"
          options={{ headerShown: false }}
        />
         <Stack.Screen
          component={ReferAndEarn}
          name="Referral"
          options={{ headerShown: false }}
        />
        <Stack.Screen
          component={ChatEllinty}
          name="ChatEllinty"
          options={{ headerShown: false }}
        />
        <Stack.Screen
          component={CreateEvent}
          name="CreateEvent"
          options={{ headerShown: false }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
