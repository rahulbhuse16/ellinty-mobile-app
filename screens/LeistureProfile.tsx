import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, Image, ScrollView, TouchableOpacity, FlatList, ActivityIndicator } from 'react-native';
import { Ionicons, Feather } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';

// Mock API functions
const fetchProfile = async () => {
  return new Promise(resolve => setTimeout(() => resolve({
    name: 'Sophie Adams',
    age: 27,
    location: 'Los Angeles, CA',
    avatar: 'https://randomuser.me/api/portraits/women/47.jpg',
    about: 'Curious, open-minded, and always up for a new adventure. I love spending my weekends at the beach, reading, and exploring new cuisines. Looking for someone to share laughter and leisure moments with.',
    tags: ['Beach', 'Reading', 'Foodie', 'Travel', 'Yoga'],
    beliefs: [
      {
        title: 'Life & Beliefs',
        items: [
          'Optimistic outlook',
          'Value deep connections',
          'Spiritual but not religious',
          'Enjoys meaningful conversations',
        ],
      },
      {
        title: 'Communication',
        items: [
          'Open and honest',
          'Active listener',
          'Appreciates humor',
        ],
      },
      {
        title: 'Relationship Mindset',
        items: [
          'Looking for a genuine connection',
          'Believes in mutual respect',
          'Enjoys shared experiences',
        ],
      },
    ],
    actions: [
      { label: 'Shortlist', icon: 'check', color: '#A084E8' },
      { label: 'Remove', icon: 'x', color: '#A084E8' },
    ],
    voiceIntro: true, // Simulate audio
    gallery: [
      'https://images.unsplash.com/photo-1506744038136-46273834b3fb',
    ],
    galleryDesc: 'Golden hour at the beach, my favorite time to reflect and unwind.',
  }), 900));
};

