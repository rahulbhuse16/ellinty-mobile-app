import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, Image, ActivityIndicator } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import TopHeader from '../components/TopHeader';
import { CircleFade } from 'react-native-animated-spinkit';

const TABS = ['All Matches', 'Tab1', 'Tab2', 'Tab3'];

// Mock API function
const fetchMatches = async () => {
  return new Promise(resolve => setTimeout(() => resolve([
    {
      id: 1,
      name: 'James Wilson',
      age: 28,
      location: 'New York,NY',
      avatar: 'https://randomuser.me/api/portraits/men/32.jpg',
      compatibility: 92,
      compatibilityLabel: 'High Compatibility',
      description: 'Product designer at Airhub who loves hiking, cooking, and exploring new places. Looking for someone to explore the city with and have meaningful conversations.',
      tags: ['Design', 'Hiking', 'Music', 'Travel', 'Cooking'],
      aiInsight: 'Her wellness-focused lifestyle aligns with your interest in personal growth. You both value creativity and artistic expression, creating a strong foundation.',
    },
    {
      id: 2,
      name: 'James Wilson',
      age: 28,
      location: 'New York,NY',
      avatar: 'https://randomuser.me/api/portraits/men/32.jpg',
      compatibility: 92,
      compatibilityLabel: 'High Compatibility',
      description: 'Product designer at Airhub who loves hiking, cooking, and exploring new places. Looking for someone to explore the city with and have meaningful conversations.',
      tags: ['Design', 'Hiking', 'Music', 'Travel', 'Cooking'],
      aiInsight: 'Her wellness-focused lifestyle aligns with your interest in personal growth. You both value creativity and artistic expression, creating a strong foundation.',
    },
  ]), 900));
};

