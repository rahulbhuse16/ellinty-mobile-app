import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, TextInput, ScrollView, Image, ActivityIndicator } from 'react-native';
import { Ionicons, Feather } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { CircleFade } from 'react-native-animated-spinkit';
import TopHeader from '../components/TopHeader';

// Mock API functions (replace with real API calls)
const fetchPeopleResults = async () => {
  return new Promise(resolve => setTimeout(() => resolve([
    {
      id: 1,
      name: 'Emma Carter',
      occupation: 'UX Designer',
      avatar: 'https://randomuser.me/api/portraits/women/44.jpg',
      brief: 'Passionate about psychology, and experiences. Loves hiking and reading sci-fi novels.',
      aiInsight: 'Emma was suggested because of your shared interests in behavioral psychology, and creative problem-solving.',
      compatibility: 89,
    },
    {
      id: 2,
      name: 'Emma Carter',
      occupation: 'UX Designer',
      avatar: 'https://randomuser.me/api/portraits/women/44.jpg',
      brief: 'Passionate about psychology, and experiences. Loves hiking and reading sci-fi novels.',
      aiInsight: 'Emma was suggested because of your shared interests in behavioral psychology, and creative problem-solving.',
      compatibility: 89,
    },
    {
      id: 3,
      name: 'Emma Carter',
      occupation: 'UX Designer',
      avatar: 'https://randomuser.me/api/portraits/women/44.jpg',
      brief: 'Passionate about psychology, and experiences. Loves hiking and reading sci-fi novels.',
      aiInsight: 'Emma was suggested because of your shared interests in behavioral psychology, and creative problem-solving.',
      compatibility: 89,
    },
  ]), 900));
};

const filterOptions = [
  'Location',
  'Interests',
  'Availability',
  'Mutuals',
  'Age',
];

