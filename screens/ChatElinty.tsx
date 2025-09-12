import React, { useMemo, useState } from "react";
import {
  SafeAreaView,
  View,
  Text,
  TextInput,
  Pressable,
  ScrollView,
  StyleSheet,
  Platform,
} from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { Ionicons } from "@expo/vector-icons";
import CardSlider from "../components/CardSlider";
import { Brain, Flower, Grid, HandHeart, HeartHandshake, Sliders, Sparkles, WandSparkles } from "lucide-react-native";
import TopHeader from "../components/TopHeader";

type Field = {
  id: string;
  label: string;
  emoji: string;
  placeholder: string;
  value: string;
  multiline?: boolean;
};

const COLORS = {
  // Background
  bgTop: "#0B0E21",
  bgBottom: "#1A0E34",

  // Cards (subtle purple gradient)
  cardTop: "#1C1242",
  cardBottom: "#27185E",
  cardBorder: "#3E2D79",

  // Text
  text: "#FFFFFF",
  subtext: "#C7BFFF",
  placeholder: "#9E92C8",

  // Accents
  accentA: "#8B5CF6",
  accentB: "#A855F7",
  accentC: "#7C3AED",

  // Buttons/edges
  chipBg: "#2E1A63",
  removeBg: "#321A66",
  removeText: "#D1B8FF",
  outline: "#5D46B8",

  // Inputs
  inputBg: "#170E34",
};

const SHADOW = Platform.select({
  ios: {
    shadowColor: "#000",
    shadowOpacity: 0.35,
    shadowRadius: 18,
    shadowOffset: { width: 0, height: 10 },
  },
  android: { elevation: 10 },
});




function Card({
  children,
  style,
}: {
  children: React.ReactNode;
  style?: any;
}) {
  return (
    <LinearGradient
      colors={[COLORS.cardTop, COLORS.cardBottom]}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
      style={[styles.card, style]}
    >
      <View style={[styles.cardInner]}>{children}</View>
    </LinearGradient>
  );
}