const LeisureProfile = () => {
  const [profile, setProfile] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [audioPlaying, setAudioPlaying] = useState(false);

  useEffect(() => {
    fetchProfile().then((data: any) => {
      setProfile(data);
      setLoading(false);
    });
  }, []);

  if (loading || !profile) {
    return (
      <View style={[styles.container, { justifyContent: 'center', alignItems: 'center' }]}> 
        <ActivityIndicator color="#A084E8" size="large" />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Profile Header */}
        <View style={styles.headerImgWrap}>
          <Image source={{ uri: profile.avatar }} style={styles.headerImg} />
          <LinearGradient
            colors={["rgba(24,18,43,0.7)", "#18122B"]}
            style={styles.headerGradient}
          />
          <TouchableOpacity style={styles.backBtn}>
            <Ionicons name="chevron-back" size={24} color="#fff" />
          </TouchableOpacity>
          <View style={styles.headerInfoWrap}>
            <Text style={styles.profileName}>{profile.name}, {profile.age}</Text>
            <View style={styles.profileLocRow}>
              <Ionicons name="location-outline" size={15} color="#A084E8" style={{ marginRight: 4 }} />
              <Text style={styles.profileLoc}>{profile.location}</Text>
            </View>
          </View>
        </View>

        {/* About Card */}
        <View style={styles.aboutCard}>
          <Text style={styles.aboutTitle}>About</Text>
          <Text style={styles.aboutText}>{profile.about}</Text>
          <View style={styles.tagsRow}>
            {profile.tags.map((tag: string, i: number) => (
              <View key={tag + i} style={styles.tagChip}>
                <Text style={styles.tagChipText}>{tag}</Text>
              </View>
            ))}
          </View>
        </View>

        {/* Beliefs & Mindset */}
        {profile.beliefs.map((belief: any, idx: number) => (
          <View key={belief.title + idx} style={styles.sectionCard}>
            <Text style={styles.sectionTitle}>{belief.title}</Text>
            {belief.items.map((item: string, i: number) => (
              <Text key={item + i} style={styles.beliefItem}>• {item}</Text>
            ))}
          </View>
        ))}

        {/* Universal Actions */}
        <View style={styles.sectionCard}>
          <Text style={styles.sectionTitle}>Universal Actions</Text>
          <View style={styles.actionsRow}>
            {profile.actions.map((action: any, idx: number) => (
              <TouchableOpacity key={action.label + idx} style={styles.actionBtn}>
                <Feather name={action.icon} size={18} color={action.color} style={{ marginRight: 8 }} />
                <Text style={[styles.actionBtnText, { color: action.color }]}>{action.label}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Voice Intro */}
        <View style={styles.sectionCard}>
          <Text style={styles.sectionTitle}>Voice Intro</Text>
          <TouchableOpacity
            style={styles.voiceBtn}
            onPress={() => setAudioPlaying(!audioPlaying)}
            activeOpacity={0.85}
          >
            <Ionicons name={audioPlaying ? 'pause' : 'play'} size={22} color="#A084E8" style={{ marginRight: 8 }} />
            <Text style={styles.voiceBtnText}>{audioPlaying ? 'Pause' : 'Play'} Voice</Text>
          </TouchableOpacity>
        </View>

        {/* Gallery */}
        <View style={styles.sectionCard}>
          <Text style={styles.sectionTitle}>Gallery</Text>
          <Image source={{ uri: profile.gallery[0] }} style={styles.galleryImg} />
          <Text style={styles.galleryDesc}>{profile.galleryDesc}</Text>
        </View>

        {/* Bottom Action Buttons */}
        <View style={styles.bottomBtnsRow}>
          <TouchableOpacity style={styles.bottomBtn}>
            <Ionicons name="close" size={22} color="#A084E8" style={{ marginRight: 8 }} />
          </TouchableOpacity>
          <TouchableOpacity style={styles.bottomBtn}>
            <Ionicons name="checkmark" size={22} color="#A084E8" style={{ marginRight: 8 }} />
          </TouchableOpacity>
        </View>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#18122B',
  },
  headerImgWrap: {
    width: '100%',
    height: 220,
    position: 'relative',
    marginBottom: 12,
  },
  headerImg: {
    width: '100%',
    height: '100%',
    borderBottomLeftRadius: 32,
    borderBottomRightRadius: 32,
  },
  headerGradient: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    top: 0,
    borderBottomLeftRadius: 32,
    borderBottomRightRadius: 32,
  },
  backBtn: {
    position: 'absolute',
    top: 18,
    left: 16,
    zIndex: 10,
    padding: 4,
  },
  headerInfoWrap: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 18,
    alignItems: 'center',
  },
  profileName: {
    color: '#fff',
    fontSize: 22,
    fontFamily: 'Comfortaa-Bold',
    marginBottom: 2,
  },
  profileLocRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  profileLoc: {
    color: '#B0A9C7',
    fontSize: 13,
    fontFamily: 'Comfortaa-Regular',
  },
  aboutCard: {
    backgroundColor: '#393053',
    borderRadius: 18,
    marginHorizontal: 16,
    marginBottom: 16,
    padding: 18,
    shadowColor: '#000',
    shadowOpacity: 0.10,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 2 },
  },
  aboutTitle: {
    color: '#A084E8',
    fontSize: 16,
    fontFamily: 'Comfortaa-Bold',
    marginBottom: 6,
  },
  aboutText: {
    color: '#fff',
    fontSize: 14,
    fontFamily: 'Comfortaa-Regular',
    marginBottom: 10,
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
  sectionCard: {
    backgroundColor: '#393053',
    borderRadius: 18,
    marginHorizontal: 16,
    marginBottom: 16,
    padding: 18,
  },
  sectionTitle: {
    color: '#A084E8',
    fontSize: 16,
    fontFamily: 'Comfortaa-Bold',
    marginBottom: 8,
  },
  beliefItem: {
    color: '#fff',
    fontSize: 13,
    fontFamily: 'Comfortaa-Regular',
    marginBottom: 2,
  },
  actionsRow: {
    flexDirection: 'row',
    justifyContent: 'flex-start',
    marginTop: 8,
  },
  actionBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#2D264B',
    borderRadius: 10,
    paddingVertical: 10,
    paddingHorizontal: 18,
    marginRight: 12,
  },
  actionBtnText: {
    fontSize: 15,
    fontFamily: 'Comfortaa-Bold',
  },
  voiceBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#2D264B',
    borderRadius: 10,
    paddingVertical: 12,
    paddingHorizontal: 22,
    marginTop: 8,
    alignSelf: 'flex-start',
  },
  voiceBtnText: {
    color: '#A084E8',
    fontSize: 15,
    fontFamily: 'Comfortaa-Bold',
  },
  galleryImg: {
    width: '100%',
    height: 180,
    borderRadius: 14,
    marginTop: 8,
    backgroundColor: '#2D264B',
  },
  galleryDesc: {
    color: '#fff',
    fontSize: 13,
    fontFamily: 'Comfortaa-Regular',
    marginTop: 8,
  },
  bottomBtnsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginHorizontal: 16,
    marginTop: 18,
    marginBottom: 24,
  },
  bottomBtn: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#2D264B',
    borderRadius: 10,
    paddingVertical: 12,
    marginHorizontal: 6,
  },
});

export default LeisureProfile;
