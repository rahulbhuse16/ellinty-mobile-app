import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  Image,
  TouchableOpacity,
  FlatList,
  Dimensions,
  Alert,
} from 'react-native';
import { Ionicons, MaterialIcons, Feather } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import TopHeader from '../components/TopHeader';

const { width } = Dimensions.get('window');
const VIDEO_TILE_SIZE = (width - 48) / 2;

const videoUsers = [
  { id: '1', name: 'User 1', avatar: require('../assets/ghibli_placeholder.webp') },
  { id: '2', name: 'User 2', avatar: require('../assets/ghibli_placeholder.webp') },
  { id: '3', name: 'User 3', avatar: require('../assets/ghibli_placeholder.webp') },
  { id: 'add', name: 'Add', avatar: null },
];

const friendsList = [
  {
    id: 'f1',
    name: 'Floyd Warren',
    phone: '(345) 555-0125',
    avatar: require('../assets/ghibli_placeholder.webp'),
  },
  {
    id: 'f2',
    name: 'Gregory Bell',
    phone: '(207) 555-0119',
    avatar: require('../assets/ghibli_placeholder.webp'),
  },
  {
    id: 'f3',
    name: 'Darrell Mckinney',
    phone: '(219) 555-0114',
    avatar: require('../assets/ghibli_placeholder.webp'),
  },
];

