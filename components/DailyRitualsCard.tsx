import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

interface DailyRitualsCardProps {
  showHeader?: boolean;
  containerStyle?: any;
  maxHeight?: number;
}

const DailyRitualsCard: React.FC<DailyRitualsCardProps> = ({ 
  showHeader = true,
  containerStyle,
  maxHeight
}) => {
  return (
    <View style={[styles.dailyRitualsCard, containerStyle]}>
      {showHeader && (
        <View style={styles.cardHeader}>
          <View style={styles.titleWithIcons}>
            <Ionicons name="sunny-outline" size={24} color="#fff" style={styles.headerIcon} />
            <Text style={styles.sectionTitle}>Daily Rituals</Text>
          </View>
        </View>
      )}
      <ScrollView 
        style={[styles.scrollView, maxHeight ? { maxHeight } : null]}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.dailyRituals}>
          <View style={styles.ritualGridIcon}>
            <Ionicons name="cafe-outline" size={24} color="#fff" />
            <Text style={styles.ritualLabel}>Morning Coffee</Text>
          </View>
          <View style={styles.ritualGridIcon}>
            <Ionicons name="walk-outline" size={24} color="#fff" />
            <Text style={styles.ritualLabel}>Walk</Text>
          </View>
          <View style={styles.ritualGridIcon}>
            <Ionicons name="restaurant-outline" size={24} color="#fff" />
            <Text style={styles.ritualLabel}>Dinner</Text>
          </View>
          <View style={styles.ritualGridIcon}>
            <Ionicons name="car-outline" size={24} color="#fff" />
            <Text style={styles.ritualLabel}>Long Drive</Text>
          </View>
          <View style={styles.ritualGridIcon}>
            <Ionicons name="cart-outline" size={24} color="#fff" />
            <Text style={styles.ritualLabel}>Shopping</Text>
          </View>
          <View style={styles.ritualGridIcon}>
            <Ionicons name="heart-outline" size={24} color="#fff" />
            <Text style={styles.ritualLabel}>Quality time</Text>
          </View>
          <View style={styles.ritualGridIcon}>
            <Ionicons name="chatbubbles-outline" size={24} color="#fff" />
            <Text style={styles.ritualLabel}>Daily conversation</Text>
          </View>
          <View style={styles.ritualGridIcon}>
            <Ionicons name="people-outline" size={24} color="#fff" />
            <Text style={styles.ritualLabel}>Friendship</Text>
          </View>
        </View>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  dailyRitualsCard: {
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderRadius: 16,
    padding: 16,
    marginBottom: 24,
  },
  cardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 16,
  },
  titleWithIcons: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  headerIcon: {
    marginRight: 4,
  },
  sectionTitle: {
    color: '#fff',
    fontSize: 18,
    fontFamily: 'title_font',
    fontWeight: 'bold',
  },
  scrollView: {
    width: '100%',
  },
  dailyRituals: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'flex-start',
    rowGap: 20,
    columnGap: 8,
    paddingHorizontal: 2,
  },
  ritualGridIcon: {
    alignItems: 'center',
    width: '22%',
    marginRight: 0,
  },
  ritualLabel: {
    color: 'rgba(255, 255, 255, 0.9)',
    fontSize: 11,
    fontFamily: 'secondary_font',
    marginTop: 4,
    textAlign: 'center',
  },
});

export default DailyRitualsCard; 