export default function ChatEllinty() {
  const [fields, setFields] = useState<Field[]>([
    { id: "name", label: "Name", emoji: "👶", placeholder: "Enter baby's name", value: "" },
    { id: "parents", label: "Parents", emoji: "👨‍👩‍👦", placeholder: "Mom & Dad names", value: "" },
    { id: "nickname", label: "Nickname", emoji: "🐣", placeholder: "Cute nickname", value: "" },
    { id: "tone", label: "Tone", emoji: "🎤", placeholder: "Playful / Witty / Calm", value: "" },
    { id: "trait1", label: "Trait 1", emoji: "✨", placeholder: "e.g. Curious", value: "" },
    { id: "trait2", label: "Trait 2", emoji: "✨", placeholder: "e.g. Supportive", value: "" },
    { id: "trait3", label: "Trait 3", emoji: "✨", placeholder: "e.g. Funny", value: "" },
    {
      id: "values",
      label: "What does your baby value most?",
      emoji: "💜",
      placeholder: "Empathy, Growth, Balance …",
      value: "",
      multiline: true,
    },
    {
      id: "help",
      label: "What should Baby help you with?",
      emoji: "🧰",
      placeholder: "Planning, Career, Fitness …",
      value: "",
      multiline: true,
    },
    {
      id: "knowledge",
      label: "Anything you want Baby to know?",
      emoji: "🧠",
      placeholder: "Hobbies, Interests, Favorites …",
      value: "",
      multiline: true,
    },
    {
      id: "looks",
      label: "Design what Baby looks like",
      emoji: "🎨",
      placeholder: "Hair, vibe, style …",
      value: "",
      multiline: true,
    },
  ]);

  const [previewKey, setPreviewKey] = useState(0);
  const [confirmed, setConfirmed] = useState(false);
  const[personality,setPersonality]=useState('')

  const avatarGradient = useMemo(() => {
    // rotate a few cohesive purple palettes
    const palettes = [
      ["#391A6A", "#5B2BB5"],
      ["#2B145B", "#8B5CF6"],
      ["#1F0F45", "#7C3AED"],
      ["#2A165C", "#A855F7"],
    ];
    return palettes[previewKey % palettes.length];
  }, [previewKey]);



  const[sliderValue,setSliderValue]=useState(0)
  const[gentleValue,setGentleValue]=useState(0)
  const[romanticValue,setRomanticValue]=useState(0)
  const[elintyValue,setEllintyValye]=useState('')
  const[elintyHelp,setEllintyHelp]=useState('')
  const[elintyKnow,setElintyKnow]=useState("")
  const[elintyLook,setEllintyLook]=useState("")

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: COLORS.bgTop }}>
        <TopHeader text="Ellinty Chat"/>
      <LinearGradient
        colors={['#15154A', '#15154A']}
        style={{ flex: 1 }}
      >
        <ScrollView
          contentContainerStyle={styles.container}
          showsVerticalScrollIndicator={false}
        >
            <Text style={styles.labelText}>
                Describe Elinity’s Personality

            </Text>
            <TextInput
                style={styles.query}
                value={personality}
                placeholder="Enter prompt Here "
                placeholderTextColor={'#4D4C4C99'}
                onChangeText={val => {
                  setPersonality(val);
                }}
                numberOfLines={6}
              />
            <CardSlider
             sliderValue={sliderValue}
             onValueChange={(val)=>{setSliderValue(val)}}
             leftTitle="Playful"
             rightTitle="Serious"
             rightIcon={<Brain color={'red'} size={20}/>}
             subtitle="Choose where you feel most comfortable."
                          leftIcon={<Grid color={'#fff'} size={20}/>}


            />
            <CardSlider
             sliderValue={gentleValue}
             onValueChange={(val)=>{setGentleValue(val)}}
             leftTitle="Romantic"
             rightTitle="Serious"
             rightIcon={<Sparkles color={'#fff'} size={20}/>}
             subtitle="Choose where you feel most comfortable."
                          leftIcon={<HeartHandshake color={'#fff'} size={20}/>}


            />
            <CardSlider
             sliderValue={romanticValue}
             onValueChange={(val)=>{setRomanticValue(val)}}
             leftTitle="Romantic"
             rightTitle="Practical"
             rightIcon={<Flower color={'pink'} size={20}/>}
             subtitle="Choose where you feel most comfortable."
                          leftIcon={<WandSparkles color={'#fff'} size={20}/>}


            />
            <CardSlider
             sliderValue={sliderValue}
             onValueChange={(val)=>{setSliderValue(val)}}
             leftTitle="Gentle"
             rightTitle="Bold"
             rightIcon={<Sliders color={'red'} size={20}/>}
             subtitle="Choose where you feel most comfortable."
                          leftIcon={<HandHeart color={'#fff'} size={20}/>}


            />
            <Text style={styles.labelText}>
                What does your Elinity Value Most

            </Text>
            <TextInput
                style={styles.query}
                value={elintyValue}
                placeholder="Enter prompt Here "
                placeholderTextColor={'#4D4C4C99'}
                onChangeText={val => {
                  setEllintyValye(val);
                }}
                numberOfLines={6}
              />
              <Text style={styles.labelText}>
                What should Elinity help you with?

            </Text>
            <TextInput
                style={styles.query}
                value={elintyHelp}
                placeholder="Enter prompt Here "
                placeholderTextColor={'#4D4C4C99'}
                onChangeText={val => {
                  setEllintyHelp(val);
                }}
                numberOfLines={6}
              />
              <Text style={styles.labelText}>
                Anything else you'd like Elinity to Know ?

            </Text>
            <TextInput
                style={styles.query}
                value={elintyKnow}
                placeholder="Enter prompt Here "
                placeholderTextColor={'#4D4C4C99'}
                onChangeText={val => {
                  setElintyKnow(val);
                }}
                numberOfLines={6}
              />
              <Text style={styles.labelText}>
                Design what Elinity looks like

            </Text>
            <TextInput
                style={styles.query}
                value={elintyLook}
                placeholder="Enter prompt Here "
                placeholderTextColor={'#4D4C4C99'}
                onChangeText={val => {
                  setEllintyLook(val);
                }}
                numberOfLines={6}
              />
              
          {/* Header */}
         
          {/* Core fields */}
          

          {/* Long questions */}
          

          {/* Generate look */}
          <Pressable
            onPress={() => setPreviewKey((k) => k + 1)}
            style={({ pressed }) => [
              styles.primaryBtnWrap,
              pressed && { transform: [{ translateY: 1 }], opacity: 0.95 },
              {
                width:"50%",
                alignSelf:"center"
              }
            ]}
          >
            <LinearGradient
              colors={[COLORS.accentA, COLORS.accentB]}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
              style={styles.primaryBtn}
            >
              <Ionicons
                name="sparkles-outline"
                size={18}
                color={"#fff"}
                style={{ marginRight: 8 }}
              />
              <Text style={styles.primaryBtnText}>Generate look</Text>
            </LinearGradient>
          </Pressable>

          {/* Preview card */}
          <Card style={{ marginTop: 12 }}>
            <View style={{ gap: 12 }}>
              <LinearGradient
                colors={avatarGradient}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
                style={[styles.previewBox, SHADOW]}
              >
                <View style={styles.previewBadge}>
                  <Text style={styles.previewBadgeText}>AI Preview</Text>
                </View>

                <View
                  style={{
                    width: 148,
                    height: 148,
                    borderRadius: 999,
                    backgroundColor: "rgba(255,255,255,0.08)",
                    alignItems: "center",
                    justifyContent: "center",
                    ...SHADOW,
                  }}
                >
                  <Ionicons name="person" size={78} color="#FFFFFF" />
                </View>
              </LinearGradient>

              <View style={styles.duoBtnRow}>
                <Pressable
                  onPress={() => setConfirmed(true)}
                  style={({ pressed }) => [
                    styles.primarySmWrap,
                    pressed && { transform: [{ translateY: 1 }], opacity: 0.95 },
                  ]}
                >
                  <LinearGradient
                    colors={[COLORS.accentA, COLORS.accentB]}
                    start={{ x: 0, y: 0 }}
                    end={{ x: 1, y: 1 }}
                    style={styles.primarySm}
                  >
                    <Text style={styles.primarySmText}>Confirm as avatar</Text>
                  </LinearGradient>
                </Pressable>

                <Pressable
                  onPress={() => setPreviewKey((k) => k + 1)}
                  style={({ pressed }) => [
                    styles.outlineSm,
                    pressed && { opacity: 0.9 },
                    {
                        width:"50%"
                    }
                  ]}
                >
                  <Text style={styles.outlineSmText}>Generate new look</Text>
                </Pressable>
              </View>

              {/* Avatars row */}
              <View style={styles.avatarsRow}>
                {[0, 1, 2, 3].map((i) => (
                  <LinearGradient
                    key={i}
                    colors={
                      i === 0 && confirmed
                        ? ["#10B981", "#34D399"]
                        : ["#3D2A7A", "#2C1A5F"]
                    }
                    start={{ x: 0, y: 0 }}
                    end={{ x: 1, y: 1 }}
                    style={[
                      styles.avatarDot,
                      i === 0 && confirmed && { borderWidth: 0 },
                    ]}
                  >
                    <Ionicons name="person" size={20} color="#ffffff" />
                  </LinearGradient>
                ))}
              </View>
            </View>
          </Card>

          <View style={{ height: 110 }} />
        </ScrollView>

        {/* Bottom sticky bar */}
        <View style={styles.bottomBar}>
          <Pressable
            onPress={() => {}}
            style={({ pressed }) => [
              styles.bottomBtnWrap,
              pressed && { transform: [{ translateY: 1 }], opacity: 0.97 },
            ]}
          >
            <LinearGradient
              colors={[COLORS.accentA, COLORS.accentB]}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
              style={styles.bottomBtn}
            >
              <Text style={styles.bottomBtnText}>Save & Continue</Text>
              <Ionicons
                name="arrow-forward"
                size={18}
                color="#fff"
                style={{ marginLeft: 8 }}
              />
            </LinearGradient>
          </Pressable>
        </View>
      </LinearGradient>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 16,
    paddingBottom: 32,
    gap: 8,
  },

  h1: {
    color: COLORS.text,
    fontSize: 26,
    fontWeight: "800",
    letterSpacing: 0.2,
  },
  subtitle: {
    marginTop: 6,
    color: COLORS.subtext,
    fontSize: 13.5,
  },
  sectionTitle: {
    color: COLORS.subtext,
    fontSize: 12,
    letterSpacing: 0.4,
    marginTop: 8,
    marginBottom: 8,
    textTransform: "uppercase",
  },

  card: {
    borderRadius: 18,
    borderWidth: 1,
    borderColor: COLORS.cardBorder,
    overflow: "hidden",
  },
  cardInner: {
    padding: 14,
    gap: 12,
  },

  fieldHeader: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },

  chip: {
    backgroundColor: COLORS.chipBg,
    paddingVertical: 6,
    paddingHorizontal: 10,
    borderRadius: 999,
    borderWidth: 1,
    borderColor: "#4B2B97",
  },
  chipText: {
    color: COLORS.text,
    fontSize: 12.5,
  },

  removePill: {
    backgroundColor: COLORS.removeBg,
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: 999,
    borderWidth: 1,
    borderColor: COLORS.outline,
  },
  removePillText: {
    color: COLORS.removeText,
    fontSize: 12,
    fontWeight: "600",
  },

  inputWrap: {
    backgroundColor: COLORS.inputBg,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: COLORS.cardBorder,
  },
  input: {
    paddingHorizontal: 12,
    paddingVertical: 12,
    color: COLORS.text,
    fontSize: 15,
    minHeight: 44,
  },
  inputMultiline: {
    paddingTop: 12,
    paddingBottom: 12,
    minHeight: 100,
    textAlignVertical: "top",
  },

  primaryBtnWrap: {
    borderRadius: 14,
    overflow: "hidden",
    ...SHADOW,
  },
  primaryBtn: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 14,
    borderRadius: 14,
  },
  primaryBtnText: {
    color: "#fff",
    fontSize: 15.5,
    fontWeight: "700",
    letterSpacing: 0.2,
  },

  previewBox: {
    borderRadius: 18,
    padding: 16,
    alignItems: "center",
    justifyContent: "center",
    height: 260,
    borderWidth: 1,
    borderColor: COLORS.cardBorder,
  },
  previewBadge: {
    position: "absolute",
    top: 12,
    right: 12,
    backgroundColor: "rgba(255,255,255,0.1)",
    paddingVertical: 4,
    paddingHorizontal: 8,
    borderRadius: 999,
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.2)",
  },
  previewBadgeText: {
    color: "#fff",
    fontSize: 10.5,
    letterSpacing: 0.3,
  },

  duoBtnRow: {
    flexDirection: "row",
    gap: 10,
  },
  primarySmWrap: {
    flex: 1,
    borderRadius: 12,
    overflow: "hidden",
  },
  primarySm: {
    paddingVertical: 12,
    alignItems: "center",
    borderRadius: 12,
  },
  primarySmText: {
    color: "#fff",
    fontWeight: "700",
  },
  outlineSm: {
    flex: 1,
    paddingVertical: 12,
    alignItems: "center",
    borderRadius: 12,
    borderWidth: 1,
    borderColor: COLORS.outline,
    backgroundColor: "transparent",
  },
  outlineSmText: {
    color: COLORS.subtext,
    fontWeight: "700",
  },

  avatarsRow: {
    flexDirection: "row",
    gap: 10,
    alignItems: "center",
  },
  avatarDot: {
    width: 36,
    height: 36,
    borderRadius: 999,
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 1,
    borderColor: COLORS.cardBorder,
  },

  bottomBar: {
    position: "absolute",
    left: 0,
    right: 0,
    bottom: 0,
    paddingHorizontal: 16,
    paddingTop: 8,
    paddingBottom: 16,
    backgroundColor: "rgba(14, 8, 30, 0.75)",
    borderTopWidth: 1,
    borderTopColor: "rgba(255,255,255,0.06)",
  },
  bottomBtnWrap: {
    borderRadius: 14,
    overflow: "hidden",
    ...SHADOW,
  },
  bottomBtn: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 16,
    borderRadius: 14,
  },
  bottomBtnText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "800",
    letterSpacing: 0.2,
  },
  query:{
  borderRadius: 12,
    borderColor: '#E0E0E0',
    height: 135,
    fontSize: 14,
    fontWeight: '500',
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: '#0D89CF33',
    textAlignVertical: 'top',
    color:"#fff"
  },
  labelText:{
    fontSize:14,
    fontWeight:"500",
    color:"#fff"
  }
});
