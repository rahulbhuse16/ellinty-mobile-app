import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, Image, ScrollView, TouchableOpacity, ActivityIndicator } from 'react-native';
import { Ionicons, Feather } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import TopHeader from '../components/TopHeader';
import { CircleFade } from 'react-native-animated-spinkit';

// Mock API functions
const fetchDeepProfile = async () => {
  return new Promise(resolve => setTimeout(() => resolve({
    avatar: 'https://randomuser.me/api/portraits/women/44.jpg',
    name: 'Sophie Mitchell',
    age: 27,
    location: 'Berlin, Germany',
    subtitle: 'INFJ • Empath • Creative',
    stats: [
      { icon: 'heart', label: 'Authenticity', value: '92%', color: '#A084E8' },
      { icon: 'star', label: 'Self-Insight', value: '88%', color: '#F7C873' },
      { icon: 'color-palette', label: 'Creativity', value: '95%', color: '#F76C6C' },
      { icon: 'leaf', label: 'Growth', value: '90%', color: '#4ADE80' },
    ],
    tabs: ['Overview', 'Personality', 'Values', 'Skills', 'Beliefs', 'Apt'],
    selectedTab: 0,
    corePersonality: {
      type: 'INFJ',
      description: 'You are a rare INFJ, often known as the Advocate. You are driven by deep values, empathy, and a desire to help others. You thrive in meaningful conversations and creative pursuits.',
      strengths: ['Value-Driven', 'Empathetic', 'Creative', 'Emotional Intelligence'],
      growthAreas: ['Self-Care', 'Setting Boundaries', 'Resilience', 'Reliability and Adaptability'],
    },
    values: ['Empathy', 'Creativity', 'Growth', 'Authenticity', 'Connection'],
    beliefs: ['Kindness', 'Open-mindedness', 'Personal Meaning'],
  }), 900));
};

