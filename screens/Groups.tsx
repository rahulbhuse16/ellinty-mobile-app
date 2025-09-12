import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, Image, TouchableOpacity, TextInput, ActivityIndicator, FlatList } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

// Mock API function
const fetchGroups = async () => {
  return new Promise(resolve => setTimeout(() => resolve({
    myGroups: [
      {
        id: 1,
        name: 'Friends and Family Group',
        lastMessage: "Jon: Don't forget dinner tonight!",
        time: '2:30 pm',
        members: 8,
        avatar: 'https://randomuser.me/api/portraits/men/32.jpg',
      },
      {
        id: 2,
        name: 'Friends and Family Group',
        lastMessage: "Jon: Don't forget dinner tonight!",
        time: '2:30 pm',
        members: 12,
        avatar: 'https://randomuser.me/api/portraits/men/32.jpg',
      },
      {
        id: 3,
        name: 'Friends and Family Group',
        lastMessage: "Jon: Don't forget dinner tonight!",
        time: '2:30 pm',
        members: 9,
        avatar: 'https://randomuser.me/api/portraits/men/32.jpg',
      },
    ],
    recentGroups: [
      {
        id: 4,
        name: 'Book Club',
        lastMessage: 'Mary: What themes did you find',
        time: '2:30 pm',
        members: 8,
        avatar: 'https://randomuser.me/api/portraits/women/44.jpg',
      },
      {
        id: 5,
        name: 'Photography Club',
        lastMessage: 'Show your best shots and tips',
        time: '2:30 pm',
        members: 6,
        avatar: 'https://randomuser.me/api/portraits/women/45.jpg',
      },
    ],
  }), 900));
};

const Groups = () => {
  const [loading, setLoading] = useState(true);
  const [groups, setGroups] = useState<any>(null);
  const [search, setSearch] = useState('');

  useEffect(() => {
    fetchGroups().then((d: any) => {
      setGroups(d);
      setLoading(false);
    });
  }, []);

  if (loading || !groups) {
    return (
      <View style={[styles.container, { justifyContent: 'center', alignItems: 'center' }]}> 
        <ActivityIndicator color="#A084E8" size="large" />
      </View>
    );
  }

  const filterGroups = (arr: any[]) =>
    arr.filter(g => g.name.toLowerCase().includes(search.toLowerCase()));

  const myGroups = filterGroups(groups.myGroups);
  const recentGroups = filterGroups(groups.recentGroups);

  const renderGroupCard = (g: any) => (
    <View key={g.id} style={styles.groupCard}>
      <Image source={{ uri: g.avatar }} style={styles.groupAvatar} />
      <View style={{ flex: 1 }}>
        <Text style={styles.groupName}>{g.name}</Text>
        <Text style={styles.groupMsg}>{g.lastMessage}</Text>
      </View>
      <View style={styles.groupRight}>
        <Text style={styles.groupTime}>{g.time}</Text>
        <View style={styles.groupMembersRow}>
          <Ionicons name="people" size={14} color="#A084E8" style={{ marginRight: 2 }} />
          <Text style={styles.groupMembers}>{g.members} Members</Text>
        </View>
      </View>
    </View>
  );

  return (
    <View style={styles.container}>
      <FlatList
        data={[...myGroups, { type: 'recentHeader' }, ...recentGroups]}
        keyExtractor={(item, idx) => item.id ? item.id.toString() : `header-${idx}`}
        ListHeaderComponent={
          <>
            {/* Header */}
            <View style={styles.headerRow}>
              <TouchableOpacity>
                <Ionicons name="chevron-back" size={24} color="#fff" />
              </TouchableOpacity>
              <Text style={styles.headerTitle}>See Groups</Text>
            </View>
            {/* Search */}
            <TextInput
              style={styles.searchInput}
              placeholder="Search Groups"
              placeholderTextColor="#B0A9C7"
              value={search}
              onChangeText={setSearch}
            />
            {/* My Groups */}
            <Text style={styles.sectionTitle}>My Groups</Text>
          </>
        }
        renderItem={({ item }) => {
          if (item.type === 'recentHeader') {
            return <Text style={styles.sectionTitle}>Recently Added Groups</Text>;
          }
          return renderGroupCard(item);
        }}
        contentContainerStyle={{ paddingBottom: 32 }}
        showsVerticalScrollIndicator={false}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#18122B',
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 18,
    marginBottom: 10,
    marginLeft: 18,
  },
  headerTitle: {
    color: '#fff',
    fontSize: 20,
    fontFamily: 'Comfortaa-Bold',
    marginLeft: 12,
  },
  searchInput: {
    backgroundColor: '#2D264B',
    borderRadius: 10,
    color: '#fff',
    fontSize: 15,
    fontFamily: 'Comfortaa-Regular',
    paddingHorizontal: 16,
    paddingVertical: 12,
    marginHorizontal: 16,
    marginBottom: 16,
  },
  sectionTitle: {
    color: '#A084E8',
    fontSize: 15,
    fontFamily: 'Comfortaa-Bold',
    marginLeft: 22,
    marginBottom: 8,
    marginTop: 8,
  },
  groupCard: {
    backgroundColor: '#393053',
    borderRadius: 14,
    marginHorizontal: 16,
    marginBottom: 12,
    padding: 14,
    flexDirection: 'row',
    alignItems: 'center',
  },
  groupAvatar: {
    width: 44,
    height: 44,
    borderRadius: 22,
    marginRight: 12,
    borderWidth: 2,
    borderColor: '#A084E8',
  },
  groupName: {
    color: '#fff',
    fontSize: 15,
    fontFamily: 'Comfortaa-Bold',
    marginBottom: 2,
  },
  groupMsg: {
    color: '#B0A9C7',
    fontSize: 13,
    fontFamily: 'Comfortaa-Regular',
    marginBottom: 2,
  },
  groupRight: {
    alignItems: 'flex-end',
    marginLeft: 10,
  },
  groupTime: {
    color: '#fff',
    fontSize: 13,
    fontFamily: 'Comfortaa-Bold',
    marginBottom: 2,
  },
  groupMembersRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  groupMembers: {
    color: '#A084E8',
    fontSize: 13,
    fontFamily: 'Comfortaa-Bold',
  },
});

export default Groups;
