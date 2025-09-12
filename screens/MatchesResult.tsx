import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Image, ActivityIndicator } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';

// Mock API function
const fetchMatchResult = async () => {
  return new Promise(resolve => setTimeout(() => resolve({
    user1: {
      name: 'Anya',
      age: 28,
      location: 'New York,NY',
      avatar: 'https://randomuser.me/api/portraits/women/65.jpg',
    },
    user2: {
      name: 'John',
      age: 32,
      location: 'New York,NY',
      avatar: 'https://randomuser.me/api/portraits/men/65.jpg',
    },
  }), 900));
};

const MatchesResult = () => {
  const [match, setMatch] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchMatchResult().then((data: any) => {
      setMatch(data);
      setLoading(false);
    });
  }, []);

  return (
    <LinearGradient
      colors={["#18122B", "#393053"]}
      start={{ x: 0.2, y: 0 }}
      end={{ x: 0.8, y: 1 }}
      style={styles.container}
    >
      {/* Back Button */}
      <TouchableOpacity style={styles.backBtn}>
        <Ionicons name="chevron-back" size={24} color="#fff" />
      </TouchableOpacity>
      {/* Title */}
      <Text style={styles.title}>And we have a match!</Text>
      {/* Avatars and Heart */}
      {loading ? (
        <ActivityIndicator color="#A084E8" style={{ marginTop: 60 }} />
      ) : (
        <View style={styles.avatarsRow}>
          <View style={styles.avatarCol}>
            <Image source={{ uri: match.user1.avatar }} style={styles.avatarImg} />
            <Text style={styles.avatarName}>{match.user1.name},{match.user1.age}</Text>
            <Text style={styles.avatarLoc}>{match.user1.location}</Text>
          </View>
          <View style={styles.heartCol}>
            <Image source={require('../assets/glow_orb.png')} style={styles.orb1} />
            <Image source={require('../assets/glow_orb.png')} style={styles.orb2} />
            <Image source={require('../assets/glow_orb.png')} style={styles.orb3} />
            <Image source={require('../assets/ghibli_placeholder.webp')} style={styles.heartImg} />
          </View>
          <View style={styles.avatarCol}>
            <Image source={{ uri: match.user2.avatar }} style={styles.avatarImg} />
            <Text style={styles.avatarName}>{match.user2.name},{match.user2.age}</Text>
            <Text style={styles.avatarLoc}>{match.user2.location}</Text>
          </View>
        </View>
      )}
      {/* Buttons */}
      <View style={styles.btnsArea}>
        <TouchableOpacity style={styles.gradientBtn} activeOpacity={0.85}>
          <LinearGradient
            colors={["#A084E8", "#8B5CF6"]}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 0 }}
            style={styles.gradientBtnInner}
          >
            <Ionicons name="chatbubble-ellipses-outline" size={18} color="#fff" style={{ marginRight: 8 }} />
            <Text style={styles.gradientBtnText}>Send a Messages</Text>
          </LinearGradient>
        </TouchableOpacity>
        <TouchableOpacity style={styles.profileBtn} activeOpacity={0.85}>
          <Ionicons name="person-circle-outline" size={18} color="#18122B" style={{ marginRight: 8 }} />
          <Text style={styles.profileBtnText}>View Profile</Text>
        </TouchableOpacity>
      </View>
      <TouchableOpacity style={styles.keepBtn} activeOpacity={0.85}>
        <Text style={styles.keepBtnText}>Keep Swiping {'>'}</Text>
      </TouchableOpacity>
    </LinearGradient>
  );
};

const orbSize = 32;
const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: 32,
    alignItems: 'center',
    justifyContent: 'flex-start',
  },
  backBtn: {
    position: 'absolute',
    top: 32,
    left: 16,
    zIndex: 10,
    padding: 4,
  },
  title: {
    color: '#fff',
    fontSize: 20,
    fontFamily: 'Comfortaa-Bold',
    marginTop: 16,
    marginBottom: 18,
    textAlign: 'center',
  },
  avatarsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    width: '100%',
    marginBottom: 32,
    marginTop: 10,
  },
  avatarCol: {
    alignItems: 'center',
    flex: 1,
  },
  avatarImg: {
    width: 84,
    height: 84,
    borderRadius: 42,
    borderWidth: 3,
    borderColor: '#A084E8',
    marginBottom: 8,
  },
  avatarName: {
    color: '#fff',
    fontSize: 15,
    fontFamily: 'Comfortaa-Bold',
    textAlign: 'center',
  },
  avatarLoc: {
    color: '#B0A9C7',
    fontSize: 13,
    fontFamily: 'Comfortaa-Regular',
    textAlign: 'center',
  },
  heartCol: {
    alignItems: 'center',
    justifyContent: 'center',
    width: 90,
    position: 'relative',
  },
  heartImg: {
    width: 54,
    height: 54,
    borderRadius: 27,
    marginTop: 18,
    marginBottom: 8,
    alignSelf: 'center',
  },
  orb1: {
    position: 'absolute',
    top: 0,
    left: 0,
    width: orbSize,
    height: orbSize,
    opacity: 0.7,
  },
  orb2: {
    position: 'absolute',
    top: 0,
    right: 0,
    width: orbSize,
    height: orbSize,
    opacity: 0.7,
  },
  orb3: {
    position: 'absolute',
    bottom: 0,
    left: 24,
    width: orbSize,
    height: orbSize,
    opacity: 0.7,
  },
  btnsArea: {
    width: '100%',
    alignItems: 'center',
    marginTop: 10,
  },
  gradientBtn: {
    width: '80%',
    borderRadius: 12,
    marginBottom: 14,
    overflow: 'hidden',
  },
  gradientBtnInner: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 14,
    borderRadius: 12,
  },
  gradientBtnText: {
    color: '#fff',
    fontSize: 15,
    fontFamily: 'Comfortaa-Bold',
  },
  profileBtn: {
    width: '80%',
    borderRadius: 12,
    backgroundColor: '#fff',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 14,
    marginBottom: 10,
  },
  profileBtnText: {
    color: '#18122B',
    fontSize: 15,
    fontFamily: 'Comfortaa-Bold',
  },
  keepBtn: {
    marginTop: 8,
    alignItems: 'center',
  },
  keepBtnText: {
    color: '#fff',
    fontSize: 14,
    fontFamily: 'Comfortaa-Regular',
    textAlign: 'center',
    opacity: 0.8,
  },
});

export default MatchesResult;
