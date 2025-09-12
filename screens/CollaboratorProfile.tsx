import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, Image, ScrollView, TouchableOpacity, FlatList, ActivityIndicator, Dimensions } from 'react-native';
import { Ionicons, Feather } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';

const windowWidth = Dimensions.get('window').width;

// Mock API functions
const fetchProfile = async () => {
  return new Promise(resolve => setTimeout(() => resolve({
    name: 'Emma Carter',
    occupation: 'UX Designer',
    location: 'New York, NY',
    avatar: 'https://randomuser.me/api/portraits/women/44.jpg',
    about: 'Passionate about psychology, and experiences. Loves hiking and reading sci-fi novels. Product designer at Airhub who loves hiking, cooking, and exploring new places. Looking for someone to explore the city with and have meaningful conversations.',
    tags: ['Design', 'Hiking', 'Music', 'Travel', 'Cooking'],
    interests: ['UI/UX', 'Branding', 'Mobile Apps', 'Web Design'],
    gallery: [
      'https://images.unsplash.com/photo-1519125323398-675f0ddb6308',
      'https://images.unsplash.com/photo-1506744038136-46273834b3fb',
      'https://images.unsplash.com/photo-1465101046530-73398c7f28ca',
      'https://images.unsplash.com/photo-1500534314209-a25ddb2bd429',
    ],
    projects: [
      {
        id: 1,
        image: 'https://images.unsplash.com/photo-1519125323398-675f0ddb6308',
        title: 'Brand Redesign for Airhub',
        desc: 'Led the redesign of Airhub’s brand identity, focusing on user-centric design and accessibility.'
      },
      {
        id: 2,
        image: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb',
        title: 'Mobile App for Mindful Living',
        desc: 'Developed a mindfulness app with a team of psychologists and developers.'
      },
      {
        id: 3,
        image: 'https://images.unsplash.com/photo-1465101046530-73398c7f28ca',
        title: 'UX Audit for E-commerce',
        desc: 'Conducted a comprehensive UX audit for a major e-commerce platform.'
      },
    ],
  }), 900));
};

const CollaboratorProfile = () => {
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
            <Text style={styles.profileName}>{profile.name}</Text>
            <Text style={styles.profileOcc}>{profile.occupation}</Text>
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
                <Ionicons name="person-add" size={18} color="#fff" style={{ marginRight: 8 }} />
                <Text style={styles.connectBtnText}>Connect</Text>
              </LinearGradient>
            </TouchableOpacity>
            <TouchableOpacity style={styles.messageBtn}>
              <Ionicons name="chatbubble-ellipses-outline" size={18} color="#A084E8" style={{ marginRight: 8 }} />
              <Text style={styles.messageBtnText}>Message</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Collaboration Interests */}
        <View style={styles.sectionCard}>
          <Text style={styles.sectionTitle}>Collaboration Interests</Text>
          <View style={styles.tagsRow}>
            {profile.interests.map((tag: string, i: number) => (
              <View key={tag + i} style={styles.tagChipInterest}>
                <Text style={styles.tagChipInterestText}>{tag}</Text>
              </View>
            ))}
          </View>
        </View>

        {/* Recent Projects */}
        <View style={styles.sectionCard}>
          <Text style={styles.sectionTitle}>Recent Projects</Text>
          {profile.projects.map((proj: any) => (
            <View key={proj.id} style={styles.projectCard}>
              <Image source={{ uri: proj.image }} style={styles.projectImg} />
              <View style={{ flex: 1 }}>
                <Text style={styles.projectTitle}>{proj.title}</Text>
                <Text style={styles.projectDesc}>{proj.desc}</Text>
              </View>
            </View>
          ))}
        </View>

        {/* Gallery */}
        <View style={styles.sectionCard}>
          <Text style={styles.sectionTitle}>Gallery</Text>
          <FlatList
            data={profile.gallery}
            keyExtractor={(item, idx) => item + idx}
            horizontal
            showsHorizontalScrollIndicator={false}
            renderItem={({ item }) => (
              <Image source={{ uri: item }} style={styles.galleryImg} />
            )}
            style={{ marginTop: 8 }}
          />
        </View>

        {/* Bottom Action Buttons */}
        <View style={styles.bottomBtnsRow}>
          <TouchableOpacity style={styles.bottomBtn}>
            <Feather name="user-check" size={18} color="#A084E8" style={{ marginRight: 8 }} />
            <Text style={styles.bottomBtnText}>Shortlist</Text>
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
  profileOcc: {
    color: '#A084E8',
    fontSize: 15,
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
  projectCard: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 14,
  },
  projectImg: {
    width: 64,
    height: 64,
    borderRadius: 12,
    marginRight: 12,
    backgroundColor: '#2D264B',
  },
  projectTitle: {
    color: '#fff',
    fontSize: 15,
    fontFamily: 'Comfortaa-Bold',
    marginBottom: 2,
  },
  projectDesc: {
    color: '#B0A9C7',
    fontSize: 13,
    fontFamily: 'Comfortaa-Regular',
  },
  galleryImg: {
    width: 100,
    height: 100,
    borderRadius: 14,
    marginRight: 10,
    backgroundColor: '#2D264B',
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

export default CollaboratorProfile;
