import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  TextInput,
  TouchableOpacity,
  Alert,
  Platform,
  KeyboardAvoidingView,
  ScrollView,
} from 'react-native';
import { Ionicons, Feather } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';

const AI_INSIGHTS = [
  'How does this connect to your previous experiences?',
  'What assumptions are you making here?',
  'Can you explore this from a different perspective?',
];

const MODES = [
  { key: 'self', label: 'Self Reflection' },
  { key: 'problem', label: 'Problem-Solving' },
  { key: 'creative', label: 'Creative-Thinking' },
];

export default function DeepThinkingWithSession() {
  const [thought, setThought] = useState('');
  const [selectedMode, setSelectedMode] = useState('self');
  const [insights, setInsights] = useState<string[]>([]);
  const [loading, setLoading] = useState(true);

  // Simulate API fetch for insights
  useEffect(() => {
    setLoading(true);
    setTimeout(() => {
      setInsights(AI_INSIGHTS);
      setLoading(false);
    }, 600);
  }, []);

  const handleMic = () => Alert.alert('Voice Input', 'Simulate voice input.');
  const handleInsight = (text: string) => setThought((prev) => prev ? prev + ' ' + text : text);
  const handleStartSession = () => Alert.alert('Session Started', 'Your deep thinking session has started!');
  const handleBack = () => Alert.alert('Back', 'Go back.');

  return (
    <SafeAreaView style={styles.safeArea}>
      <LinearGradient
        colors={["#1D0E2F", "#252154", "#2F104C"]}
        style={styles.gradientBg}
      >
        <KeyboardAvoidingView
          style={{ flex: 1 }}
          behavior={Platform.OS === 'ios' ? 'padding' : undefined}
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
            {/* Prompt */}
            <Text style={styles.promptTitle}>What's on your mind today?</Text>
            <Text style={styles.sessionDuration}>Session duration: 15:23</Text>
            {/* Input */}
            <View style={styles.inputCard}>
              <TextInput
                style={styles.input}
                placeholder="Share your thoughts here..."
                placeholderTextColor="#B0B8D1"
                value={thought}
                onChangeText={setThought}
                multiline
                textAlignVertical="top"
                maxLength={500}
              />
              <TouchableOpacity style={styles.inputMicBtn} onPress={handleMic}>
                <Feather name="mic" size={20} color="#B0B8D1" />
              </TouchableOpacity>
            </View>
            {/* AI Insights */}
            <Text style={styles.insightsTitle}>AI Companion Insights</Text>
            <View style={styles.insightsRow}>
              {loading ? null : insights.map((insight, i) => (
                <TouchableOpacity
                  key={i}
                  style={styles.insightPill}
                  onPress={() => handleInsight(insight)}
                >
                  <Text style={styles.insightPillText}>{insight}</Text>
                </TouchableOpacity>
              ))}
            </View>
            {/* Modes */}
            <View style={styles.modesRow}>
              {MODES.map((mode) => (
                <TouchableOpacity
                  key={mode.key}
                  style={[styles.modeCard, selectedMode === mode.key && styles.modeCardActive]}
                  onPress={() => setSelectedMode(mode.key)}
                  activeOpacity={0.85}
                >
                  <View style={styles.modeMicWrap}>
                    <Feather name="mic" size={20} color={selectedMode === mode.key ? '#6C3EF5' : '#fff'} />
                  </View>
                  <Text style={[styles.modeLabel, selectedMode === mode.key && styles.modeLabelActive]}>{mode.label}</Text>
                </TouchableOpacity>
              ))}
            </View>
          </ScrollView>
          {/* Start Session Button */}
          <TouchableOpacity
            style={[styles.startBtn, !thought && { opacity: 0.5 }]}
            onPress={handleStartSession}
            disabled={!thought}
            activeOpacity={0.85}
          >
            <LinearGradient
              colors={["#A084F7", "#6F4BF7"]}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
              style={styles.startBtnGradient}
            >
              <Text style={styles.startBtnText}>Start Session</Text>
            </LinearGradient>
          </TouchableOpacity>
        </KeyboardAvoidingView>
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
  promptTitle: {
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
  inputCard: {
    backgroundColor: 'rgba(255,255,255,0.06)',
    borderRadius: 16,
    marginHorizontal: 18,
    marginBottom: 18,
    paddingHorizontal: 14,
    paddingTop: 8,
    paddingBottom: 8,
    minHeight: 90,
    position: 'relative',
  },
  input: {
    color: '#fff',
    fontSize: 15,
    fontFamily: 'primary_font',
    minHeight: 70,
    maxHeight: 120,
    paddingRight: 36,
  },
  inputMicBtn: {
    position: 'absolute',
    right: 14,
    bottom: 14,
    backgroundColor: 'rgba(255,255,255,0.08)',
    borderRadius: 16,
    padding: 7,
  },
  insightsTitle: {
    color: '#fff',
    fontSize: 15,
    fontWeight: 'bold',
    marginLeft: 18,
    marginBottom: 8,
    fontFamily: 'title_font',
  },
  insightsRow: {
    flexDirection: 'column',
    alignItems: 'stretch',
    marginHorizontal: 18,
    marginBottom: 18,
    gap: 10,
  },
  insightPill: {
    backgroundColor: 'rgba(255,255,255,0.08)',
    borderRadius: 12,
    paddingVertical: 12,
    paddingHorizontal: 16,
    marginBottom: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
  insightPillText: {
    color: '#fff',
    fontSize: 14,
    fontFamily: 'primary_font',
    textAlign: 'center',
  },
  modesRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginHorizontal: 12,
    marginBottom: 18,
    marginTop: 2,
  },
  modeCard: {
    backgroundColor: 'rgba(255,255,255,0.08)',
    borderRadius: 16,
    flex: 1,
    minHeight: 90,
    marginHorizontal: 6,
    paddingVertical: 18,
    paddingHorizontal: 8,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.10,
    shadowRadius: 8,
    elevation: 6,
  },
  modeCardActive: {
    backgroundColor: '#6C3EF5',
  },
  modeMicWrap: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: 'rgba(108,62,245,0.13)',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 10,
  },
  modeLabel: {
    color: '#fff',
    fontSize: 14,
    fontFamily: 'primary_font',
    fontWeight: '600',
    textAlign: 'center',
  },
  modeLabelActive: {
    color: '#FFE14D',
  },
  startBtn: {
    marginHorizontal: 18,
    marginBottom: 18,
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
});
