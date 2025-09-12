import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, Image, ScrollView, TouchableOpacity, FlatList, ActivityIndicator } from 'react-native';
import { Ionicons, Feather } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';

// Mock API functions
const fetchProfile = async () => {
  return new Promise(resolve => setTimeout(() => resolve({
    name: 'Lucas Miller',
    age: 29,
    location: 'San Francisco, CA',
    avatar: 'https://randomuser.me/api/portraits/men/45.jpg',
    about: 'Adventurous, creative, and passionate about life. I love exploring new places, trying new foods, and capturing moments through photography. Looking for someone to share sunsets and deep conversations with.',
    tags: ['Travel', 'Photography', 'Music', 'Cooking', 'Outdoors'],
    interests: ['Hiking', 'Surfing', 'Art', 'Live Music'],
    moments: [
      {
        id: 1,
        image: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb',
        title: 'Sunset at the Beach',
        desc: 'A magical evening spent watching the sun dip below the horizon.'
      },
      {
        id: 2,
        image: 'https://images.unsplash.com/photo-1465101046530-73398c7f28ca',
        title: 'Mountain Adventure',
        desc: 'Hiking up the trails and enjoying breathtaking views.'
      },
      {
        id: 3,
        image: 'https://images.unsplash.com/photo-1519125323398-675f0ddb6308',
        title: 'Cooking Class',
        desc: 'Learning to make pasta from scratch with friends.'
      },
      {
        id: 4,
        image: 'https://images.unsplash.com/photo-1500534314209-a25ddb2bd429',
        title: 'Art Gallery Visit',
        desc: 'Exploring contemporary art and finding inspiration.'
      },
    ],
  }), 900));
};

const RomanticProfile = () => {
  const [profile, setProfile] = useState<any>(null);
  const [loading, setLoading] = useState(true);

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
          <View style={styles.actionBtnsRow}>
            <TouchableOpacity style={styles.connectBtn}>
              <LinearGradient
                colors={["#A084E8", "#8B5CF6"]}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 0 }}
                style={styles.connectBtnGradient}
              >
                <Ionicons name="heart" size={18} color="#fff" style={{ marginRight: 8 }} />
                <Text style={styles.connectBtnText}>Connect</Text>
              </LinearGradient>
            </TouchableOpacity>
            <TouchableOpacity style={styles.messageBtn}>
              <Ionicons name="chatbubble-ellipses-outline" size={18} color="#A084E8" style={{ marginRight: 8 }} />
              <Text style={styles.messageBtnText}>Message</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Interests */}
        <View style={styles.sectionCard}>
          <Text style={styles.sectionTitle}>Interests</Text>
          <View style={styles.tagsRow}>
            {profile.interests.map((tag: string, i: number) => (
              <View key={tag + i} style={styles.tagChipInterest}>
                <Text style={styles.tagChipInterestText}>{tag}</Text>
              </View>
            ))}
          </View>
        </View>

        {/* Recent Moments */}
        <View style={styles.sectionCard}>
          <Text style={styles.sectionTitle}>Recent Moments</Text>
          {profile.moments.map((moment: any) => (
            <View key={moment.id} style={styles.momentCard}>
              <Image source={{ uri: moment.image }} style={styles.momentImg} />
              <View style={{ flex: 1 }}>
                <Text style={styles.momentTitle}>{moment.title}</Text>
                <Text style={styles.momentDesc}>{moment.desc}</Text>
              </View>
            </View>
          ))}
        </View>

        {/* Bottom Action Buttons */}
        <View style={styles.bottomBtnsRow}>
          <TouchableOpacity style={styles.bottomBtn}>
            <Feather name="heart" size={18} color="#A084E8" style={{ marginRight: 8 }} />
            <Text style={styles.bottomBtnText}>Like</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.bottomBtn}>
            <Feather name="user-x" size={18} color="#A084E8" style={{ marginRight: 8 }} />
            <Text style={styles.bottomBtnText}>Remove</Text>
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
  actionBtnsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 8,
  },
  connectBtn: {
    flex: 1,
    marginRight: 8,
    borderRadius: 10,
    overflow: 'hidden',
  },
  connectBtnGradient: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 12,
    borderRadius: 10,
  },
  connectBtnText: {
    color: '#fff',
    fontSize: 15,
    fontFamily: 'Comfortaa-Bold',
  },
  messageBtn: {
    flex: 1,
    marginLeft: 8,
    borderRadius: 10,
    backgroundColor: '#fff',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 12,
  },
  messageBtnText: {
    color: '#A084E8',
    fontSize: 15,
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
  tagChipInterest: {
    backgroundColor: '#2D264B',
    borderRadius: 8,
    paddingHorizontal: 10,
    paddingVertical: 4,
    marginRight: 8,
    marginBottom: 6,
  },
  tagChipInterestText: {
    color: '#fff',
    fontSize: 12,
    fontFamily: 'Comfortaa-Bold',
  },
  momentCard: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 14,
  },
  momentImg: {
    width: 64,
    height: 64,
    borderRadius: 12,
    marginRight: 12,
    backgroundColor: '#2D264B',
  },
  momentTitle: {
    color: '#fff',
    fontSize: 15,
    fontFamily: 'Comfortaa-Bold',
    marginBottom: 2,
  },
  momentDesc: {
    color: '#B0A9C7',
    fontSize: 13,
    fontFamily: 'Comfortaa-Regular',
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
  bottomBtnText: {
    color: '#A084E8',
    fontSize: 15,
    fontFamily: 'Comfortaa-Bold',
  },
});

export default RomanticProfile;
