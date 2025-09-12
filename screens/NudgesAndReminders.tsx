import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ActivityIndicator, ScrollView } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

// Replace with your real API endpoint
const API_URL = 'https://your-api.com/nudges-reminders';

const fetchNudgesData = async () => {
  const response = await fetch(API_URL);
  if (!response.ok) throw new Error('Failed to fetch');
  return await response.json();
};

const NudgesAndReminders = () => {
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [nudgeComplete, setNudgeComplete] = useState(false);

  useEffect(() => {
    setLoading(true);
    fetchNudgesData()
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
          <TouchableOpacity>
            <Ionicons name="chevron-back" size={24} color="#fff" />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Nudges and Reminders</Text>
        </View>
        {/* Greeting */}
        <Text style={styles.greetingText}>Good Morning, {data.userName}</Text>
        <Text style={styles.greetingSubText}>Today is a perfect day to nurture your relationships</Text>
        {/* Today's Nudge */}
        <View style={styles.nudgeCard}>
          <View style={styles.nudgeHeaderRow}>
            <Text style={styles.nudgeTitle}>Today's Nudge</Text>
            <Ionicons name="bulb" size={20} color="#A084E8" />
          </View>
          <Text style={styles.nudgeText}>{data.nudge.text}</Text>
          <View style={styles.nudgeBtnRow}>
            <TouchableOpacity style={styles.snoozeBtn}>
              <Text style={styles.snoozeBtnText}>Snooze</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[styles.completeBtn, nudgeComplete && styles.completeBtnDone]}
              onPress={() => setNudgeComplete(true)}
              disabled={nudgeComplete}
            >
              <Text style={styles.completeBtnText}>{nudgeComplete ? 'Completed' : 'Mark Complete'}</Text>
            </TouchableOpacity>
          </View>
        </View>
        {/* Upcoming Reminders */}
        <Text style={styles.sectionTitle}>Upcoming Reminders</Text>
        {data.reminders.map((reminder: any, idx: number) => (
          <View key={idx} style={styles.reminderCard}>
            <View style={styles.reminderIconWrap}>
              <Ionicons name="notifications" size={20} color="#A084E8" />
            </View>
            <View style={{ flex: 1 }}>
              <Text style={styles.reminderTitle}>{reminder.title}</Text>
              <Text style={styles.reminderDesc}>{reminder.desc}</Text>
            </View>
            <Text style={styles.reminderTime}>{reminder.time}</Text>
          </View>
        ))}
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
  greetingText: {
    color: '#fff',
    fontSize: 18,
    fontFamily: 'Comfortaa-Bold',
    marginLeft: 22,
    marginBottom: 2,
  },
  greetingSubText: {
    color: '#B0A9C7',
    fontSize: 14,
    fontFamily: 'Comfortaa-Regular',
    marginLeft: 22,
    marginBottom: 14,
  },
  nudgeCard: {
    backgroundColor: '#393053',
    borderRadius: 18,
    marginHorizontal: 16,
    marginBottom: 16,
    padding: 18,
  },
  nudgeHeaderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  nudgeTitle: {
    color: '#A084E8',
    fontSize: 16,
    fontFamily: 'Comfortaa-Bold',
  },
  nudgeText: {
    color: '#fff',
    fontSize: 14,
    fontFamily: 'Comfortaa-Regular',
    marginBottom: 12,
  },
  nudgeBtnRow: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    gap: 10,
  },
  snoozeBtn: {
    backgroundColor: '#2D264B',
    borderRadius: 8,
    paddingHorizontal: 18,
    paddingVertical: 10,
    marginRight: 8,
  },
  snoozeBtnText: {
    color: '#A084E8',
    fontSize: 15,
    fontFamily: 'Comfortaa-Bold',
  },
  completeBtn: {
    backgroundColor: '#A084E8',
    borderRadius: 8,
    paddingHorizontal: 18,
    paddingVertical: 10,
  },
  completeBtnDone: {
    backgroundColor: '#4ADE80',
  },
  completeBtnText: {
    color: '#fff',
    fontSize: 15,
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
  reminderCard: {
    backgroundColor: '#393053',
    borderRadius: 14,
    marginHorizontal: 16,
    marginBottom: 12,
    padding: 14,
    flexDirection: 'row',
    alignItems: 'center',
  },
  reminderIconWrap: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: '#2D264B',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  reminderTitle: {
    color: '#fff',
    fontSize: 15,
    fontFamily: 'Comfortaa-Bold',
    marginBottom: 2,
  },
  reminderDesc: {
    color: '#B0A9C7',
    fontSize: 13,
    fontFamily: 'Comfortaa-Regular',
    marginBottom: 2,
  },
  reminderTime: {
    color: '#A084E8',
    fontSize: 13,
    fontFamily: 'Comfortaa-Bold',
    marginLeft: 10,
  },
});

export default NudgesAndReminders;


