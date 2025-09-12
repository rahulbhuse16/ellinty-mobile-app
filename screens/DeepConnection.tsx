import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, ActivityIndicator } from 'react-native';
import { Ionicons, Feather } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';

// Mock API function
const fetchDeepConnectionData = async () => {
  return new Promise(resolve => setTimeout(() => resolve({
    description: 'Meaningful connection means feeling heard, loved, and valued. Deep Connection is designed to help you build that magic with anyone through powerful prompts.',
    howItWorks: [
      'Choose a Topic that interests both of you for a meaningful conversation.',
      'Get AI-guided questions and prompts.',
      'Share your response and build connections.',
    ],
    topics: [
      { id: 1, title: 'Life Awareness', desc: 'Explore your thoughts, beliefs, and values.' },
      { id: 2, title: 'Life Adventures', desc: 'Share your favorite memories and dreams.' },
      { id: 3, title: 'Growth', desc: 'Discuss personal growth and learning.' },
      { id: 4, title: 'Relationships', desc: 'Talk about love, friendship, and connection.' },
    ],
    prompts: [
      { id: 1, text: 'What is one experience that changed your perspective on life?', tag: 'Life Awareness' },
      { id: 2, text: 'How do you define emotional intimacy in a relationship?', tag: 'Growth' },
      { id: 3, text: 'What’s something you believe that most people disagree with?', tag: 'Life Adventures' },
    ],
    assistant: {
      title: 'Connection Assistant',
      desc: 'Need help getting started? Our AI Assistant can guide you through a meaningful conversation tailored for you and your partner.',
    },
  }), 900));
};

