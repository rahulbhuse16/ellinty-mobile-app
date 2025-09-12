import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  TouchableOpacity,
  ScrollView,
  Image,
  Alert,
  Platform,
} from 'react-native';
import { Ionicons, Feather } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';

const FOCUS = {
  title: "Today's Focus",
  desc: 'Exploring mindfulness practices to reduce stress and improve focus in everyday life.',
};

const AVATAR_AI = require('../assets/ghibli_placeholder.webp');
const AVATAR_USER = require('../assets/ghibli_placeholder.webp');
const VISUALIZATION_IMG = require('../assets/ghibli_placeholder.webp');

const INITIAL_CHAT = [
  {
    id: 1,
    sender: 'ai',
    text: 'Let’s begin with a self-reflection exercise. List out any daily habits or routines you follow to maintain your well-being.',
  },
  {
    id: 2,
    sender: 'user',
    text: 'I try to exercise in the mornings. Let’s analyze their impact: \n- Morning jog\n- Meditation\n- Healthy breakfast\n- Journaling',
  },
  {
    id: 3,
    sender: 'ai',
    text: 'That’s a great mix of activities! Each habit has its benefits. Which of these do you find most challenging to maintain consistently?',
  },
  {
    id: 4,
    sender: 'user',
    text: 'Journaling. But daily distractions keep pulling back to the same old routine.',
  },
  {
    id: 5,
    sender: 'ai',
    text: 'Your honesty about personal obstacles paints a true picture of your journey. Here’s a visualization of your thought patterns:',
    visualization: true,
    visualizationImg: VISUALIZATION_IMG,
    visualizationDesc: 'Certain colors and patterns emerge in recurring journals. Each arc represents a recurring thought, and the density reflects the frequency of your reflections.',
  },
];

