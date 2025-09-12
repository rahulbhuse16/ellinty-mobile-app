import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, Image, ScrollView, TouchableOpacity, FlatList, ActivityIndicator, TextInput } from 'react-native';
import { Ionicons, Feather } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';

// Mock API functions
const fetchProfileCreationData = async () => {
  return new Promise(resolve => setTimeout(() => resolve({
    avatar: 'https://randomuser.me/api/portraits/women/44.jpg',
    name: 'Emma Carter',
    age: 28,
    location: 'New York, NY',
    about: 'Passionate about psychology, and experiences. Loves hiking and reading sci-fi novels.',
    preferences: ['Travel', 'Music', 'Cooking'],
    socials: [
      { icon: 'logo-instagram', label: 'Instagram', value: '@emma.carter' },
      { icon: 'logo-twitter', label: 'Twitter', value: '@emmacarter' },
    ],
    gallery: [
      'https://randomuser.me/api/portraits/women/44.jpg',
      'https://randomuser.me/api/portraits/women/45.jpg',
      'https://randomuser.me/api/portraits/women/46.jpg',
    ],
  }), 900));
};

const ProfileCreation = () => {
  const [profile, setProfile] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchProfileCreationData().then((data: any) => {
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
        {/* App Bar */}
        <View style={styles.appBar}>
          <TouchableOpacity>
            <Ionicons name="chevron-back" size={24} color="#fff" />
          </TouchableOpacity>
          <Text style={styles.appBarTitle}>Profile Creation</Text>
          <TouchableOpacity>
            <Ionicons name="ellipsis-vertical" size={22} color="#fff" />
          </TouchableOpacity>
        </View>

        {/* Profile Image with Edit */}
        <View style={styles.profileImgWrap}>
          <Image source={{ uri: profile.avatar }} style={styles.profileImg} />
          <TouchableOpacity style={styles.editImgBtn}>
            <Ionicons name="camera" size={18} color="#fff" />
          </TouchableOpacity>
        </View>

        {/* Basic Info Card */}
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Basic Info</Text>
          <View style={styles.infoRow}><Text style={styles.infoLabel}>Name</Text><Text style={styles.infoValue}>{profile.name}</Text></View>
          <View style={styles.infoRow}><Text style={styles.infoLabel}>Age</Text><Text style={styles.infoValue}>{profile.age}</Text></View>
          <View style={styles.infoRow}><Text style={styles.infoLabel}>Location</Text><Text style={styles.infoValue}>{profile.location}</Text></View>
          <TouchableOpacity style={styles.editBtn}><Feather name="edit-2" size={16} color="#A084E8" /><Text style={styles.editBtnText}>Edit</Text></TouchableOpacity>
        </View>

        {/* About Me Card */}
        <View style={styles.card}>
          <Text style={styles.cardTitle}>About Me</Text>
          <Text style={styles.aboutText}>{profile.about}</Text>
          <TouchableOpacity style={styles.editBtn}><Feather name="edit-2" size={16} color="#A084E8" /><Text style={styles.editBtnText}>Edit</Text></TouchableOpacity>
        </View>

        {/* Preferences Card */}
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Add Preferences</Text>
          <View style={styles.tagsRow}>
            {profile.preferences.map((tag: string, i: number) => (
              <View key={tag + i} style={styles.tagChip}>
                <Text style={styles.tagChipText}>{tag}</Text>
              </View>
            ))}
            <TouchableOpacity style={styles.addTagBtn}><Ionicons name="add" size={18} color="#A084E8" /></TouchableOpacity>
          </View>
        </View>

        {/* Social Links Card */}
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Add Social Links</Text>
          {profile.socials.map((social: any, idx: number) => (
            <View key={social.label + idx} style={styles.socialRow}>
              <Ionicons name={social.icon} size={18} color="#A084E8" style={{ marginRight: 8 }} />
              <Text style={styles.socialLabel}>{social.label}</Text>
              <Text style={styles.socialValue}>{social.value}</Text>
            </View>
          ))}
          <TouchableOpacity style={styles.addSocialBtn}><Ionicons name="add" size={18} color="#A084E8" /><Text style={styles.addSocialBtnText}>Add</Text></TouchableOpacity>
        </View>

        {/* Gallery Card */}
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Add Gallery</Text>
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
          <TouchableOpacity style={styles.addGalleryBtn}><Ionicons name="add" size={18} color="#A084E8" /><Text style={styles.addGalleryBtnText}>Add</Text></TouchableOpacity>
        </View>

        {/* Save & Continue Button */}
        <TouchableOpacity style={styles.saveBtn}>
          <LinearGradient
            colors={["#A084E8", "#8B5CF6"]}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 0 }}
            style={styles.saveBtnGradient}
          >
            <Text style={styles.saveBtnText}>Save & Continue</Text>
          </LinearGradient>
        </TouchableOpacity>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#18122B',
  },
  appBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingTop: 18,
    paddingBottom: 8,
    backgroundColor: 'transparent',
  },
  appBarTitle: {
    color: '#fff',
    fontSize: 18,
    fontFamily: 'Comfortaa-Bold',
  },
  profileImgWrap: {
    alignItems: 'center',
    marginBottom: 12,
    marginTop: 2,
  },
  profileImg: {
    width: 92,
    height: 92,
    borderRadius: 46,
    borderWidth: 3,
    borderColor: '#A084E8',
  },
  editImgBtn: {
    position: 'absolute',
    bottom: 0,
    right: window.innerWidth ? (window.innerWidth / 2 - 46 - 18) : 18,
    backgroundColor: '#A084E8',
    borderRadius: 16,
    padding: 6,
    borderWidth: 2,
    borderColor: '#fff',
  },
  card: {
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
  cardTitle: {
    color: '#A084E8',
    fontSize: 16,
    fontFamily: 'Comfortaa-Bold',
    marginBottom: 8,
  },
  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 6,
  },
  infoLabel: {
    color: '#B0A9C7',
    fontSize: 14,
    fontFamily: 'Comfortaa-Regular',
  },
  infoValue: {
    color: '#fff',
    fontSize: 14,
    fontFamily: 'Comfortaa-Bold',
  },
  editBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-end',
    marginTop: 6,
    backgroundColor: 'transparent',
  },
  editBtnText: {
    color: '#A084E8',
    fontSize: 14,
    fontFamily: 'Comfortaa-Bold',
    marginLeft: 4,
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
    alignItems: 'center',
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
  addTagBtn: {
    backgroundColor: '#2D264B',
    borderRadius: 8,
    padding: 4,
    marginLeft: 4,
    marginBottom: 6,
  },
  socialRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  socialLabel: {
    color: '#fff',
    fontSize: 14,
    fontFamily: 'Comfortaa-Bold',
    marginRight: 8,
  },
  socialValue: {
    color: '#B0A9C7',
    fontSize: 14,
    fontFamily: 'Comfortaa-Regular',
  },
  addSocialBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-end',
    marginTop: 6,
    backgroundColor: 'transparent',
  },
  addSocialBtnText: {
    color: '#A084E8',
    fontSize: 14,
    fontFamily: 'Comfortaa-Bold',
    marginLeft: 4,
  },
  galleryImg: {
    width: 64,
    height: 64,
    borderRadius: 12,
    marginRight: 10,
    backgroundColor: '#2D264B',
  },
  addGalleryBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-end',
    marginTop: 8,
    backgroundColor: 'transparent',
  },
  addGalleryBtnText: {
    color: '#A084E8',
    fontSize: 14,
    fontFamily: 'Comfortaa-Bold',
    marginLeft: 4,
  },
  saveBtn: {
    marginHorizontal: 16,
    marginBottom: 32,
    marginTop: 8,
    borderRadius: 12,
    overflow: 'hidden',
  },
  saveBtnGradient: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 16,
    borderRadius: 12,
  },
  saveBtnText: {
    color: '#fff',
    fontSize: 16,
    fontFamily: 'Comfortaa-Bold',
  },
});

export default ProfileCreation;
