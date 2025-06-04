import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  StatusBar,
  Platform,
  ScrollView,
  TextInput,
  TouchableOpacity,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import GameCard from '../components/GameCard';

interface GameData {
  id: string;
  title: string;
  description: string;
  image: any;
}

const gamesData: GameData[] = [
  {
    id: '1',
    title: 'Flirt or Fact',
    description: 'Each person shares 3 statements. One is a real fact, one is a compliment/flirty line, and one is nonsense. The other must guess which is which.',
    image: require('../assets/splash-icon.png'),
  },
  {
    id: '2',
    title: 'Rom-com pitch',
    description: 'Each player pitches a made-up romantic comedy based on your personalities',
    image: require('../assets/splash-icon.png'),
  },
  {
    id: '3',
    title: 'Alternate Universe Dating Profile',
    description: 'You and your match each invent a dating profile for yourself — but in an alternate universe',
    image: require('../assets/splash-icon.png'),
  },
  {
    id: '4',
    title: 'The Tiny Turn-On Test',
    description: "AI gives subtle prompts like 'what\'s a tiny detail that instantly makes someone more attractive to you?'",
    image: require('../assets/splash-icon.png'),
  },
];

const GamesScreen: React.FC = () => {
  return (
    <LinearGradient
      colors={['#1D0E2F', '#252154', '#2F104C']}
      style={styles.container}
    >
      <SafeAreaView style={styles.safeArea}>
        <StatusBar barStyle="light-content" />
        
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.headerTitle}>Connection Games Suite</Text>
        </View>

        {/* Search Bar */}
        <View style={styles.searchContainer}>
          <TouchableOpacity style={styles.menuButton}>
            <Ionicons name="menu" size={24} color="#fff" />
          </TouchableOpacity>
          <View style={styles.searchBar}>
            <TextInput
              style={styles.searchInput}
              placeholder="Search here"
              placeholderTextColor="#666"
            />
            <Ionicons name="search" size={20} color="#666" />
          </View>
        </View>

        {/* Games Grid */}
        <ScrollView 
          contentContainerStyle={styles.gamesContainer}
          showsVerticalScrollIndicator={false}
        >
          {gamesData.map((game) => (
            <GameCard
              key={game.id}
              title={game.title}
              description={game.description}
              image={game.image}
              onPress={() => {
                console.log(`Selected game: ${game.title}`);
              }}
            />
          ))}
        </ScrollView>
      </SafeAreaView>
    </LinearGradient>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  safeArea: {
    flex: 1,
    paddingTop: Platform.OS === 'android' ? StatusBar.currentHeight : 0,
  },
  header: {
    paddingHorizontal: 20,
    paddingTop: 16,
    paddingBottom: 8,
  },
  headerTitle: {
    textAlign:'center',
    color: '#fff',
    fontSize: 24,
    fontFamily: 'title_font',
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 12,
    gap: 12,
  },
  menuButton: {
    width: 40,
    height: 40,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },
  searchBar: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderRadius: 25,
    paddingHorizontal: 16,
    height: 40,
  },
  searchInput: {
    flex: 1,
    color: '#fff',
    marginRight: 8,
    fontFamily: 'secondary_font',
    fontSize: 14,
  },
  gamesContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    padding: 12,
    paddingBottom: 80,
  },
});

export default GamesScreen; 