const DeepProfile = () => {
  const [profile, setProfile] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [selectedTab, setSelectedTab] = useState(0);

  useEffect(() => {
    fetchDeepProfile().then((data: any) => {
      setProfile(data);
      setSelectedTab(data.selectedTab);
      setLoading(false);
    });
  }, []);

  if (loading || !profile) {
    return (
      <View style={[styles.container, { justifyContent: 'center', alignItems: 'center' }]}> 
        <CircleFade color="#A084E8"  />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <TopHeader text='Deep Profile'/>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Header */}
       
        {/* Profile Card */}
        <View style={styles.profileCard}>
          <View style={{ flexDirection: 'row', alignItems: 'center' }}>
            <Image source={{ uri: profile.avatar }} style={styles.avatar} />
            <View style={{ marginLeft: 12 }}>
              <Text style={styles.profileName}>{profile.name}</Text>
              <Text style={styles.profileSubtitle}>{profile.subtitle}</Text>
            </View>
          </View>
          <View style={styles.statsRow}>
            {profile.stats.map((stat: any, idx: number) => (
              <LinearGradient colors={['#000000','#37234D','#241D47']} key={stat.label + idx} style={styles.statCard}>
                <Ionicons name={stat.icon} size={18} color={stat.color} style={{ marginBottom: 2 }} />
                <Text style={styles.statValue}>{stat.value}</Text>
                <Text style={styles.statLabel}>{stat.label}</Text>
              </LinearGradient>
            ))}
          </View>
        </View>
        {/* Tabs */}
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.tabsRow}>
          {profile.tabs.map((tab: string, idx: number) => (
            <TouchableOpacity
              key={tab}
              style={[styles.tabBtn, selectedTab === idx && styles.tabBtnSelected]}
              onPress={() => setSelectedTab(idx)}
            >
              <Text style={[styles.tabBtnText, selectedTab === idx && styles.tabBtnTextSelected]}>{tab}</Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
        {/* Core Personality Card */}
        <View style={styles.sectionCard}>
          <View style={{
            borderWidth:0.5,
            borderColor:"#006CAF99",
            padding:12,
            borderRadius:12
          }}>
          <Text style={styles.sectionTitle}>Core Personality</Text>
          <Text style={styles.personalityType}>{profile.corePersonality.type}</Text>
          <Text style={styles.personalityDesc}>{profile.corePersonality.description}</Text>
          </View>
          <View style={styles.strengthsRow}>
            <View style={styles.strengthsCol}>
              <Text style={styles.strengthsTitle}>Strength</Text>
              {profile.corePersonality.strengths.map((s: string, i: number) => (
                <Text key={s + i} style={styles.strengthsItem}>{s}</Text>
              ))}
            </View>
            <View style={styles.strengthsCol}>
              <Text style={styles.strengthsTitle}>Growth Areas</Text>
              {profile.corePersonality.growthAreas.map((s: string, i: number) => (
                <Text key={s + i} style={styles.strengthsItem}>{s}</Text>
              ))}
            </View>
          </View>
        </View>
        {/* Values & Beliefs Card */}
        <View style={styles.sectionCard}>
          <Text style={styles.sectionTitle}>Values & Beliefs</Text>
          <View style={styles.tagsRow}>
            {profile.values.map((tag: string, i: number) => (
              <View key={tag + i} style={styles.tagChip}>
                <Text style={styles.tagChipText}>{tag}</Text>
              </View>
            ))}
          </View>
          <View style={styles.tagsRow}>
            {profile.beliefs.map((tag: string, i: number) => (
              <View key={tag + i} style={styles.tagChipBelief}>
                <Text style={styles.tagChipBeliefText}>{tag}</Text>
              </View>
            ))}
          </View>
        </View>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#141749',
    gap:7
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingTop: 18,
    paddingBottom: 8,
  },
  headerTitle: {
    color: '#fff',
    fontSize: 18,
    fontFamily: 'Comfortaa-Bold',
  },
  profileCard: {
    backgroundColor: '#291E4B',
    borderRadius: 18,
    marginHorizontal: 16,
    marginBottom: 16,
    padding: 18,
    shadowColor: '#000',
    shadowOpacity: 0.10,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 2 },
    borderWidth:0.5,
    borderColor:"#006CAF99"
  },
  avatar: {
    width: 54,
    height: 54,
    borderRadius: 27,
    borderWidth: 2,
    borderColor: '#A084E8',
  },
  profileName: {
    color: '#fff',
    fontSize: 16,
    fontFamily: 'Comfortaa-Bold',
  },
  profileSubtitle: {
    color: '#B0A9C7',
    fontSize: 13,
    fontFamily: 'Comfortaa-Regular',
  },
  statsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 18,
    gap:6
  },
  statCard: {
    alignItems: 'center',
    flex: 1,
    borderWidth:0.5,
    borderColor:"#006CAF99",
    borderRadius:12,
    padding:7
  },
  statValue: {
    color: '#fff',
    fontSize: 15,
    fontFamily: 'Comfortaa-Bold',
  },
  statLabel: {
    color: '#B0A9C7',
    fontSize: 12,
    fontFamily: 'Comfortaa-Regular',
    marginTop: 2,
    textAlign: 'center',
  },
  tabsRow: {
    flexDirection: 'row',
    marginBottom: 10,
    paddingHorizontal: 8,
    minHeight: 44,
    maxHeight: 44,
  },
  tabBtn: {
    paddingHorizontal: 18,
    paddingVertical: 10,
    borderRadius: 10,
    backgroundColor: 'transparent',
    marginRight: 8,
    borderColor: '#ff',
  },
  tabBtnSelected: {
    borderColor: '#fff',
    borderBottomWidth:1.5
  },
  tabBtnText: {
    color: '#B0A9C7',
    fontSize: 15,
    fontFamily: 'Comfortaa-Bold',
  },
  tabBtnTextSelected: {
    color: '#A084E8',
  },
  sectionCard: {
    backgroundColor: '#393053',
    borderRadius: 18,
    marginHorizontal: 16,
    marginBottom: 16,
    padding: 18,
    shadowColor: '#000',
    shadowOpacity: 0.10,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 2 },
    borderWidth:0.5,
    borderColor:"#006CAF99"
  },
  sectionTitle: {
    color: '#A084E8',
    fontSize: 16,
    fontFamily: 'Comfortaa-Bold',
    marginBottom: 8,
  },
  personalityType: {
    color: '#A084E8',
    fontSize: 15,
    fontFamily: 'Comfortaa-Bold',
    marginBottom: 4,
  },
  personalityDesc: {
    color: '#fff',
    fontSize: 13,
    fontFamily: 'Comfortaa-Regular',
    marginBottom: 10,
  },
  strengthsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 8,
  },
  strengthsCol: {
    flex: 1,
    marginRight: 8,
    borderWidth:0.5,
    borderColor:"#006CAF99",
    borderRadius:12,
    padding:12
  },
  strengthsTitle: {
    color: '#A084E8',
    fontSize: 13,
    fontFamily: 'Comfortaa-Bold',
    marginBottom: 2,
  },
  strengthsItem: {
    color: '#fff',
    fontSize: 13,
    fontFamily: 'Comfortaa-Regular',
    marginBottom: 2,
        textAlign:"center"

  },
  tagsRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginBottom: 10,
  },
  tagChip: {
    backgroundColor: '#2D264B',
    borderRadius: 8,
    paddingHorizontal: 10,
    paddingVertical: 4,
    marginRight: 8,
    marginBottom: 6,
  },
  tagChipText: {
    color: '#A084E8',
    fontSize: 12,
    fontFamily: 'Comfortaa-Bold',
  },
  tagChipBelief: {
    backgroundColor: '#2D264B',
    borderRadius: 8,
    paddingHorizontal: 10,
    paddingVertical: 4,
    marginRight: 8,
    marginBottom: 6,
  },
  tagChipBeliefText: {
    color: '#fff',
    fontSize: 12,
    fontFamily: 'Comfortaa-Bold',
  },
});

export default DeepProfile;