export default function DeepThinkingWithReflection() {
  const [chat, setChat] = useState(INITIAL_CHAT);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(false);
  }, []);

  const handleStartReflection = () => Alert.alert('Start Reflection', 'Reflection started!');
  const handleEndSession = () => Alert.alert('End Session', 'Session ended!');
  const handleBack = () => Alert.alert('Back', 'Go back.');

  return (
    <SafeAreaView style={styles.safeArea}>
      <LinearGradient
        colors={["#1D0E2F", "#252154", "#2F104C"]}
        style={styles.gradientBg}
      >
        <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
          {/* Header */}
          <View style={styles.headerRow}>
            <TouchableOpacity onPress={handleBack} style={styles.headerIconBtn}>
              <Ionicons name="arrow-back" size={24} color="#fff" />
            </TouchableOpacity>
            <View style={styles.headerTitleWrap}>
              <Text style={styles.headerTitle}><Text style={styles.headerTitleHighlight}>Deep</Text> Thinking</Text>
            </View>
            <TouchableOpacity style={styles.headerIconBtn}>
              <Feather name="more-horizontal" size={22} color="#fff" />
            </TouchableOpacity>
          </View>
          {/* Subheader */}
          <Text style={styles.subheader}>Self Reflection</Text>
          <Text style={styles.sessionDuration}>Session duration: 15:23</Text>
          {/* Today's Focus */}
          <View style={styles.focusCard}>
            <Text style={styles.focusTitle}>{FOCUS.title}</Text>
            <Text style={styles.focusDesc}>{FOCUS.desc}</Text>
          </View>
          {/* Chat Section */}
          <View style={styles.chatSection}>
            {chat.map((msg) => (
              <View
                key={msg.id}
                style={[styles.chatBubbleWrap, msg.sender === 'user' ? styles.chatBubbleUserWrap : styles.chatBubbleAIWrap]}
              >
                {msg.sender === 'ai' && (
                  <Image source={AVATAR_AI} style={styles.chatAvatar} />
                )}
                <View style={[styles.chatBubble, msg.sender === 'user' ? styles.chatBubbleUser : styles.chatBubbleAI]}>
                  <Text style={styles.chatText}>{msg.text}</Text>
                  {msg.visualization && (
                    <View style={styles.visualizationCard}>
                      <Image source={msg.visualizationImg} style={styles.visualizationImg} />
                      <Text style={styles.visualizationDesc}>{msg.visualizationDesc}</Text>
                    </View>
                  )}
                </View>
                {msg.sender === 'user' && (
                  <Image source={AVATAR_USER} style={styles.chatAvatar} />
                )}
              </View>
            ))}
          </View>
          {/* Buttons */}
          <TouchableOpacity style={styles.startBtn} onPress={handleStartReflection} activeOpacity={0.85}>
            <LinearGradient
              colors={["#A084F7", "#6F4BF7"]}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
              style={styles.startBtnGradient}
            >
              <Text style={styles.startBtnText}>Start Reflection</Text>
            </LinearGradient>
          </TouchableOpacity>
          <TouchableOpacity style={styles.endBtn} onPress={handleEndSession} activeOpacity={0.85}>
            <Text style={styles.endBtnText}>End Session</Text>
          </TouchableOpacity>
        </ScrollView>
      </LinearGradient>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#1D0E2F',
  },
  gradientBg: {
    flex: 1,
    paddingHorizontal: 0,
    paddingTop: 0,
  },
  scrollContent: {
    paddingHorizontal: 0,
    paddingTop: 0,
    paddingBottom: 24,
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 18,
    paddingTop: Platform.OS === 'ios' ? 8 : 8,
    paddingBottom: 8,
    marginBottom: 2,
  },
  headerIconBtn: {
    padding: 6,
    borderRadius: 8,
    backgroundColor: 'rgba(255,255,255,0.04)',
  },
  headerTitleWrap: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#fff',
    fontFamily: 'title_font',
  },
  headerTitleHighlight: {
    backgroundColor: '#FFE14D',
    color: '#181A20',
    borderRadius: 4,
    paddingHorizontal: 4,
    fontWeight: 'bold',
  },
  subheader: {
    color: '#fff',
    fontSize: 17,
    fontWeight: 'bold',
    marginLeft: 18,
    marginTop: 8,
    marginBottom: 2,
    fontFamily: 'title_font',
  },
  sessionDuration: {
    color: '#B0B8D1',
    fontSize: 13,
    marginLeft: 18,
    marginBottom: 10,
    fontFamily: 'secondary_font',
  },
  focusCard: {
    backgroundColor: 'rgba(255,255,255,0.06)',
    borderRadius: 16,
    marginHorizontal: 18,
    marginBottom: 18,
    paddingHorizontal: 14,
    paddingTop: 10,
    paddingBottom: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.10,
    shadowRadius: 6,
    elevation: 4,
  },
  focusTitle: {
    color: '#fff',
    fontSize: 15,
    fontWeight: 'bold',
    marginBottom: 4,
    fontFamily: 'primary_font',
  },
  focusDesc: {
    color: '#B0B8D1',
    fontSize: 14,
    fontFamily: 'secondary_font',
  },
  chatSection: {
    marginHorizontal: 8,
    marginBottom: 18,
  },
  chatBubbleWrap: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    marginBottom: 10,
  },
  chatBubbleAIWrap: {
    justifyContent: 'flex-start',
  },
  chatBubbleUserWrap: {
    justifyContent: 'flex-end',
  },
  chatAvatar: {
    width: 32,
    height: 32,
    borderRadius: 16,
    marginHorizontal: 6,
    borderWidth: 2,
    borderColor: '#6C3EF5',
  },
  chatBubble: {
    maxWidth: '75%',
    paddingVertical: 12,
    paddingHorizontal: 14,
    borderRadius: 16,
    backgroundColor: 'rgba(255,255,255,0.08)',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.10,
    shadowRadius: 6,
    elevation: 4,
  },
  chatBubbleAI: {
    borderTopLeftRadius: 0,
  },
  chatBubbleUser: {
    borderTopRightRadius: 0,
    backgroundColor: 'rgba(108,62,245,0.13)',
  },
  chatText: {
    color: '#fff',
    fontSize: 14,
    fontFamily: 'primary_font',
  },
  visualizationCard: {
    backgroundColor: 'rgba(255,255,255,0.10)',
    borderRadius: 12,
    marginTop: 10,
    alignItems: 'center',
    padding: 10,
  },
  visualizationImg: {
    width: 120,
    height: 80,
    borderRadius: 8,
    marginBottom: 8,
    resizeMode: 'cover',
  },
  visualizationDesc: {
    color: '#B0B8D1',
    fontSize: 13,
    fontFamily: 'secondary_font',
    textAlign: 'center',
  },
  startBtn: {
    marginHorizontal: 18,
    marginBottom: 12,
    borderRadius: 16,
    overflow: 'hidden',
  },
  startBtnGradient: {
    paddingVertical: 16,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  startBtnText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 16,
    fontFamily: 'title_font',
  },
  endBtn: {
    marginHorizontal: 18,
    marginBottom: 18,
    borderRadius: 16,
    backgroundColor: 'rgba(255,255,255,0.08)',
    alignItems: 'center',
    paddingVertical: 16,
  },
  endBtnText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 16,
    fontFamily: 'title_font',
  },
});