export default function VideoCall() {
  // Call control states
  const [isMuted, setIsMuted] = useState(false);
  const [isVideoOn, setIsVideoOn] = useState(true);
  const [isSpeakerOn, setIsSpeakerOn] = useState(false);
  const [inviting, setInviting] = useState<string | null>(null);

  // Simulate API call for invite
  const handleInvite = async (friendId: string) => {
    setInviting(friendId);
    // Simulate API call
    await new Promise((res) => setTimeout(res, 1000));
    setInviting(null);
    Alert.alert('Invite Sent', 'Your friend has been invited to the call.');
  };

  // Add user to call (simulate)
  const handleAddUser = () => {
    Alert.alert('Add User', 'Show add user modal or contacts.');
  };

  // Hang up
  const handleHangUp = () => {
    Alert.alert('Call Ended', 'You have left the call.');
  };

  // Render video grid
  const renderVideoTile = (item: typeof videoUsers[0]) => {
    if (item.id === 'add') {
      return (
        <View style={styles.videoTile}>
          <TouchableOpacity style={styles.addBtn} onPress={handleAddUser}>
            <Ionicons name="add" size={32} color="#fff" />
          </TouchableOpacity>
        </View>
      );
    }
    return (
      <View style={styles.videoTile}>
        <Image source={item.avatar} style={styles.videoAvatar} />
      </View>
    );
  };

  // Render friend row
  const renderFriend = ({ item }: { item: typeof friendsList[0] }) => (
    <View style={styles.friendRow}>
      <Image source={item.avatar} style={styles.friendAvatar} />
      <View style={{ flex: 1 }}>
        <Text style={styles.friendName}>{item.name}</Text>
        <Text style={styles.friendPhone}>{item.phone}</Text>
      </View>
      <TouchableOpacity
        style={styles.inviteBtn}
        onPress={() => handleInvite(item.id)}
        disabled={inviting === item.id}
        activeOpacity={0.8}
      >
        <Text style={styles.inviteText}>{inviting === item.id ? 'SENDING...' : 'INVITE'}</Text>
      </TouchableOpacity>
    </View>
  );

  return (
    <SafeAreaView style={styles.safeArea}>
      <TopHeader text='Video Call'/>
      {/* Video grid */}
      <View style={styles.videoGridWrap}>
        <View style={styles.videoGrid}>
          {videoUsers.map((user) => (
            <React.Fragment key={user.id}>{renderVideoTile(user)}</React.Fragment>
          ))}
        </View>
      </View>
      {/* Call controls */}
      <View style={styles.controlsCard}>
        <View style={styles.controlsRow}>
          <TouchableOpacity
            style={[styles.controlBtn, isSpeakerOn && styles.controlBtnActive]}
            onPress={() => setIsSpeakerOn((v) => !v)}
          >
            <Feather name="volume-2" size={22} color={isSpeakerOn ? '#6C3EF5' : '#fff'} />
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.controlBtn, isMuted && styles.controlBtnActive]}
            onPress={() => setIsMuted((v) => !v)}
          >
            <Ionicons name={isMuted ? 'mic-off' : 'mic'} size={22} color={isMuted ? '#6C3EF5' : '#fff'} />
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.hangupBtn}
            onPress={handleHangUp}
          >
            <MaterialIcons name="call-end" size={28} color="#fff" />
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.controlBtn, !isVideoOn && styles.controlBtnActive]}
            onPress={() => setIsVideoOn((v) => !v)}
          >
            <Ionicons name={isVideoOn ? 'videocam' : 'videocam-off'} size={22} color={!isVideoOn ? '#6C3EF5' : '#fff'} />
          </TouchableOpacity>
          <TouchableOpacity style={styles.controlBtn}>
            <Feather name="thumbs-up" size={22} color="#fff" />
          </TouchableOpacity>
        </View>
      </View>
      {/* Add Friends Title */}
      <Text style={styles.addFriendsTitle}>Add Friends to the Call</Text>
      {/* Friends List */}
      <FlatList
        data={friendsList}
        keyExtractor={(item) => item.id}
        renderItem={renderFriend}
        contentContainerStyle={styles.friendsList}
        showsVerticalScrollIndicator={false}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#18204A',
  },
  videoGridWrap: {
    paddingTop: 8,
    paddingHorizontal: 12,
  },
  videoGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    marginBottom: 18,
  },
  videoTile: {
    width: VIDEO_TILE_SIZE,
    height: VIDEO_TILE_SIZE,
    backgroundColor: '#232C5B',
    borderRadius: 18,
    marginBottom: 12,
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
  },
  videoAvatar: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
  },
  addBtn: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: '#3DDC97',
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 2,
  },
  controlsCard: {
    backgroundColor: '#22306A',
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    marginHorizontal: 0,
    marginBottom: 0,
    paddingTop: 18,
    paddingBottom: 10,
    paddingHorizontal: 24,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: -2 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 6,
  },
  controlsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    width: '100%',
  },
  controlBtn: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: 'rgba(255,255,255,0.08)',
    alignItems: 'center',
    justifyContent: 'center',
    marginHorizontal: 4,
  },
  controlBtnActive: {
    backgroundColor: '#fff',
  },
  hangupBtn: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: '#F24E4E',
    alignItems: 'center',
    justifyContent: 'center',
    marginHorizontal: 8,
    elevation: 2,
  },
  addFriendsTitle: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
    marginTop: 18,
    marginBottom: 8,
    marginLeft: 24,
  },
  friendsList: {
    paddingHorizontal: 12,
    paddingBottom: 16,
  },
  friendRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255,255,255,0.06)',
    borderRadius: 16,
    paddingVertical: 10,
    paddingHorizontal: 12,
    marginBottom: 10,
  },
  friendAvatar: {
    width: 44,
    height: 44,
    borderRadius: 22,
    marginRight: 12,
    borderWidth: 2,
    borderColor: '#3DDC97',
  },
  friendName: {
    color: '#fff',
    fontSize: 15,
    fontWeight: '600',
  },
  friendPhone: {
    color: '#B0B8D1',
    fontSize: 13,
    marginTop: 2,
  },
  inviteBtn: {
    backgroundColor: '#3DDC97',
    borderRadius: 16,
    paddingVertical: 8,
    paddingHorizontal: 18,
    marginLeft: 10,
  },
  inviteText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 13,
    letterSpacing: 1,
  },
});
