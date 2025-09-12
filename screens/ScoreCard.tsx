import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  FlatList,
  ActivityIndicator,
  Image,
  SafeAreaView,
  StatusBar,
  Platform,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons, Feather } from '@expo/vector-icons';
import { BlurView } from 'expo-blur';

// Replace the mock API function with a real API call
const fetchScoreboard = async (tab = 'Week') => {
  // Map tab to API period param (e.g., 'Week' -> 'week')
  const period = tab.toLowerCase();
  const API_URL = `https://your-api.com/scoreboard?period=${period}`;
  // Add headers if needed (e.g., Authorization)
  const response = await fetch(API_URL, {
    // headers: { 'Authorization': 'Bearer YOUR_TOKEN' },
  });
  if (!response.ok) throw new Error('Failed to fetch scoreboard');
  return await response.json();
};

interface Stat {
  label: string;
  value: number;
}

interface Player {
  id: number;
  name: string;
  avatar: string;
  winRate: number;
  score: number;
  change: number;
  up: boolean;
}

const TABS = ['Today', 'Week', 'Month', 'All Time'];

const ScoreCard = () => {
  const [activeTab, setActiveTab] = useState<string>('Week');
  const [loading, setLoading] = useState<boolean>(true);
  const [stats, setStats] = useState<Stat[]>([]);
  const [players, setPlayers] = useState<Player[]>([]);
  const [error, setError] = useState<string | null>(null);

  const loadData = async (tab = activeTab) => {
    setLoading(true);
    setError(null);
    try {
      const data = await fetchScoreboard(tab);
      setStats(data.stats);
      setPlayers(data.players);
    } catch (e) {
      setError('Failed to load scoreboard.');
    }
    setLoading(false);
  };

  useEffect(() => {
    loadData();
    // eslint-disable-next-line
  }, [activeTab]);

  const renderStat = (item: Stat, idx: number) => (
    <BlurView intensity={20} tint="dark" style={styles.statCard} key={item.label}>
      <Text style={styles.statValue}>{item.value}</Text>
      <Text style={styles.statLabel}>{item.label}</Text>
    </BlurView>
  );

  const renderPlayer = ({ item, index }: { item: Player; index: number }) => (
    <BlurView intensity={20} tint="dark" style={styles.playerCard}>
      <View style={styles.playerLeft}>
        <View style={styles.rankCircle}>
          <Text style={[styles.rankText, index === 0 && styles.rankGold, index === 1 && styles.rankSilver, index === 2 && styles.rankBronze]}>{index + 1}</Text>
          {index === 0 && (
            <Ionicons name="trophy" size={18} color="#FFD700" style={{ position: 'absolute', top: -10, right: -10 }} />
          )}
        </View>
        <Image source={{ uri: item.avatar }} style={styles.avatar} />
        <View>
          <Text style={styles.playerName}>{item.name}</Text>
          <Text style={styles.playerWinRate}>Win Rate: {item.winRate}%</Text>
        </View>
      </View>
      <View style={styles.playerRight}>
        <Text style={styles.playerScore}>{item.score.toLocaleString()}</Text>
        <View style={styles.changeRow}>
          <Ionicons
            name={item.up ? 'arrow-up' : 'arrow-down'}
            size={14}
            color={item.up ? '#4ADE80' : '#F76C6C'}
            style={{ marginRight: 2 }}
          />
          <Text style={[styles.changeText, { color: item.up ? '#4ADE80' : '#F76C6C' }]}> {item.up ? '+' : '-'}{item.change}%</Text>
        </View>
      </View>
    </BlurView>
  );

  return (
    <LinearGradient colors={["#1D0E2F", "#252154", "#2F104C"]} style={styles.gradientBg}>
      <SafeAreaView style={{ flex: 1 }}>
        <StatusBar barStyle="light-content" />
        <View style={styles.headerRow}>
          <Text style={styles.headerTitle}>Scoreboard</Text>
          <TouchableOpacity onPress={() => loadData()}>
            <Feather name="refresh-cw" size={22} color="#fff" />
          </TouchableOpacity>
        </View>
        <Text style={styles.subHeader}>Current Rankings</Text>
        <View style={styles.statsRow}>
          {stats.map(renderStat)}
        </View>
        <View style={styles.tabsRow}>
          {TABS.map((tab) => (
            <TouchableOpacity
              key={tab}
              style={[styles.tabBtn, activeTab === tab && styles.tabBtnActive]}
              onPress={() => setActiveTab(tab)}
              activeOpacity={0.8}
            >
              <Text style={[styles.tabText, activeTab === tab && styles.tabTextActive]}>{tab}</Text>
            </TouchableOpacity>
          ))}
        </View>
        {loading ? (
          <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
            <ActivityIndicator color="#A084F7" size="large" />
          </View>
        ) : error ? (
          <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
            <Text style={{ color: 'red', fontFamily: 'secondary_font' }}>{error}</Text>
          </View>
        ) : (
          <FlatList
            data={players}
            renderItem={renderPlayer}
            keyExtractor={(item) => item.id.toString()}
            contentContainerStyle={{ paddingBottom: 100 }}
            style={{ flex: 1 }}
            showsVerticalScrollIndicator={false}
          />
        )}
        <View style={styles.bottomBtnWrapper}>
          <BlurView intensity={20} tint="dark" style={styles.bottomBtnBlur}>
            <TouchableOpacity style={styles.bottomBtn} activeOpacity={0.85}>
              <Text style={styles.bottomBtnText}>View all players</Text>
            </TouchableOpacity>
          </BlurView>
        </View>
      </SafeAreaView>
    </LinearGradient>
  );
};