const DeepConnection = () => {
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchDeepConnectionData().then((d: any) => {
      setData(d);
      setLoading(false);
    });
  }, []);

  if (loading || !data) {
    return (
      <View style={[styles.container, { justifyContent: 'center', alignItems: 'center' }]}> 
        <ActivityIndicator color="#A084E8" size="large" />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={styles.headerRow}>
          <TouchableOpacity>
            <Ionicons name="chevron-back" size={24} color="#fff" />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Deep Connection</Text>
        </View>
        {/* Description Card */}
        <View style={styles.descCard}>
          <View style={styles.descRow}>
            <Ionicons name="sparkles" size={22} color="#A084E8" style={{ marginRight: 10 }} />
            <View style={{ flex: 1 }}>
              <Text style={styles.descTitle}>Deep Connection</Text>
              <Text style={styles.descText}>{data.description}</Text>
            </View>
            <TouchableOpacity style={styles.learnMoreBtn}><Text style={styles.learnMoreBtnText}>Learn More</Text></TouchableOpacity>
          </View>
        </View>
        {/* How it works */}
        <Text style={styles.sectionTitle}>How it works</Text>
        <View style={styles.howItWorksCard}>
          {data.howItWorks.map((step: string, idx: number) => (
            <View key={idx} style={styles.howItWorksRow}>
              <View style={styles.howItWorksNum}><Text style={styles.howItWorksNumText}>{idx + 1}</Text></View>
              <Text style={styles.howItWorksText}>{step}</Text>
            </View>
          ))}
        </View>
        {/* Conversational Topics */}
        <View style={styles.topicsHeaderRow}>
          <Text style={styles.sectionTitle}>Conversational Topics</Text>
          <TouchableOpacity><Text style={styles.seeMoreText}>See More</Text></TouchableOpacity>
        </View>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.topicsRow}>
          {data.topics.map((topic: any) => (
            <TouchableOpacity key={topic.id} style={styles.topicCard}>
              <Text style={styles.topicTitle}>{topic.title}</Text>
              <Text style={styles.topicDesc}>{topic.desc}</Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
        {/* Featured Prompts */}
        <Text style={styles.sectionTitle}>Featured Prompts</Text>
        {data.prompts.map((prompt: any) => (
          <View key={prompt.id} style={styles.promptCard}>
            <Text style={styles.promptText}>{prompt.text}</Text>
            <View style={styles.promptTag}><Text style={styles.promptTagText}>{prompt.tag}</Text></View>
            <TouchableOpacity style={styles.promptBtn}><Text style={styles.promptBtnText}>Start</Text></TouchableOpacity>
          </View>
        ))}
        {/* Connection Assistant */}
        <View style={styles.assistantCard}>
          <View style={styles.assistantRow}>
            <Ionicons name="chatbubbles" size={22} color="#A084E8" style={{ marginRight: 10 }} />
            <View style={{ flex: 1 }}>
              <Text style={styles.assistantTitle}>{data.assistant.title}</Text>
              <Text style={styles.assistantDesc}>{data.assistant.desc}</Text>
            </View>
          </View>
          <TouchableOpacity style={styles.assistantBtn}>
            <LinearGradient
              colors={["#A084E8", "#8B5CF6"]}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 0 }}
              style={styles.assistantBtnGradient}
            >
              <Text style={styles.assistantBtnText}>Start With AI Guidance</Text>
            </LinearGradient>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#18122B',
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 18,
    marginBottom: 10,
    marginLeft: 18,
  },
  headerTitle: {
    color: '#fff',
    fontSize: 20,
    fontFamily: 'Comfortaa-Bold',
    marginLeft: 12,
  },
  descCard: {
    backgroundColor: '#393053',
    borderRadius: 18,
    marginHorizontal: 16,
    marginBottom: 16,
    padding: 18,
  },
  descRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
  },
  descTitle: {
    color: '#A084E8',
    fontSize: 16,
    fontFamily: 'Comfortaa-Bold',
    marginBottom: 2,
  },
  descText: {
    color: '#fff',
    fontSize: 14,
    fontFamily: 'Comfortaa-Regular',
    marginBottom: 2,
  },
  learnMoreBtn: {
    backgroundColor: '#2D264B',
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 6,
    alignSelf: 'flex-start',
    marginLeft: 8,
  },
  learnMoreBtnText: {
    color: '#A084E8',
    fontSize: 13,
    fontFamily: 'Comfortaa-Bold',
  },
  sectionTitle: {
    color: '#A084E8',
    fontSize: 15,
    fontFamily: 'Comfortaa-Bold',
    marginLeft: 22,
    marginBottom: 8,
    marginTop: 8,
  },
  howItWorksCard: {
    backgroundColor: '#393053',
    borderRadius: 14,
    marginHorizontal: 16,
    marginBottom: 14,
    padding: 16,
  },
  howItWorksRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  howItWorksNum: {
    backgroundColor: '#A084E8',
    borderRadius: 8,
    width: 28,
    height: 28,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 10,
  },
  howItWorksNumText: {
    color: '#fff',
    fontSize: 15,
    fontFamily: 'Comfortaa-Bold',
  },
  howItWorksText: {
    color: '#fff',
    fontSize: 14,
    fontFamily: 'Comfortaa-Regular',
    flex: 1,
    flexWrap: 'wrap',
  },
  topicsHeaderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginRight: 18,
    marginTop: 8,
    marginBottom: 0,
    justifyContent: 'space-between',
  },
  seeMoreText: {
    color: '#A084E8',
    fontSize: 13,
    fontFamily: 'Comfortaa-Bold',
    marginRight: 8,
  },
  topicsRow: {
    marginLeft: 16,
    marginBottom: 10,
    marginTop: 2,
  },
  topicCard: {
    backgroundColor: '#2D264B',
    borderRadius: 10,
    paddingVertical: 14,
    paddingHorizontal: 18,
    marginRight: 10,
    width: 140,
    minHeight: 70,
    justifyContent: 'center',
  },
  topicTitle: {
    color: '#fff',
    fontSize: 15,
    fontFamily: 'Comfortaa-Bold',
    marginBottom: 2,
  },
  topicDesc: {
    color: '#B0A9C7',
    fontSize: 13,
    fontFamily: 'Comfortaa-Regular',
  },
  promptCard: {
    backgroundColor: '#393053',
    borderRadius: 14,
    marginHorizontal: 16,
    marginBottom: 12,
    padding: 14,
  },
  promptText: {
    color: '#fff',
    fontSize: 14,
    fontFamily: 'Comfortaa-Regular',
    marginBottom: 8,
  },
  promptTag: {
    backgroundColor: '#2D264B',
    borderRadius: 8,
    alignSelf: 'flex-start',
    paddingHorizontal: 10,
    paddingVertical: 4,
    marginBottom: 8,
  },
  promptTagText: {
    color: '#A084E8',
    fontSize: 12,
    fontFamily: 'Comfortaa-Bold',
  },
  promptBtn: {
    backgroundColor: '#A084E8',
    borderRadius: 8,
    alignItems: 'center',
    paddingVertical: 8,
    paddingHorizontal: 18,
    alignSelf: 'flex-end',
  },
  promptBtnText: {
    color: '#fff',
    fontSize: 14,
    fontFamily: 'Comfortaa-Bold',
  },
  assistantCard: {
    backgroundColor: '#393053',
    borderRadius: 18,
    marginHorizontal: 16,
    marginBottom: 24,
    padding: 18,
  },
  assistantRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 10,
  },
  assistantTitle: {
    color: '#A084E8',
    fontSize: 16,
    fontFamily: 'Comfortaa-Bold',
    marginBottom: 2,
  },
  assistantDesc: {
    color: '#fff',
    fontSize: 14,
    fontFamily: 'Comfortaa-Regular',
    marginBottom: 2,
  },
  assistantBtn: {
    marginTop: 2,
    borderRadius: 12,
    overflow: 'hidden',
  },
  assistantBtnGradient: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 16,
    borderRadius: 12,
  },
  assistantBtnText: {
    color: '#fff',
    fontSize: 16,
    fontFamily: 'Comfortaa-Bold',
  },
});

export default DeepConnection;


