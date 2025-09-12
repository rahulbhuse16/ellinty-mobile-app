import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import TopHeader from '../components/TopHeader';
import { CircleFade } from 'react-native-animated-spinkit';

// Mock API functions (replace with real API calls)
const fetchFocusAreas = async () => {
  return new Promise(resolve => setTimeout(() => resolve([
    { label: 'Relationship Management', percent: 82 },
    { label: 'Work-life Balance', percent: 92 },
    { label: 'Personal Growth', percent: 98 },
  ]), 800));
};

const fetchSessionNotes = async () => {
  return new Promise(resolve => setTimeout(() => resolve([
    {
      date: 'September 15,2023',
      session: 'Session#12',
      topic: 'Work-life Balance',
      note: 'Looking for someone to explore the city with and have meaningful conversations.',
      rating: 5,
    },
    {
      date: 'September 15,2023',
      session: 'Session#12',
      topic: 'Work-life Balance',
      note: 'Looking for someone to explore the city with and have meaningful conversations.',
      rating: 5,
    },
  ]), 900));
};

const fetchActionItems = async () => {
  return new Promise(resolve => setTimeout(() => resolve([
    'Provide active listening exercises',
    'Try the suggested mindfulness routine',
    'Try the suggested mindfulness routine',
  ]), 700));
};

const PersonalCoachingAndTherapy = () => {
  const [focusAreas, setFocusAreas] = useState<any[]>([]);
  const [sessionNotes, setSessionNotes] = useState<any[]>([]);
  const [actionItems, setActionItems] = useState<string[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([
      fetchFocusAreas(),
      fetchSessionNotes(),
      fetchActionItems(),
    ]).then(([fa, sn, ai]) => {
      setFocusAreas(fa as any[]);
      setSessionNotes(sn as any[]);
      setActionItems(ai as string[]);
      setLoading(false);
    });
  }, []);

  return (
    <View style={styles.container}>
              <TopHeader text='Personal Coaching And Therapy'/>

      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        {/* Header */}

        {/* Focus Areas */}
        <Text style={styles.sectionTitle}>Current Focus Areas</Text>
        {loading ? (
          <CircleFade  color="#A084E8" style={{ marginVertical: 20 ,alignSelf:"center"}} />
        ) : (
          <View style={{ marginBottom: 18 }}>
            {focusAreas.map((area, idx) => (
              <View key={idx} style={styles.focusAreaCard}>
                <View style={styles.focusAreaRow}>
                  <Text style={styles.focusAreaLabel}>{area.label}</Text>
                  <Text style={styles.focusAreaPercent}>{area.percent}%</Text>
                </View>
                <LinearGradient
                  colors={["#A084E8", "#8B5CF6"]}
                  start={{ x: 0, y: 0 }}
                  end={{ x: 1, y: 0 }}
                  style={[styles.progressBar, { width: `${area.percent}%` }]}
                />
                <View style={styles.progressBarBg} />
              </View>
            ))}
          </View>
        )}

        {/* Recent Sessions Notes */}
        <Text style={styles.sectionTitle}>Recent Sessions Notes</Text>
        {loading ? (
          <CircleFade color="#A084E8" style={{ marginVertical: 20,alignSelf:"center" }} />
        ) : (
          <View style={{ marginBottom: 18 }}>
            {sessionNotes.map((note, idx) => (
              <View key={idx} style={styles.sessionCard}>
                <View style={styles.sessionRow}>
                  <Text style={styles.sessionDate}>{note.date}</Text>
                  <View style={styles.starsRow}>
                    {[...Array(note.rating)].map((_, i) => (
                      <Ionicons key={i} name="star" size={16} color="#FFD700" style={{ marginLeft: 2 }} />
                    ))}
                  </View>
                </View>
                <Text style={styles.sessionNum}>{note.session}</Text>
                <Text style={styles.sessionTopic}>Topics: {note.topic}</Text>
                <Text style={styles.sessionNote}>{note.note}</Text>
              </View>
            ))}
          </View>
        )}

        {/* Action Items */}
        <Text style={styles.sectionTitle}>Action Items</Text>
        {loading ? (
          <CircleFade color="#A084E8" style={{ marginVertical: 20 ,alignSelf:"center"}} />
        ) : (
          <View style={styles.actionCard}>
            {actionItems.map((item, idx) => (
              <View key={idx} style={styles.actionItemRow}>
                <Ionicons name="checkmark-circle" size={18} color="#A084E8" style={{ marginRight: 10 }} />
                <Text style={styles.actionItemText}>{item}</Text>
              </View>
            ))}
          </View>
        )}
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#101442',
  },
  scrollContent: {
    padding: 22,
    paddingBottom: 40,
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 18,
    marginTop: 8,
  },
  backBtn: {
    marginRight: 10,
    padding: 4,
  },
  headerTitle: {
    color: '#fff',
    fontSize: 18,
    fontFamily: 'Comfortaa-Bold',
    flex: 1,
    textAlign: 'left',
  },
  sectionTitle: {
    color: '#B0A9C7',
    fontSize: 15,
    fontFamily: 'Comfortaa-Bold',
    marginBottom: 10,
    marginTop: 8,
  },
  focusAreaCard: {
    backgroundColor: '#393053',
    borderRadius: 14,
    padding: 14,
    marginBottom: 12,
    position: 'relative',
    overflow: 'visible',
  },
  focusAreaRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  focusAreaLabel: {
    color: '#fff',
    fontSize: 14,
    fontFamily: 'Comfortaa-Bold',
  },
  focusAreaPercent: {
    color: '#A084E8',
    fontSize: 13,
    fontFamily: 'Comfortaa-Bold',
  },
  progressBar: {
    height: 7,
    borderRadius: 6,
    position: 'absolute',
    left: 14,
    right: 14,
    bottom: 14,
    zIndex: 2,
  },
  progressBarBg: {
    height: 7,
    borderRadius: 6,
    backgroundColor: '#2D264B',
    marginTop: 8,
    zIndex: 1,
  },
  sessionCard: {
    backgroundColor: '#393053',
    borderRadius: 14,
    padding: 14,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOpacity: 0.10,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 2 },
  },
  sessionRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 2,
  },
  sessionDate: {
    color: '#fff',
    fontSize: 13,
    fontFamily: 'Comfortaa-Bold',
  },
  starsRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  sessionNum: {
    color: '#A084E8',
    fontSize: 13,
    fontFamily: 'Comfortaa-Bold',
    marginBottom: 2,
  },
  sessionTopic: {
    color: '#B0A9C7',
    fontSize: 13,
    fontFamily: 'Comfortaa-Medium',
    marginBottom: 2,
  },
  sessionNote: {
    color: '#fff',
    fontSize: 13,
    fontFamily: 'Comfortaa-Regular',
    marginTop: 2,
  },
  actionCard: {
    backgroundColor: '#393053',
    borderRadius: 14,
    padding: 14,
    marginBottom: 18,
  },
  actionItemRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
  },
  actionItemText: {
    color: '#fff',
    fontSize: 13,
    fontFamily: 'Comfortaa-Regular',
    flex: 1,
    flexWrap: 'wrap',
  },
});

export default PersonalCoachingAndTherapy;
