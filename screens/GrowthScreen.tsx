import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  TouchableOpacity,
  Image,
  Platform,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import DimensionCard from '../components/DimensionCard';
import RitualItem from '../components/RitualItem';
import CustomButton from '../components/CustomButton';

const GrowthScreen = () => {
  const [activeTab, setActiveTab] = useState('Overview');
  const tabs = ['Overview', 'Goals', 'Rituals', 'Insights'];

  return (
    <LinearGradient
      colors={['#1D0E2F', '#252154', '#2F104C']}
      style={styles.container}
    >
      <SafeAreaView style={styles.safeArea}>
        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity>
            <Ionicons name="arrow-back" size={24} color="#fff" />
          </TouchableOpacity>
          <TextInput
            style={styles.searchInput}
            placeholder="What are you looking for?..."
            placeholderTextColor="rgba(255, 255, 255, 0.5)"
          />
          <TouchableOpacity>
            <Ionicons name="mic" size={24} color="#fff" />
          </TouchableOpacity>
        </View>

        {/* Tabs */}
        <ScrollView 
          horizontal 
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.tabsContainer}
        >
          {tabs.map((tab) => (
            <TouchableOpacity
              key={tab}
              onPress={() => setActiveTab(tab)}
              style={styles.tabButton}
            >
              <Text style={[
                styles.tabText,
                activeTab === tab && styles.activeTab
              ]}>{tab}</Text>
            </TouchableOpacity>
          ))}
        </ScrollView>

        <ScrollView 
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.contentContainer}
        >
          {/* Growth Garden */}
          <View style={styles.gardenCard}>
            <Text style={styles.cardTitle}>Your Growth Garden</Text>
            <Text style={styles.cardSubtitle}>Level 7: Your life tree is nourishing with new growth</Text>
            <View style={styles.gardenVisual}>
              <Image source={require('../assets/splash-icon.png')} style={styles.moonImage} />
              <View style={styles.plantContainer}>
                {/* Add your plant visualization here */}
              </View>
            </View>
            <View style={styles.buttonRow}>
              <TouchableOpacity style={styles.gardenButton}>
                <Text style={styles.gardenButtonText}>Weekly Check-in</Text>
              </TouchableOpacity>
              <TouchableOpacity style={[styles.gardenButton, styles.secondaryButton]}>
                <Text style={styles.gardenButtonText}>View History</Text>
              </TouchableOpacity>
            </View>
          </View>

          {/* Well-being Dimensions */}
          <View style={styles.sectionHeader}>
            <Ionicons name="stats-chart-outline" size={24} color="#fff" />
            <Text style={styles.sectionTitle}>Well-being Dimensions</Text>
          </View>
          <View style={styles.dimensionsGrid}>
            <DimensionCard
              title="Mental & Emotional"
              score="8/10"
              description="Balanced and mindful"
              icon="heart-outline"
              onPress={() => {}}
            />
            <DimensionCard
              title="Physical Fitness"
              score="6/10"
              description="Room for improvement"
              icon="fitness-outline"
              onPress={() => {}}
            />
            <DimensionCard
              title="Intellectual Growth"
              score="7/10"
              description="Steady progress"
              icon="book-outline"
              onPress={() => {}}
            />
            <DimensionCard
              title="Work-Life Balance"
              score="5/10"
              description="Needs attention"
              icon="time-outline"
              onPress={() => {}}
            />
          </View>

          {/* Daily & Weekly Rituals */}
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Daily & Weekly Rituals</Text>
          </View>
          <View style={styles.ritualsList}>
            <View style={styles.ritualItem}>
              <View style={styles.ritualContent}>
                <RitualItem
                  title="Morning Meditation"
                  subtitle="5-day streak"
                  icon="sunny-outline"
                  iconType="heart"
                />
              </View>
              <View style={styles.ritualIcon}>
                <Ionicons name="checkbox-outline" size={20} color="rgba(255, 255, 255, 0.6)" />
              </View>
            </View>
            <View style={styles.ritualItem}>
              <View style={styles.ritualContent}>
                <RitualItem
                  title="Evening Reflection"
                  subtitle="Due today"
                  icon="moon-outline"
                  iconType="time"
                />
              </View>
              <View style={styles.ritualIcon}>
                <Ionicons name="alarm-outline" size={20} color="rgba(255, 255, 255, 0.6)" />
              </View>
            </View>
            <View style={styles.ritualItem}>
              <View style={styles.ritualContent}>
                <RitualItem
                  title="Weekly Learning Session"
                  subtitle="2 days remaining"
                  icon="book-outline"
                  iconType="calendar"
                />
              </View>
              <View style={styles.ritualIcon}>
                <Ionicons name="calendar-outline" size={20} color="rgba(255, 255, 255, 0.6)" />
              </View>
            </View>
          </View>

          {/* Intentions & Priorities */}
          <View style={styles.sectionHeader}>
            <Ionicons name="flag-outline" size={24} color="#fff" style={styles.headerIcon} />
            <Text style={styles.sectionTitle}>Intentions & Priorities</Text>
          </View>
          <View style={styles.intentionsList}>
            <View style={styles.intentionItem}>
              <View style={styles.intentionHeader}>
                <Ionicons name="moon-outline" size={20} color="#fff" />
                <Text style={styles.intentionTitle}>Improve Sleep Quality</Text>
                <TouchableOpacity>
                  <Ionicons name="create-outline" size={20} color="#fff" />
                </TouchableOpacity>
              </View>
              <Text style={styles.intentionSubtitle}>Weekly goal - 3/7 days completed</Text>
            </View>
            <View style={styles.intentionItem}>
              <View style={styles.intentionHeader}>
                <Ionicons name="book-outline" size={20} color="#fff" />
                <Text style={styles.intentionTitle}>Weekly Learning</Text>
                <TouchableOpacity>
                  <Ionicons name="create-outline" size={20} color="#fff" />
                </TouchableOpacity>
              </View>
              <Text style={styles.intentionSubtitle}>Monthly goal - 40% complete</Text>
            </View>
          </View>

          {/* Weekly Insight */}
          <View style={styles.insightCard}>
            <View style={styles.cardHeader}>
              <View style={styles.titleWithIcons}>
                <Ionicons name="bulb-outline" size={24} color="#fff" style={styles.headerIcon} />
                <Text style={styles.sectionTitle}>Weekly Insight</Text>
              </View>
            </View>
            <Text style={styles.insightText}>
              Your mood improves significantly after morning meditation sessions, consider making this consistent daily practice
            </Text>
            <View style={styles.insightButtons}>
              <TouchableOpacity style={styles.insightButton}>
                <Text style={styles.insightButtonText}>Apply Insight</Text>
              </TouchableOpacity>
              <TouchableOpacity style={[styles.insightButton, styles.secondaryInsightButton]}>
                <Text style={styles.insightButtonText}>Dismiss</Text>
              </TouchableOpacity>
            </View>
          </View>

          {/* Monthly Progress */}
          <View style={styles.progressCard}>
            <View style={styles.cardHeader}>
              <View style={styles.titleWithIcons}>
                <Ionicons name="stats-chart" size={24} color="#fff" style={styles.headerIcon} />
                <Text style={styles.progressTitle}>Monthly Progress</Text>
              </View>
            </View>
            <Text style={styles.progressText}>
              Your overall well-being score improved by 12% this month
            </Text>
            <View style={styles.buttonRow}>
              <TouchableOpacity style={styles.progressButton}>
                <Text style={styles.progressButtonText}>View Details</Text>
              </TouchableOpacity>
              <TouchableOpacity style={[styles.progressButton, styles.secondaryProgressButton]}>
                <Text style={styles.progressButtonText}>Share Progress</Text>
              </TouchableOpacity>
            </View>
          </View>

          {/* Daily Rituals */}
          <View style={styles.dailyRitualsCard}>
            <View style={styles.cardHeader}>
              <View style={styles.titleWithIcons}>
                <Ionicons name="sunny-outline" size={24} color="#fff" style={styles.headerIcon} />
                <Text style={styles.sectionTitle}>Daily Rituals</Text>
              </View>
            </View>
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
          </View>

          {/* Customize Dashboard Button */}
          <TouchableOpacity style={styles.customizeButton}>
            <Ionicons name="create-outline" size={20} color="#fff" style={styles.customizeIcon} />
            <Text style={styles.customizeButtonText}>Customize Dashboard</Text>
          </TouchableOpacity>
        </ScrollView>
      </SafeAreaView>
    </LinearGradient>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  safeArea: {
    flex: 1,
    paddingTop: Platform.OS === 'android' ? 25 : 0,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    gap: 12,
  },
  searchInput: {
    flex: 1,
    height: 40,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderRadius: 20,
    paddingHorizontal: 16,
    color: '#fff',
    fontFamily: 'secondary_font',
  },
  tabsContainer: {
    paddingHorizontal: 16,
    paddingBottom: 8,
  },
  tabButton: {
    marginRight: 24,
  },
  tabText: {
    color: 'rgba(255, 255, 255, 0.5)',
    fontSize: 14,
    fontFamily: 'secondary_font',
    paddingBottom: 4,
  },
  activeTab: {
    color: '#fff',
    borderBottomWidth: 2,
    borderBottomColor: '#fff',
  },
  content: {
    flex: 1,
  },
  contentContainer: {
    paddingHorizontal: 16,
    paddingBottom: 100,
    paddingTop: 8,
  },
  gardenCard: {
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderRadius: 16,
    padding: 16,
    marginBottom: 24,
  },
  cardTitle: {
    color: '#fff',
    fontSize: 20,
    fontFamily: 'title_font',
    marginBottom: 4,
    fontWeight: 'bold',
  },
  cardSubtitle: {
    color: 'rgba(255, 255, 255, 0.7)',
    fontSize: 14,
    fontFamily: 'secondary_font',
    marginBottom: 16,
  },
  gardenVisual: {
    height: 150,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 16,
  },
  moonImage: {
    width: 60,
    height: 60,
    marginBottom: 16,
  },
  buttonRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 12,
  },
  gardenButton: {
    flex: 1,
    backgroundColor: 'rgba(255, 255, 255, 0.15)',
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
    height: 44,
    minHeight: 44,
  },
  secondaryButton: {
    backgroundColor: 'transparent',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.2)',
  },
  gardenButtonText: {
    color: '#fff',
    fontSize: 14,
    fontFamily: 'title_font',
    textAlign: 'center',
    lineHeight: 16,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
    gap: 8,
  },
  sectionTitle: {
    color: '#fff',
    fontSize: 18,
    fontFamily: 'title_font',
    fontWeight: 'bold',
  },
  titleWithIcons: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  headerIcon: {
    marginRight: 4,
  },
  secondaryIcon: {
    marginRight: 8,
  },
  dimensionsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    marginBottom: 24,
  },
  ritualsList: {
    marginBottom: 24,
  },
  intentionsList: {
    marginBottom: 24,
  },
  intentionItem: {
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderRadius: 12,
    padding: 12,
    marginBottom: 12,
  },
  intentionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 4,
  },
  intentionTitle: {
    color: '#fff',
    fontSize: 16,
    fontFamily: 'title_font',
    flex: 1,
    marginLeft: 8,
    fontWeight: 'bold',
  },
  intentionSubtitle: {
    color: 'rgba(255, 255, 255, 0.7)',
    fontSize: 12,
    fontFamily: 'secondary_font',
  },
  insightCard: {
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderRadius: 12,
    padding: 16,
    marginBottom: 24,
  },
  insightText: {
    color: 'rgba(255, 255, 255, 0.9)',
    fontSize: 14,
    fontFamily: 'secondary_font',
    marginBottom: 16,
    lineHeight: 20,
  },
  insightButtons: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 12,
  },
  insightButton: {
    flex: 1,
    backgroundColor: 'rgba(255, 255, 255, 0.15)',
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
    height: 40,
    minHeight: 40,
  },
  secondaryInsightButton: {
    backgroundColor: 'transparent',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.2)',
  },
  insightButtonText: {
    color: '#fff',
    fontSize: 14,
    fontFamily: 'title_font',
    textAlign: 'center',
    lineHeight: 20,
  },
  progressCard: {
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderRadius: 12,
    padding: 16,
    marginBottom: 24,
  },
  progressTitle: {
    color: '#fff',
    fontSize: 18,
    fontFamily: 'title_font',
    marginBottom: 8,
    fontWeight: 'bold',
  },
  progressText: {
    color: 'rgba(255, 255, 255, 0.9)',
    fontSize: 14,
    fontFamily: 'secondary_font',
    marginBottom: 16,
  },
  progressButton: {
    flex: 1,
    backgroundColor: 'rgba(255, 255, 255, 0.15)',
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
    height: 40,
    minHeight: 40,
    minWidth: 120,
  },
  secondaryProgressButton: {
    backgroundColor: 'transparent',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.2)',
  },
  progressButtonText: {
    color: '#fff',
    fontSize: 14,
    fontFamily: 'title_font',
    textAlign: 'center',
    lineHeight: 20,
  },
  buttonRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 12,
  },
  dailyRitualsCard: {
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderRadius: 16,
    padding: 16,
    marginBottom: 24,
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
  cardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 16,
  },
  ritualsCard: {
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderRadius: 16,
    padding: 16,
    marginBottom: 24,
  },
  customizeButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.15)',
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 8,
    marginTop: 8,
    marginBottom: 32,
  },
  customizeIcon: {
    marginRight: 8,
  },
  customizeButtonText: {
    color: '#fff',
    fontSize: 14,
    fontFamily: 'title_font',
    fontWeight: 'bold',
  },
  ritualItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  ritualContent: {
    flex: 1,
  },
  ritualIcon: {
    paddingRight: 8,
  },
});

export default GrowthScreen; 