const Matches = () => {
  const [selectedTab, setSelectedTab] = useState(0);
  const [matches, setMatches] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    fetchMatches().then((data: any) => {
      setMatches(data);
      setLoading(false);
    });
  }, [selectedTab]);

  return (
    <View style={styles.container}>
      {/* Header */}
      <TopHeader text='Your Matches'/>
      {/* Tabs */}
      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.tabsRow}>
        {TABS.map((tab, idx) => (
          <TouchableOpacity
            key={tab}
            style={[styles.tabBtn, selectedTab === idx && styles.tabBtnSelected]}
            onPress={() => setSelectedTab(idx)}
            activeOpacity={0.85}
          >
            <Text style={[styles.tabBtnText, selectedTab === idx && styles.tabBtnTextSelected]}>{tab}</Text>
          </TouchableOpacity>
        ))}
      </ScrollView>
      {/* Matches List */}
      <ScrollView style={styles.matchesScroll} showsVerticalScrollIndicator={false}>
        {loading ? (
          <CircleFade color="#A084E8" style={{ marginTop: 40,alignSelf:"center" }} />
        ) : (
          matches.map((match, idx) => (
                          <LinearGradient colors={['#8051B3','#37234D','#00000040','#37234D']} style={styles.card}>
              <View style={styles.cardHeaderRow}>
                <Image source={{ uri: match.avatar }} style={styles.avatar} />
                <View style={{ flex: 1 }}>
                  <View style={{ flexDirection: 'row', alignItems: 'center', flexWrap: 'wrap' }}>
                    <Text style={styles.nameText}>{match.name},</Text>
                    <Text style={styles.ageText}>{match.age}</Text>
                  </View>
                  <Text style={styles.locationText}>{match.location}</Text>
                </View>
                <View style={styles.compatibilityBadge}>
                  <Text style={styles.compatibilityBadgeText}>{match.compatibilityLabel}</Text>
                </View>
              </View>
              <Text style={styles.descriptionText}>{match.description}</Text>
              <View style={styles.tagsRow}>
                {match.tags.map((tag: string, i: number) => (
                  <View key={tag + i} style={styles.tagChip}>
                    <Text style={styles.tagChipText}>{tag}</Text>
                  </View>
                ))}
              </View>
              <View style={styles.compatibilityRow}>
                <Text style={styles.compatibilityLabel}>Compatability</Text>
                <Text style={styles.compatibilityPercent}>{match.compatibility}%</Text>
              </View>
              <View style={styles.progressBarBg}>
                <LinearGradient
                  colors={["#A084E8", "#8B5CF6"]}
                  start={{ x: 0, y: 0 }}
                  end={{ x: 1, y: 0 }}
                  style={[styles.progressBar, { width: `${match.compatibility}%` }]}
                />
              </View>
              {/* AI Insights */}
              <View style={styles.aiInsightCard}>
                <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 2 }}>
                  <Ionicons name="bulb-outline" size={18} color="#A084E8" style={{ marginRight: 6 }} />
                  <Text style={styles.aiInsightLabel}>AI Insights</Text>
                </View>
                <Text style={styles.aiInsightText}>{match.aiInsight}</Text>
              </View>
            </LinearGradient>
          ))
        )}
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#101442',
    paddingHorizontal: 0,
  },
  headerTitle: {
    color: '#fff',
    fontSize: 20,
    fontFamily: 'Comfortaa-Bold',
    textAlign: 'center',
    marginBottom: 10,
  },
  tabsRow: {
    marginTop:12,
    flexDirection: 'row',
    marginBottom: 10,
    paddingHorizontal: 8,
    minHeight: 44,
    maxHeight: 44,
    backgroundColor:'#101442',
    borderTopWidth:0.5,
    borderBottomWidth:0.5,
    borderColor:"#006CAFB2"
  },
  tabBtn: {
    paddingHorizontal: 18,
    paddingVertical: 10,
    borderRadius: 10,
    backgroundColor: 'transparent',
    marginRight: 8,
  
  },
  tabBtnSelected: {
    borderColor: '#fff',
    borderBottomWidth:3
  },
  tabBtnText: {
    color: '#B0A9C7',
    fontSize: 15,
    fontFamily: 'Comfortaa-Bold',
  },
  tabBtnTextSelected: {
    color: '#0b041fff',
  },
  matchesScroll: {
    paddingHorizontal: 10,
    marginTop: 2,
    marginBottom: 10,
  },
  card: {
    borderRadius: 16,
    padding: 16,
    marginBottom: 18,
    shadowColor: '#000',
    shadowOpacity: 0.10,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 2 },
    borderWidth:1,
    borderColor:"#006CAF99"
  },
  cardHeaderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  avatar: {
    width: 44,
    height: 44,
    borderRadius: 22,
    marginRight: 12,
    borderWidth: 2,
    borderColor: '#A084E8',
  },
  nameText: {
    color: '#fff',
    fontSize: 15,
    fontFamily: 'Comfortaa-Bold',
    marginRight: 4,
  },
  ageText: {
    color: '#fff',
    fontSize: 15,
    fontFamily: 'Comfortaa-Bold',
  },
  locationText: {
    color: '#B0A9C7',
    fontSize: 13,
    fontFamily: 'Comfortaa-Regular',
    marginBottom: 2,
  },
  compatibilityBadge: {
    backgroundColor: '#8B5CF6',
    borderRadius: 8,
    paddingHorizontal: 8,
    paddingVertical: 4,
    alignSelf: 'flex-start',
  },
  compatibilityBadgeText: {
    color: '#fff',
    fontSize: 11,
    fontFamily: 'Comfortaa-Bold',
  },
  descriptionText: {
    color: '#fff',
    fontSize: 13,
    fontFamily: 'Comfortaa-Regular',
    marginBottom: 6,
  },
  tagsRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginBottom: 6,
  },
  tagChip: {
    backgroundColor: '#2D264B',
    borderRadius: 15,
    paddingHorizontal: 10,
    paddingVertical: 4,
    marginRight: 8,
    marginBottom: 6,
    borderWidth:0.5,
    borderColor:"#7B42FF"
  },
  tagChipText: {
    color: '#fff',
    fontSize: 12,
    fontFamily: 'Comfortaa-Bold',
  },
  compatibilityRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 2,
  },
  compatibilityLabel: {
    color: '#B0A9C7',
    fontSize: 13,
    fontFamily: 'Comfortaa-Bold',
    marginRight: 4,
  },
  compatibilityPercent: {
    color: '#A084E8',
    fontSize: 13,
    fontFamily: 'Comfortaa-Bold',
  },
  progressBarBg: {
    height: 7,
    borderRadius: 6,
    backgroundColor: '#2D264B',
    marginTop: 2,
    marginBottom: 10,
    overflow: 'hidden',
  },
  progressBar: {
    height: 7,
    borderRadius: 6,
    position: 'absolute',
    left: 0,
    top: 0,
    bottom: 0,
  },
  aiInsightCard: {
    backgroundColor: '#4F4582',
    borderRadius: 12,
    padding: 12,
    marginTop: 2,
  },
  aiInsightLabel: {
    color: '#A084E8',
    fontSize: 14,
    fontFamily: 'Comfortaa-Bold',
  },
  aiInsightText: {
    color: '#fff',
    fontSize: 13,
    fontFamily: 'Comfortaa-Regular',
    marginTop: 2,
  },
});

export default Matches;