const styles = StyleSheet.create({
  gradientBg: {
    flex: 1,
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 24,
    paddingTop: Platform.OS === 'android' ? 18 : 8,
    marginBottom: 2,
  },
  headerTitle: {
    color: '#fff',
    fontSize: 22,
    fontFamily: 'title_font',
    fontWeight: 'bold',
  },
  subHeader: {
    color: '#BCA4F7',
    fontSize: 15,
    fontFamily: 'secondary_font',
    marginLeft: 24,
    marginBottom: 10,
  },
  statsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginHorizontal: 18,
    marginBottom: 18,
    gap: 10,
  },
  statCard: {
    flex: 1,
    marginHorizontal: 4,
    backgroundColor: 'rgba(255,255,255,0.08)',
    borderRadius: 14,
    alignItems: 'center',
    paddingVertical: 14,
    paddingHorizontal: 0,
    minWidth: 90,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.10)',
  },
  statValue: {
    color: '#fff',
    fontSize: 18,
    fontFamily: 'title_font',
    fontWeight: 'bold',
    marginBottom: 2,
  },
  statLabel: {
    color: '#BCA4F7',
    fontSize: 13,
    fontFamily: 'secondary_font',
  },
  tabsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginHorizontal: 18,
    marginBottom: 10,
    backgroundColor: 'rgba(255,255,255,0.06)',
    borderRadius: 16,
    padding: 4,
    gap: 4,
  },
  tabBtn: {
    flex: 1,
    paddingVertical: 8,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  tabBtnActive: {
    backgroundColor: '#2F3CB4',
  },
  tabText: {
    color: '#BCA4F7',
    fontSize: 15,
    fontFamily: 'title_font',
    fontWeight: 'bold',
  },
  tabTextActive: {
    color: '#fff',
  },
  playerCard: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: 'rgba(255,255,255,0.10)',
    borderRadius: 16,
    marginHorizontal: 18,
    marginBottom: 12,
    paddingVertical: 14,
    paddingHorizontal: 16,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.10)',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.10,
    shadowRadius: 6,
  },
  playerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    flex: 1,
  },
  rankCircle: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: 'rgba(44, 34, 80, 0.7)',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 8,
    position: 'relative',
  },
  rankText: {
    color: '#fff',
    fontSize: 16,
    fontFamily: 'title_font',
    fontWeight: 'bold',
  },
  rankGold: {
    color: '#FFD700',
  },
  rankSilver: {
    color: '#C0C0C0',
  },
  rankBronze: {
    color: '#CD7F32',
  },
  avatar: {
    width: 44,
    height: 44,
    borderRadius: 22,
    marginRight: 10,
    borderWidth: 2,
    borderColor: 'rgba(255,255,255,0.18)',
  },
  playerName: {
    color: '#fff',
    fontSize: 16,
    fontFamily: 'title_font',
    fontWeight: 'bold',
    marginBottom: 2,
  },
  playerWinRate: {
    color: '#BCA4F7',
    fontSize: 13,
    fontFamily: 'secondary_font',
  },
  playerRight: {
    alignItems: 'flex-end',
    minWidth: 70,
  },
  playerScore: {
    color: '#fff',
    fontSize: 18,
    fontFamily: 'title_font',
    fontWeight: 'bold',
    marginBottom: 2,
  },
  changeRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  changeText: {
    fontSize: 13,
    fontFamily: 'secondary_font',
    fontWeight: 'bold',
  },
  bottomBtnWrapper: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 18,
    alignItems: 'center',
    zIndex: 10,
  },
  bottomBtnBlur: {
    width: '92%',
    borderRadius: 16,
    overflow: 'hidden',
    alignSelf: 'center',
    backgroundColor: 'rgba(255,255,255,0.10)',
  },
  bottomBtn: {
    paddingVertical: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  bottomBtnText: {
    color: '#fff',
    fontSize: 17,
    fontFamily: 'title_font',
    fontWeight: 'bold',
  },
});

export default ScoreCard;
