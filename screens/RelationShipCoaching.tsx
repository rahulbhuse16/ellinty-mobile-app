import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  TextInput,
  TouchableOpacity,
  FlatList,
  Alert,
  Platform,
  ActivityIndicator,
} from 'react-native';
import { Ionicons, Feather, MaterialCommunityIcons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import TopHeader from '../components/TopHeader';

const TABS = ['Overview', 'Goals', 'Streak', 'Insights'];

const EXPLORE_CARDS = [
  {
    id: '1',
    icon: <MaterialCommunityIcons name="meditation" size={32} color="#fff" />,
    title: 'Mindfulness Coach',
    subtitle: 'Guided mindfulness and self-awareness.',
  },
  {
    id: '2',
    icon: <MaterialCommunityIcons name="account-tie" size={32} color="#fff" />,
    title: 'Life Coach',
    subtitle: 'Goal setting and motivation.',
  },
  {
    id: '3',
    icon: <MaterialCommunityIcons name="emoticon-sad-outline" size={32} color="#fff" />,
    title: 'Therapist Mode',
    subtitle: 'Emotional processing and reflection.',
  },
  {
    id: '4',
    icon: <MaterialCommunityIcons name="brain" size={32} color="#fff" />,
    title: 'Philosopher Mode',
    subtitle: 'Abstract thoughts and meanings.',
  },
  {
    id: '5',
    icon: <MaterialCommunityIcons name="lightbulb-on-outline" size={32} color="#fff" />,
    title: 'Creative Planner',
    subtitle: 'Idea generation and problem solving.',
  },
  {
    id: '6',
    icon: <MaterialCommunityIcons name="bookmark-multiple-outline" size={32} color="#fff" />,
    title: 'Saves',
    subtitle: 'Your favourite questions, cards for later reflection or conversations.',
  },
];

interface Session {
  title: string;
  time: string;
}

export default function RelationShipCoaching() {
  const [search, setSearch] = useState('');
  const [activeTab, setActiveTab] = useState(TABS[0]);
  const [recentSession, setRecentSession] = useState<Session | null>(null);
  const [loading, setLoading] = useState(true);

  // Simulate API fetch
  useEffect(() => {
    setLoading(true);
    setTimeout(() => {
      setRecentSession({
        title: 'Life Goals Discussion',
        time: '2 hours ago',
      });
      setLoading(false);
    }, 800);
  }, []);

  const handleContinue = () => Alert.alert('Continue', 'Continue your recent session.');
  const handleExplore = (title: string) => Alert.alert('Explore', `Open ${title}`);
  const handleFilter = () => Alert.alert('Filter', 'Show filter modal here.');
  const handleNotifications = () => Alert.alert('Notifications', 'Show notifications.');

  return (
    <SafeAreaView style={styles.safeArea}>
      <TopHeader text='Relationship coaching'/>
      <LinearGradient
        colors={["#15154A", "#15154A", "#15154A"]}
        style={styles.gradientBg}
      >
        {/* Top search bar */}
        <View style={styles.topBar}>
          <View style={styles.searchBarWrap}>
            <Ionicons name="search" size={18} color="#B0B8D1" style={{ marginLeft: 8 }} />
            <TextInput
              style={styles.searchInput}
              placeholder="Search..."
              placeholderTextColor="#B0B8D1"
              value={search}
              onChangeText={setSearch}
            />
          </View>
          <TouchableOpacity style={styles.topBarIconBtn} onPress={handleFilter}>
            <Feather name="filter" size={20} color="#B0B8D1" />
          </TouchableOpacity>
          <TouchableOpacity style={styles.topBarIconBtn} onPress={handleNotifications}>
            <Ionicons name="notifications-outline" size={22} color="#B0B8D1" />
          </TouchableOpacity>
        </View>
        {/* Tabs */}
        <View style={styles.tabsRow}>
          {TABS.map((tab) => (
            <TouchableOpacity
              key={tab}
              style={[styles.tabBtn, activeTab === tab && styles.tabBtnActive]}
              onPress={() => setActiveTab(tab)}
            >
              <Text style={[styles.tabText, activeTab === tab && styles.tabTextActive]}>{tab}</Text>
            </TouchableOpacity>
          ))}
        </View>
        {/* AI Coach Card */}
        <View style={styles.aiCoachCard}>
          <View style={styles.aiCoachHeaderRow}>
            <Text style={styles.aiCoachTitle}>AI Coach</Text>
            <Ionicons name="chevron-down" size={18} color="#B0B8D1" />
          </View>
          <View style={styles.recentSessionRow}>
            <Ionicons name="time-outline" size={18} color="#B0B8D1" style={{ marginRight: 8 }} />
            <View>
              <Text style={styles.recentSessionTitle}>Recent Session</Text>
              <Text style={styles.recentSessionSubtitle}>{recentSession ? `${recentSession.title} · ${recentSession.time}` : 'Loading...'}</Text>
            </View>
          </View>
          <TouchableOpacity style={styles.continueBtn} onPress={handleContinue} disabled={loading}>
            <Text style={styles.continueBtnText}>Continue</Text>
          </TouchableOpacity>
        </View>
        {/* Explore Title */}
        <Text style={styles.exploreTitle}>Explore</Text>
        {/* Explore Grid */}
        <FlatList
          data={EXPLORE_CARDS}
          keyExtractor={(item) => item.id}
          numColumns={2}
          columnWrapperStyle={styles.exploreRow}
          contentContainerStyle={styles.exploreList}
          renderItem={({ item }: { item: typeof EXPLORE_CARDS[0] }) => (
            <TouchableOpacity
              style={styles.exploreCard}
              onPress={() => handleExplore(item.title)}
              activeOpacity={0.85}
            >
              <View style={styles.exploreIconWrap}>{item.icon}</View>
              <Text style={styles.exploreCardTitle}>{item.title}</Text>
              <Text style={styles.exploreCardSubtitle}>{item.subtitle}</Text>
            </TouchableOpacity>
          )}
          showsVerticalScrollIndicator={false}
        />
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
  topBar: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingTop: Platform.OS === 'ios' ? 8 : 8,
    marginBottom: 8,
  },
  searchBarWrap: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255,255,255,0.04)',
    borderRadius: 14,
    marginRight: 8,
    paddingHorizontal: 4,
    paddingVertical: 2,
  },
  searchInput: {
    flex: 1,
    color: '#fff',
    fontSize: 15,
    fontFamily: 'primary_font',
    marginLeft: 8,
    paddingVertical: 4,
  },
  topBarIconBtn: {
    padding: 7,
    borderRadius: 8,
    backgroundColor: 'rgba(255,255,255,0.04)',
    marginLeft: 6,
  },
  tabsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginHorizontal: 8,
    marginBottom: 10,
    marginTop: 2,
  },
  tabBtn: {
    paddingHorizontal: 16,
    paddingVertical: 7,
    borderRadius: 16,
    backgroundColor: 'rgba(255,255,255,0.06)',
    marginRight: 10,
  },
  tabBtnActive: {
    backgroundColor: '#6C3EF5',
  },
  tabText: {
    color: '#B0B8D1',
    fontSize: 15,
    fontWeight: '600',
    fontFamily: 'primary_font',
  },
  tabTextActive: {
    color: '#fff',
  },
  aiCoachCard: {
    backgroundColor: '#2F2251',
    borderRadius: 18,
    marginHorizontal: 12,
    marginBottom: 18,
    padding: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.10,
    shadowRadius: 6,
    elevation: 4,
  },
  aiCoachHeaderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
  },
  aiCoachTitle: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
    flex: 1,
    fontFamily: 'title_font',
  },
  recentSessionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  recentSessionTitle: {
    color: '#fff',
    fontSize: 14,
    fontWeight: '600',
    fontFamily: 'primary_font',
  },
  recentSessionSubtitle: {
    color: '#B0B8D1',
    fontSize: 13,
    fontFamily: 'secondary_font',
    marginTop: 2,
  },
  continueBtn: {
    alignSelf: 'flex-end',
    backgroundColor: '#6C3EF5',
    borderRadius: 12,
    paddingHorizontal: 22,
    paddingVertical: 8,
    marginTop: 2,
  },
  continueBtnText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 15,
    fontFamily: 'primary_font',
  },
  exploreTitle: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
    marginLeft: 18,
    marginBottom: 10,
    fontFamily: 'title_font',
  },
  exploreList: {
    paddingHorizontal: 8,
    paddingBottom: 16,
  },
  exploreRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 14,
  },
  exploreCard: {
    backgroundColor: '#2F2251',
    borderRadius: 18,
    flex: 1,
    minHeight: 120,
    marginHorizontal: 6,
    paddingVertical: 18,
    paddingHorizontal: 10,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.10,
    shadowRadius: 8,
    elevation: 6,
  },
  exploreIconWrap: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: 'rgba(108,62,245,0.13)',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 10,
  },
  exploreCardTitle: {
    color: '#fff',
    fontSize: 15,
    fontFamily: 'primary_font',
    fontWeight: '600',
    textAlign: 'center',
    marginBottom: 2,
  },
  exploreCardSubtitle: {
    color: '#B0B8D1',
    fontSize: 13,
    fontFamily: 'secondary_font',
    textAlign: 'center',
    marginTop: 2,
  },
});
