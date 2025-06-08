import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Pressable,
  StatusBar,
  ScrollView,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { SafeAreaView } from 'react-native-safe-area-context'; // ✅ Make sure this is installed

const SoundTrackScreen = () => {
  const [isRecording, setIsRecording] = useState(false);

  return (
    <LinearGradient
      colors={['#1D0E2F', '#252154', '#2F104C']}
      style={styles.container}
    >
      <SafeAreaView style={{ flex: 1 }}>
        <StatusBar barStyle="light-content" />
        
        <ScrollView contentContainerStyle={styles.scrollContainer}>
          {/* Top Bar */}
          <View style={styles.topBar}>
            <TouchableOpacity style={styles.statusButton}>
              <Text style={styles.statusText}>Status</Text>
              <Ionicons name="chevron-down" size={20} color="white" />
            </TouchableOpacity>
            <View style={styles.scoreContainer}>
              <Text style={styles.scoreText}>score : 02</Text>
            </View>
          </View>

          {/* Title Section */}
          <View style={styles.titleSection}>
            <TouchableOpacity style={styles.backButton}>
              <Ionicons name="arrow-back" size={24} color="#fff" />
            </TouchableOpacity>
            <Text style={styles.title}>Sound Track Of You</Text>
          </View>

          {/* Circle Placeholder */}
          <View style={styles.circlePlaceholder}></View>
          <Text style={styles.instructionText}>
            Your turn to pick an imaginary song title
          </Text>

          {/* Spacer to push mic to bottom visually if content is short */}
          <View style={{ height: 300 }} />
        </ScrollView>

        {/* Microphone Button */}
        <View style={styles.microphoneContainer}>
          <Pressable
            onPressIn={() => setIsRecording(true)}
            onPressOut={() => setIsRecording(false)}
            style={[styles.micButton, isRecording && styles.micButtonActive]}
          >
            <Ionicons name="mic" size={50} color="white" />
          </Pressable>
          <Text style={styles.pressHoldText}>Press and hold</Text>
        </View>
      </SafeAreaView>
    </LinearGradient>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollContainer: {
    paddingBottom: 140,
  },
  topBar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    marginBottom: 20,
  },
  statusButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'transparent',
  },
  statusText: {
    color: 'white',
    fontSize: 16,
    marginRight: 5,
  },
  titleSection: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
    marginBottom: 30,
  },
  backButton: {
    width: 40,
    height: 40,
    borderRadius: 10,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.2)',
    marginRight: 15,
  },
  scoreContainer: {
    backgroundColor: 'white',
    paddingHorizontal: 15,
    paddingVertical: 8,
    borderRadius: 20,
  },
  scoreText: {
    color: '#1f1b35',
    fontWeight: '600',
  },
  title: {
    color: 'white',
    fontSize: 24,
    fontWeight: 'bold',
    flex: 1,
  },
  circlePlaceholder: {
    width: 200,
    height: 200,
    borderRadius: 100,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    alignSelf: 'center',
    marginTop: 20,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  instructionText: {
    color: 'white',
    textAlign: 'center',
    fontSize: 16,
    opacity: 0.8,
    marginTop: 20,
  },
  microphoneContainer: {
    position: 'absolute',
    bottom: 40,
    left: 0,
    right: 0,
    paddingBottom: 70,
    alignItems: 'center',
  },
  micButton: {
    width: 90,
    height: 90,
    borderRadius: 45,
    borderWidth: 10,
    borderColor: 'white',
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 10,
  },
  micButtonActive: {
    backgroundColor: '#e0e0e0',
    transform: [{ scale: 0.95 }],
  },
  pressHoldText: {
    color: 'white',
    opacity: 0.8,
  },
});

export default SoundTrackScreen;
