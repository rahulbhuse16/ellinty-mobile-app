import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, ActivityIndicator } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
// Make sure to install 'react-native-calendars' in your project: npm install react-native-calendars
import { Calendar } from 'react-native-calendars';

// Mock API functions
const fetchStreakData = async () => {
  return new Promise(resolve => setTimeout(() => resolve({
    currentStreak: 7,
    completion: 92,
    dailyRituals: [
      {
        id: 1,
        title: 'Morning hydration',
        days: [true, true, true, true, false, false, false],
        streak: 6,
      },
      {
        id: 2,
        title: 'Evening Reading',
        days: [false, true, true, false, true, true, true],
        streak: 7,
      },
    ],
    weeklyIntentions: [
      {
        id: 1,
        title: 'Exercise 3x Weekly',
        weeks: [2, 3, 4, 1],
        total: 4,
      },
    ],
    calendar: {
      month: '2022-01',
      streakDates: ['2022-01-02', '2022-01-04', '2022-01-06', '2022-01-08', '2022-01-10', '2022-01-12'],
      streakCount: 12,
    },
  }), 900));
};

const weekDays = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

const MyStreaks = () => {
  const [loading, setLoading] = useState(true);
  const [data, setData] = useState<any>(null);
  const [showCalendar, setShowCalendar] = useState(false);
  const [selectedDate, setSelectedDate] = useState<string | null>(null);

  useEffect(() => {
    fetchStreakData().then((d: any) => {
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

  // Prepare markedDates for Calendar
  const markedDates = data.calendar.streakDates.reduce((acc: any, date: string) => {
    acc[date] = { marked: true, dotColor: '#A084E8' };
    return acc;
  }, {});
  if (selectedDate) {
    markedDates[selectedDate] = { ...(markedDates[selectedDate] || {}), selected: true, selectedColor: '#A084E8' };
  }

  // Calendar View
  if (showCalendar) {
    return (
      <View style={styles.container}>
        <ScrollView showsVerticalScrollIndicator={false}>
          <Text style={styles.headerTitle}>My Streak</Text>
          <View style={styles.calendarCard}>
            <View style={styles.calendarStreakBox}>
              <Text style={styles.calendarStreakNum}>{data.calendar.streakCount}</Text>
              <Text style={styles.calendarStreakLabel}>Streak Days Added</Text>
              <Text style={styles.calendarStreakSub}>New Streak Updated</Text>
            </View>
            <Calendar
              current={data.calendar.month + '-01'}
              markedDates={markedDates}
              onDayPress={(day: { dateString: string }) => setSelectedDate(day.dateString)}
              theme={{
                backgroundColor: '#393053',
                calendarBackground: '#393053',
                textSectionTitleColor: '#A084E8',
                selectedDayBackgroundColor: '#A084E8',
                selectedDayTextColor: '#fff',
                todayTextColor: '#A084E8',
                dayTextColor: '#fff',
                textDisabledColor: '#393053',
                dotColor: '#A084E8',
                arrowColor: '#A084E8',
                monthTextColor: '#fff',
                indicatorColor: '#A084E8',
                textDayFontFamily: 'Comfortaa-Regular',
                textMonthFontFamily: 'Comfortaa-Bold',
                textDayHeaderFontFamily: 'Comfortaa-Bold',
              }}
              style={{ borderRadius: 18, marginBottom: 8 }}
            />
          </View>
          <TouchableOpacity style={styles.addNowBtn}>
            <Text style={styles.addNowBtnText}>Add Now</Text>
          </TouchableOpacity>
        </ScrollView>
      </View>
    );
  }

  // Main View
  return (
    <View style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        <Text style={styles.headerTitle}>My Streak</Text>
        {/* Streak Summary */}
        <View style={styles.summaryRow}>
          <View style={styles.summaryCard}>
            <Text style={styles.summaryNum}>{data.currentStreak} DAYS</Text>
            <Text style={styles.summaryLabel}>Current Streak</Text>
          </View>
          <View style={styles.summaryCard}>
            <Text style={styles.summaryNum}>{data.completion} %</Text>
            <Text style={styles.summaryLabel}>Completed Tasks</Text>
          </View>
        </View>
        {/* Daily Rituals */}
        <Text style={styles.sectionTitle}>Daily Rituals</Text>
        {data.dailyRituals.map((ritual: any) => (
          <View key={ritual.id} style={styles.ritualCard}>
            <View style={styles.ritualRow}>
              <Text style={styles.ritualTitle}>{ritual.title}</Text>
              <TouchableOpacity style={styles.ritualStreakBtn}>
                <Text style={styles.ritualStreakBtnText}>{ritual.streak} Day Streak</Text>
              </TouchableOpacity>
            </View>
            <View style={styles.ritualDaysRow}>
              {weekDays.map((d, i) => (
                <View key={d} style={styles.ritualDayCol}>
                  <Text style={styles.ritualDayLabel}>{d[0]}</Text>
                  <View style={[styles.ritualCheck, ritual.days[i] && styles.ritualCheckActive]}>
                    {ritual.days[i] && <Ionicons name="checkmark" size={12} color="#fff" />}
                  </View>
                </View>
              ))}
            </View>
          </View>
        ))}
        {/* Weekly Intentions */}
        <Text style={styles.sectionTitle}>Weekly Intentions</Text>
        {data.weeklyIntentions.map((intent: any) => (
          <View key={intent.id} style={styles.weeklyCard}>
            <View style={styles.weeklyRow}>
              <Ionicons name="barbell" size={18} color="#A084E8" style={{ marginRight: 8 }} />
              <Text style={styles.weeklyTitle}>{intent.title}</Text>
            </View>
            <View style={styles.weeklyWeeksRow}>
              {intent.weeks.map((w: number, i: number) => (
                <View key={i} style={styles.weeklyWeekBox}>
                  <Text style={styles.weeklyWeekLabel}>Week {i + 1}</Text>
                  <Text style={styles.weeklyWeekNum}>{w}/{intent.total}</Text>
                </View>
              ))}
            </View>
          </View>
        ))}
      </ScrollView>
      {/* Floating Action Button */}
      <TouchableOpacity style={styles.fab} onPress={() => setShowCalendar(true)}>
        <Ionicons name="add" size={28} color="#fff" />
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#18122B',
  },
  headerTitle: {
    color: '#fff',
    fontSize: 22,
    fontFamily: 'Comfortaa-Bold',
    marginTop: 18,
    marginBottom: 12,
    marginLeft: 18,
  },
  summaryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginHorizontal: 18,
    marginBottom: 18,
  },
  summaryCard: {
    backgroundColor: '#393053',
    borderRadius: 16,
    flex: 1,
    marginRight: 10,
    padding: 18,
    alignItems: 'center',
  },
  summaryNum: {
    color: '#fff',
    fontSize: 18,
    fontFamily: 'Comfortaa-Bold',
    marginBottom: 2,
  },
  summaryLabel: {
    color: '#B0A9C7',
    fontSize: 13,
    fontFamily: 'Comfortaa-Regular',
  },
  sectionTitle: {
    color: '#A084E8',
    fontSize: 15,
    fontFamily: 'Comfortaa-Bold',
    marginLeft: 18,
    marginBottom: 8,
    marginTop: 8,
  },
  ritualCard: {
    backgroundColor: '#393053',
    borderRadius: 14,
    marginHorizontal: 18,
    marginBottom: 12,
    padding: 14,
  },
  ritualRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  ritualTitle: {
    color: '#fff',
    fontSize: 15,
    fontFamily: 'Comfortaa-Bold',
  },
  ritualStreakBtn: {
    backgroundColor: '#2D264B',
    borderRadius: 8,
    paddingHorizontal: 10,
    paddingVertical: 4,
  },
  ritualStreakBtnText: {
    color: '#A084E8',
    fontSize: 12,
    fontFamily: 'Comfortaa-Bold',
  },
  ritualDaysRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 2,
  },
  ritualDayCol: {
    alignItems: 'center',
    flex: 1,
  },
  ritualDayLabel: {
    color: '#B0A9C7',
    fontSize: 11,
    fontFamily: 'Comfortaa-Regular',
    marginBottom: 2,
  },
  ritualCheck: {
    width: 22,
    height: 22,
    borderRadius: 11,
    backgroundColor: '#2D264B',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 2,
  },
  ritualCheckActive: {
    backgroundColor: '#A084E8',
  },
  weeklyCard: {
    backgroundColor: '#393053',
    borderRadius: 14,
    marginHorizontal: 18,
    marginBottom: 12,
    padding: 14,
  },
  weeklyRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  weeklyTitle: {
    color: '#fff',
    fontSize: 15,
    fontFamily: 'Comfortaa-Bold',
  },
  weeklyWeeksRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  weeklyWeekBox: {
    backgroundColor: '#2D264B',
    borderRadius: 8,
    paddingHorizontal: 10,
    paddingVertical: 6,
    alignItems: 'center',
    marginRight: 8,
  },
  weeklyWeekLabel: {
    color: '#B0A9C7',
    fontSize: 12,
    fontFamily: 'Comfortaa-Regular',
  },
  weeklyWeekNum: {
    color: '#A084E8',
    fontSize: 13,
    fontFamily: 'Comfortaa-Bold',
  },
  fab: {
    position: 'absolute',
    right: 24,
    bottom: 32,
    backgroundColor: '#A084E8',
    width: 54,
    height: 54,
    borderRadius: 27,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOpacity: 0.18,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 2 },
  },
  calendarCard: {
    backgroundColor: '#393053',
    borderRadius: 18,
    marginHorizontal: 18,
    marginTop: 18,
    marginBottom: 18,
    padding: 18,
    alignItems: 'center',
  },
  calendarStreakBox: {
    alignItems: 'center',
    marginBottom: 18,
  },
  calendarStreakNum: {
    color: '#fff',
    fontSize: 28,
    fontFamily: 'Comfortaa-Bold',
  },
  calendarStreakLabel: {
    color: '#A084E8',
    fontSize: 15,
    fontFamily: 'Comfortaa-Bold',
    marginTop: 2,
  },
  calendarStreakSub: {
    color: '#B0A9C7',
    fontSize: 13,
    fontFamily: 'Comfortaa-Regular',
    marginTop: 2,
  },
  addNowBtn: {
    backgroundColor: '#A084E8',
    borderRadius: 12,
    marginHorizontal: 32,
    marginTop: 18,
    alignItems: 'center',
    paddingVertical: 16,
  },
  addNowBtnText: {
    color: '#fff',
    fontSize: 16,
    fontFamily: 'Comfortaa-Bold',
  },
});

export default MyStreaks;
