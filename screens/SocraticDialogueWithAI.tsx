import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, TextInput, ScrollView, ActivityIndicator } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';

// Mock API functions (replace with real API calls)
const fetchAIInsights = async (prompt: string) => {
  return new Promise(resolve => setTimeout(() => resolve({
    feedback: 'AI feedback and insights will appear here. This is a sample response from the AI, providing thoughtful analysis and suggestions based on your input.',
    actions: [
      'Practice active listening in your next conversation.',
      'Try an empathetic reflection exercise.',
      'Set one respectful boundary today.'
    ]
  }), 1200));
};

const fetchSkillModules = async () => {
  return new Promise(resolve => setTimeout(() => resolve([
    { title: 'Empathetic Communication', duration: '4 minutes', description: 'Learn to listen and respond in sensitive situations.' },
    { title: 'Conflict Resolution', duration: '11 minutes', description: 'Handle disagreements with care and clarity.' },
    { title: 'Setting Boundaries', duration: '9 minutes', description: 'Respectfully assert your needs and limits.' },
  ]), 800));
};

const SocraticDialogueWithAI = () => {
  const [prompt, setPrompt] = useState('');
  const [aiFeedback, setAIFeedback] = useState('');
  const [aiActions, setAIActions] = useState<string[]>([]);
  const [modules, setModules] = useState<any[]>([]);
  const [loadingAI, setLoadingAI] = useState(false);
  const [loadingModules, setLoadingModules] = useState(true);
  const [selectedModule, setSelectedModule] = useState<number | null>(null);

  useEffect(() => {
    fetchSkillModules().then((data: any) => {
      setModules(data);
      setLoadingModules(false);
    });
  }, []);

  const handleAIPrompt = async () => {
    if (!prompt.trim()) return;
    setLoadingAI(true);
    const res: any = await fetchAIInsights(prompt);
    setAIFeedback(res.feedback);
    setAIActions(res.actions);
    setLoadingAI(false);
  };

  return (
    <View style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        {/* Header */}
        <Text style={styles.headerTitle}>Socratic dialogue with AI</Text>
        <Text style={styles.headerSubtitle}>Build Better Relationships</Text>
        <Text style={styles.headerDesc}>Challenge your thoughts through Socratic questioning and AI insights.</Text>

        {/* Main Card */}
        <View style={styles.mainCard}>
          <TouchableOpacity style={styles.micButton} activeOpacity={0.7}>
            <Ionicons name="mic" size={38} color="#A084E8" />
          </TouchableOpacity>
          <Text style={styles.tapText}>Tap to start Conversation</Text>
        </View>

        {/* Prompt Input */}
        <View style={styles.promptSection}>
          <Text style={styles.promptLabel}>Question about your thoughts/related area (one line)</Text>
          <TextInput
            style={styles.promptInput}
            placeholder="Example: I often feel misunderstood during disagreements. How can I communicate better?"
            placeholderTextColor="#B0A9C7"
            value={prompt}
            onChangeText={setPrompt}
            multiline
            numberOfLines={2}
          />
          <TouchableOpacity style={styles.askButton} onPress={handleAIPrompt}>
            <Text style={styles.askButtonText}>Ask AI</Text>
          </TouchableOpacity>
        </View>

        {/* AI Insights & Feedback */}
        <View style={styles.aiSection}>
          <Text style={styles.aiSectionTitle}>AI Insights & Feedback</Text>
          {loadingAI ? (
            <ActivityIndicator color="#A084E8" style={{ marginVertical: 16 }} />
          ) : (
            <Text style={styles.aiFeedback}>{aiFeedback || 'AI will provide a response here based on your input.'}</Text>
          )}
        </View>

        {/* Action Items */}
        <View style={styles.actionSection}>
          <Text style={styles.actionTitle}>Action Items</Text>
          {aiActions.length === 0 ? (
            <Text style={styles.actionEmpty}>No action items yet.</Text>
          ) : (
            aiActions.map((item, idx) => (
              <View key={idx} style={styles.actionItem}>
                <Ionicons name="checkmark-circle" size={20} color="#A084E8" style={{ marginRight: 8 }} />
                <Text style={styles.actionText}>{item}</Text>
              </View>
            ))
          )}
        </View>

        {/* Relationship Skill Building Modules */}
        <View style={styles.modulesSection}>
          <Text style={styles.modulesTitle}>Relationship skill building modules</Text>
          {loadingModules ? (
            <ActivityIndicator color="#A084E8" style={{ marginVertical: 16 }} />
          ) : (
            modules.map((mod, idx) => (
              <TouchableOpacity
                key={idx}
                style={[styles.moduleCard, selectedModule === idx && styles.moduleCardSelected]}
                onPress={() => setSelectedModule(idx)}
                activeOpacity={0.85}
              >
                <View style={{ flex: 1 }}>
                  <Text style={styles.moduleTitle}>{mod.title}</Text>
                  <Text style={styles.moduleDesc}>{mod.description}</Text>
                </View>
                <View style={styles.moduleRight}>
                  <Ionicons name="time-outline" size={18} color="#B0A9C7" />
                  <Text style={styles.moduleDuration}>{mod.duration}</Text>
                </View>
              </TouchableOpacity>
            ))
          )}
        </View>
      </ScrollView>
      {/* Bottom Button */}
      <TouchableOpacity style={styles.bottomButton} activeOpacity={0.85}>
        <LinearGradient
          colors={["#A084E8", "#8B5CF6"]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 0 }}
          style={styles.gradientButton}
        >
          <Text style={styles.bottomButtonText}>End Session</Text>
        </LinearGradient>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#18122B',
  },
  scrollContent: {
    padding: 22,
    paddingBottom: 120,
  },
  headerTitle: {
    color: '#fff',
    fontSize: 22,
    fontWeight: 'bold',
    marginTop: 12,
    fontFamily: 'Comfortaa-Bold',
  },
  headerSubtitle: {
    color: '#A084E8',
    fontSize: 16,
    fontWeight: 'bold',
    marginTop: 6,
    fontFamily: 'Comfortaa-Bold',
  },
  headerDesc: {
    color: '#B0A9C7',
    fontSize: 14,
    marginTop: 2,
    marginBottom: 18,
    fontFamily: 'Comfortaa-Regular',
  },
  mainCard: {
    backgroundColor: '#393053',
    borderRadius: 18,
    alignItems: 'center',
    paddingVertical: 28,
    marginBottom: 18,
    shadowColor: '#000',
    shadowOpacity: 0.12,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 2 },
  },
  micButton: {
    backgroundColor: '#fff',
    width: 64,
    height: 64,
    borderRadius: 32,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 10,
    shadowColor: '#A084E8',
    shadowOpacity: 0.18,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 2 },
  },
  tapText: {
    color: '#fff',
    fontSize: 15,
    fontFamily: 'Comfortaa-Medium',
  },
  promptSection: {
    backgroundColor: '#393053',
    borderRadius: 14,
    padding: 16,
    marginBottom: 18,
  },
  promptLabel: {
    color: '#fff',
    fontSize: 13,
    marginBottom: 6,
    fontFamily: 'Comfortaa-Bold',
  },
  promptInput: {
    backgroundColor: '#2D264B',
    borderRadius: 8,
    color: '#fff',
    fontSize: 14,
    padding: 10,
    minHeight: 44,
    fontFamily: 'Comfortaa-Regular',
    marginBottom: 10,
  },
  askButton: {
    backgroundColor: '#A084E8',
    borderRadius: 8,
    alignItems: 'center',
    paddingVertical: 10,
  },
  askButtonText: {
    color: '#fff',
    fontSize: 15,
    fontFamily: 'Comfortaa-Bold',
  },
  aiSection: {
    backgroundColor: '#393053',
    borderRadius: 14,
    padding: 16,
    marginBottom: 18,
  },
  aiSectionTitle: {
    color: '#A084E8',
    fontSize: 15,
    fontFamily: 'Comfortaa-Bold',
    marginBottom: 6,
  },
  aiFeedback: {
    color: '#fff',
    fontSize: 14,
    fontFamily: 'Comfortaa-Regular',
  },
  actionSection: {
    backgroundColor: '#393053',
    borderRadius: 14,
    padding: 16,
    marginBottom: 18,
  },
  actionTitle: {
    color: '#A084E8',
    fontSize: 15,
    fontFamily: 'Comfortaa-Bold',
    marginBottom: 6,
  },
  actionEmpty: {
    color: '#B0A9C7',
    fontSize: 13,
    fontFamily: 'Comfortaa-Regular',
  },
  actionItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 6,
  },
  actionText: {
    color: '#fff',
    fontSize: 14,
    fontFamily: 'Comfortaa-Regular',
  },
  modulesSection: {
    marginBottom: 24,
  },
  modulesTitle: {
    color: '#A084E8',
    fontSize: 15,
    fontFamily: 'Comfortaa-Bold',
    marginBottom: 10,
  },
  moduleCard: {
    backgroundColor: '#393053',
    borderRadius: 14,
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    marginBottom: 12,
    borderWidth: 1.5,
    borderColor: 'transparent',
  },
  moduleCardSelected: {
    borderColor: '#A084E8',
    backgroundColor: '#4F4582',
  },
  moduleTitle: {
    color: '#fff',
    fontSize: 15,
    fontFamily: 'Comfortaa-Bold',
    marginBottom: 2,
  },
  moduleDesc: {
    color: '#B0A9C7',
    fontSize: 13,
    fontFamily: 'Comfortaa-Regular',
  },
  moduleRight: {
    alignItems: 'center',
    marginLeft: 16,
  },
  moduleDuration: {
    color: '#B0A9C7',
    fontSize: 12,
    fontFamily: 'Comfortaa-Medium',
    marginTop: 2,
  },
  bottomButton: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    paddingHorizontal: 22,
    paddingBottom: 24,
    paddingTop: 0,
    backgroundColor: 'transparent',
    alignItems: 'center',
    borderTopLeftRadius: 18,
    borderTopRightRadius: 18,
    shadowColor: '#000',
    shadowOpacity: 0.12,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: -2 },
  },
  gradientButton: {
    width: '100%',
    borderRadius: 12,
    paddingVertical: 18,
    alignItems: 'center',
    justifyContent: 'center',
  },
  bottomButtonText: {
    color: '#fff',
    fontSize: 17,
    fontFamily: 'Comfortaa-Bold',
    letterSpacing: 0.5,
  },
});

export default SocraticDialogueWithAI;
