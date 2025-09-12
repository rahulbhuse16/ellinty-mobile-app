import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, TextInput, Image, ActivityIndicator } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

// Replace with your real API endpoint
const API_URL = 'https://your-api.com/journal-prompt';

const fetchJournalPromptData = async () => {
  const response = await fetch(API_URL);
  if (!response.ok) throw new Error('Failed to fetch');
  return await response.json();
};

const PROMPT_FIELDS = [
  'Theme', 'Tone', 'Purpose', 'Target Audience',
  'Length/Words', 'Complexity', 'Highlights', 'Key Words',
];

const JournalPrompt = () => {
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [promptInputs, setPromptInputs] = useState<{ [key: string]: string }>({});

  useEffect(() => {
    setLoading(true);
    fetchJournalPromptData()
      .then((d) => {
        setData(d);
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message || 'Error');
        setLoading(false);
      });
  }, []);

  if (loading) {
    return (
      <View style={[styles.container, { justifyContent: 'center', alignItems: 'center' }]}> 
        <ActivityIndicator color="#A084E8" size="large" />
      </View>
    );
  }
  if (error) {
    return (
      <View style={[styles.container, { justifyContent: 'center', alignItems: 'center' }]}> 
        <Text style={{ color: 'red' }}>{error}</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={styles.headerRow}>
          <Image source={{ uri: data.user.avatar }} style={styles.avatar} />
          <View style={{ flex: 1 }}>
            <Text style={styles.headerTitle}>Hey {data.user.name}</Text>
            <Text style={styles.headerSubTitle}>Start reflecting your ideas</Text>
          </View>
          <TouchableOpacity style={styles.headerIcon}><Ionicons name="search" size={20} color="#fff" /></TouchableOpacity>
          <TouchableOpacity style={styles.headerIcon}><Ionicons name="lock-closed" size={20} color="#fff" /></TouchableOpacity>
        </View>
        {/* Prompt Fields */}
        <View style={styles.promptFieldsGrid}>
          {PROMPT_FIELDS.map((field) => (
            <TextInput
              key={field}
              style={styles.promptField}
              placeholder={field}
              placeholderTextColor="#B0A9C7"
              value={promptInputs[field] || ''}
              onChangeText={text => setPromptInputs(inputs => ({ ...inputs, [field]: text }))}
            />
          ))}
        </View>
        {/* Write Journal Prompt */}
        <Text style={styles.sectionTitle}>Write journal prompt</Text>
        <View style={styles.textAreaBox}>
          <Text style={styles.textAreaText}>{data.writePrompt}</Text>
        </View>
        {/* Full Journal as per prompt */}
        <Text style={styles.sectionTitle}>Full Journal as per prompt</Text>
        <View style={styles.textAreaBox}>
          <Text style={styles.textAreaText}>{data.fullJournal}</Text>
        </View>
        {/* Suggested feedback and insight from AI */}
        <Text style={styles.sectionTitle}>Suggested feedback and insight from Ai</Text>
        <View style={styles.textAreaBox}>
          <Text style={styles.textAreaText}>{data.aiFeedback}</Text>
        </View>
        {/* Suggested Journal from AI */}
        <Text style={styles.sectionTitle}>Suggested Journal from Ai</Text>
        <View style={styles.textAreaBox}>
          <Text style={styles.textAreaText}>{data.aiJournal}</Text>
        </View>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#18122B' },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 18,
    marginBottom: 10,
    marginLeft: 18,
    marginRight: 18,
  },
  avatar: {
    width: 44,
    height: 44,
    borderRadius: 22,
    marginRight: 12,
    borderWidth: 2,
    borderColor: '#A084E8',
  },
  headerTitle: {
    color: '#fff',
    fontSize: 18,
    fontFamily: 'Comfortaa-Bold',
  },
  headerSubTitle: {
    color: '#B0A9C7',
    fontSize: 14,
    fontFamily: 'Comfortaa-Regular',
  },
  headerIcon: {
    marginLeft: 10,
    padding: 6,
    borderRadius: 8,
    backgroundColor: 'rgba(160,132,232,0.08)',
  },
  promptFieldsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginHorizontal: 16,
    marginBottom: 10,
    gap: 8,
  },
  promptField: {
    backgroundColor: '#2D264B',
    borderRadius: 8,
    color: '#fff',
    fontSize: 14,
    fontFamily: 'Comfortaa-Regular',
    paddingHorizontal: 12,
    paddingVertical: 10,
    marginRight: 8,
    marginBottom: 8,
    flexBasis: '47%',
    minWidth: '47%',
    maxWidth: '47%',
  },
  sectionTitle: {
    color: '#A084E8',
    fontSize: 15,
    fontFamily: 'Comfortaa-Bold',
    marginLeft: 22,
    marginBottom: 8,
    marginTop: 8,
  },
  textAreaBox: {
    backgroundColor: '#393053',
    borderRadius: 14,
    marginHorizontal: 16,
    marginBottom: 10,
    padding: 14,
  },
  textAreaText: {
    color: '#fff',
    fontSize: 14,
    fontFamily: 'Comfortaa-Regular',
  },
});

export default JournalPrompt;


