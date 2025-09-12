// CardSlider.tsx
import React from "react";
import { View, Text, Image, StyleSheet } from "react-native";
import Slider from "@react-native-community/slider";
import { LinearGradient } from "expo-linear-gradient";

interface CardSliderProps {
  leftTitle: string;
  leftIcon: any; // require() or uri
  rightTitle: string;
  rightIcon: any; // require() or uri
  subtitle: string;
  sliderValue: number;
  onValueChange: (value: number) => void;
}

const CardSlider: React.FC<CardSliderProps> = ({
  leftTitle,
  leftIcon,
  rightTitle,
  rightIcon,
  subtitle,
  sliderValue,
  onValueChange,
}) => {
  return (
    <LinearGradient colors={['#0D89CF33','#006CAF99']} style={styles.card}>
      {/* Top Row */}
      <View style={styles.row}>
        <View style={styles.rowLeft}>
          {leftIcon}
          <Text style={styles.title}>{leftTitle}</Text>
        </View>
        <View style={styles.rowRight}>
          <Text style={styles.title}>{rightTitle}</Text>
          {rightIcon}
        </View>
      </View>

      {/* Slider */}
      <Slider
        style={styles.slider}
        minimumValue={0}
        maximumValue={1}
        value={sliderValue}
        minimumTrackTintColor="#3A9CFF"
        maximumTrackTintColor="#ddd"
        thumbTintColor="#fff"
        onValueChange={onValueChange}
      />

      {/* Subtitle */}
      <Text style={styles.subtitle}>{subtitle}</Text>
    </LinearGradient>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#0D89CF33",
    borderRadius: 12,
    padding: 16,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
    elevation: 6,
  },
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 12,
  },
  rowLeft: {
    flexDirection: "row",
    alignItems: "center",
  },
  rowRight: {
    flexDirection: "row",
    alignItems: "center",
  },
  title: {
    color: "#fff",
    fontSize: 14,
    fontWeight: "600",
    marginHorizontal: 4,
  },
  subtitle: {
    marginTop: 8,
    color: "#bbb",
    fontSize: 13,
    textAlign: "center",
  },
  slider: {
    width: "100%",
    height: 40,
  },
  icon: {
    width: 18,
    height: 18,
    resizeMode: "contain",
  },
});

export default CardSlider;
