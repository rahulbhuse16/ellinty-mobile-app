// components/RecommendationButton.tsx
import React from "react";
import { TouchableOpacity, Text, View } from "react-native";
import { Feather, Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import { useNavigation } from "@react-navigation/native";

interface Props {
  title: string;
  icon ?:any;
  width?:import('react-native').ViewStyle['width']
  screen ?:any;
}

const HomeButton: React.FC<Props> = ({ title, screen,icon='chatbubble-ellipses-outline' ,width='50%'}) => {
  
  const navigation=useNavigation()

  const handlePress=()=>{
  if (screen) {
      navigation.navigate(screen as never); // 👈 cast if TS complains
    } else {
      console.warn("No screen provided for HomeButton");
    }

  }
  
  
    return (
    <TouchableOpacity
      activeOpacity={0.8}
      onPress={handlePress}
      style={{
        width,
        elevation:39
      }}
      
    >
        <LinearGradient 
        style={{
        borderRadius: 16,
        paddingHorizontal: 8,
        justifyContent: "space-between",
        gap:6,
        
        paddingVertical:26,
        
      }}
        colors={['#3AD0FF3B','#3ADCFF00']}>
      {/* Left side - icon + text */}
      <View style={{ flexDirection: "row", alignItems: "center",justifyContent:"space-between" }}>
        <View
          style={{
            backgroundColor: "#2D2D50",
            padding: 10,
            borderRadius: 12,
            marginRight: 12,
          }}
        >
          <Ionicons name={icon} size={20} color="white" />
        </View>
        <View
        style={{
          backgroundColor: "#2F4EFF",
          padding: 6,
          borderRadius: 62,
        }}
      >
        <Feather name="arrow-up-right" size={16} color="white" />
      </View>
        
       
      </View>

      {/* Right side - arrow */}
      
       <Text style={{ color: "white", fontSize: 14, fontWeight: "600" }}>
          {title}
        </Text>
        </LinearGradient>
    </TouchableOpacity>
  );
};

export default HomeButton;