const NaturalLanguageResults = () => {
  const [search, setSearch] = useState('');
  const [selectedFilter, setSelectedFilter] = useState('Location');
  const [people, setPeople] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchPeopleResults().then((data: any) => {
      setPeople(data);
      setLoading(false);
    });
  }, []);

  return (
    <View style={styles.container}>
      <TopHeader text='Natural Language Results'/>
      {/* Search Bar */}
      <View style={styles.searchBarRow}>
        <Ionicons name="search" size={18} color="#B0A9C7" style={{ marginLeft: 8, marginRight: 4 }} />
        <TextInput
          style={styles.searchInput}
          placeholder="What are you looking for ?..."
          placeholderTextColor="#B0A9C7"
          value={search}
          onChangeText={setSearch}
        />
        <TouchableOpacity style={styles.filterBtn}>
          <Ionicons name="chatbubbles-outline" size={18} color="#fff" />
        </TouchableOpacity>
      </View>

      {/* Find people text */}
      <Text style={styles.findPeopleText}>Find people you like based on...</Text>

      {/* Filter Chips */}
      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.filtersRow}>
        {filterOptions.map((opt, idx) => (
          <TouchableOpacity
            key={opt}
            style={[styles.filterChip, selectedFilter === opt && styles.filterChipSelected]}
            onPress={() => setSelectedFilter(opt)}
          >
            <Text style={[styles.filterChipText, selectedFilter === opt && styles.filterChipTextSelected]}>{opt}</Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      {/* People Results */}
      <ScrollView style={styles.resultsScroll} showsVerticalScrollIndicator={false}>
        {loading ? (
          <CircleFade color="#A084E8" style={{ marginTop: 40,alignSelf:"center" }} />
        ) : (
          people.map((person, idx) => (
            <View key={person.id} style={styles.card}>
              <View style={styles.cardHeaderRow}>
                <Image source={{ uri: person.avatar }} style={styles.avatar} />
                <View style={{ flex: 1 }}>
                  <Text style={styles.nameText}>Name: {person.name}</Text>
                  <Text style={styles.occupationText}>Occupation: {person.occupation}</Text>
                </View>
                <TouchableOpacity style={styles.cardMenuBtn}>
                  <Feather name="more-horizontal" size={20} color="#B0A9C7" />
                </TouchableOpacity>
              </View>
              <Text style={styles.briefText}>Brief Info: {person.brief}</Text>
              <Text style={styles.aiInsightLabel}>AI Insight:</Text>
              <Text style={styles.aiInsightText}>{person.aiInsight}</Text>
              <View style={styles.compatibilityRow}>
                <Text style={styles.compatibilityLabel}>Compatibility score:</Text>
                <Text style={styles.compatibilityPercent}>{person.compatibility}%</Text>
              </View>
              <View style={styles.progressBarBg}>
                <LinearGradient
                  colors={["#A084E8", "#8B5CF6"]}
                  start={{ x: 0, y: 0 }}
                  end={{ x: 1, y: 0 }}
                  style={[styles.progressBar, { width: `${person.compatibility}%` }]}
                />
              </View>
              <TouchableOpacity style={styles.connectBtn}>
                <Ionicons name="person-add" size={18} color="#fff" style={{ marginRight: 6 }} />
                <Text style={styles.connectBtnText}>Connect</Text>
              </TouchableOpacity>
            </View>
          ))
        )}
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0F1443',
    
  },
  searchBarRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#2D264B',
    borderRadius: 14,
    marginHorizontal: 18,
    marginVertical: 10,
    paddingVertical: 6,
    paddingRight: 8,
  },
  searchInput: {
    flex: 1,
    color: '#fff',
    fontSize: 15,
    fontFamily: 'Comfortaa-Regular',
    paddingVertical: 6,
    paddingHorizontal: 8,
  },
  filterBtn: {
    padding: 6,
    borderRadius: 8,
    backgroundColor: 'rgba(160,132,232,0.08)',
  },
  findPeopleText: {
    color: '#B0A9C7',
    fontSize: 13,
    fontFamily: 'Comfortaa-Regular',
    marginLeft: 22,
    marginBottom: 6,
  },
  filtersRow: {
    marginLeft: 10,
    marginBottom: 8,
    minHeight: 38,
    maxHeight: 38,
  },
  filterChip: {
    backgroundColor: '#2D264B',
    borderRadius: 10,
    paddingHorizontal: 16,
    paddingVertical: 8,
    marginRight: 8,
    borderWidth: 1.5,
    borderColor: 'transparent',
  },
  filterChipSelected: {
    borderColor: '#fff',
    backgroundColor: '#393053',
  },
  filterChipText: {
    color: '#fff',
    fontSize: 13,
    fontFamily: 'Comfortaa-Bold',
  },
  filterChipTextSelected: {
    color: '#fff',
  },
  resultsScroll: {
    paddingHorizontal: 10,
    marginTop: 2,
    marginBottom: 10,
  },
  card: {
    backgroundColor: '#393053',
    borderRadius: 16,
    padding: 16,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOpacity: 0.10,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 2 },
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
  },
  occupationText: {
    color: '#A084E8',
    fontSize: 13,
    fontFamily: 'Comfortaa-Bold',
    marginBottom: 2,
  },
  cardMenuBtn: {
    padding: 6,
    borderRadius: 8,
  },
  briefText: {
    color: '#fff',
    fontSize: 13,
    fontFamily: 'Comfortaa-Regular',
    marginBottom: 4,
  },
  aiInsightLabel: {
    color: '#B0A9C7',
    fontSize: 13,
    fontFamily: 'Comfortaa-Bold',
    marginTop: 2,
  },
  aiInsightText: {
    color: '#fff',
    fontSize: 13,
    fontFamily: 'Comfortaa-Regular',
    marginBottom: 6,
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
  connectBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#A084E8',
    borderRadius: 10,
    paddingVertical: 10,
    justifyContent: 'center',
    marginTop: 2,
    alignSelf: 'flex-end',
    paddingHorizontal: 22,
  },
  connectBtnText: {
    color: '#fff',
    fontSize: 15,
    fontFamily: 'Comfortaa-Bold',
  },
});

export default NaturalLanguageResults;
