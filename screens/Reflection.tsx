// screens/AIQuestionsScreen.tsx
import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  TouchableOpacity,
  TextInput,
  ScrollView,
  Image,
  Platform,
  StatusBar,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import SearchBar from '../components/searchBar';
import GlassmorphicBox from '../components/glassMorphicBox';

const MOOD_FILTERS = ['Self-Reflection', 'Relationship', 'Compatibility', 'Future'];
const SUGGESTIONS = [
  "What's on your mind?",
  "How do you feel today?",
  "Share your thoughts",
  "What inspires you?",
];

const AIQuestionsScreen = () => {
  const [answer, setAnswer] = useState('');

  return (
    <SafeAreaView style={styles.container}>
      <LinearGradient
        colors={['#1D0E2F', '#252154', '#2F104C']}
        start={{ x: 0.6, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={StyleSheet.absoluteFillObject}
      />
      <StatusBar barStyle="light-content" />

      <ScrollView 
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.mainScrollContent}
      >
        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity style={styles.backButton}>
            <Ionicons name="arrow-back" size={24} color="#fff" />
          </TouchableOpacity>
          <SearchBar 
            containerStyle={styles.searchBarContainer}
            placeholder="Search..."
          />
          <TouchableOpacity style={styles.notificationButton}>
            <Ionicons name="notifications-outline" size={24} color="#fff" />
          </TouchableOpacity>
        </View>

        {/* Mood Filters */}
        <Text style={styles.filterTitle}>Filter according to your mood....</Text>
        <ScrollView 
          horizontal 
          showsHorizontalScrollIndicator={false}
          style={styles.filtersContainer}
        >
          {MOOD_FILTERS.map((filter, index) => (
            <TouchableOpacity 
              key={index} 
              style={styles.filterButton}
            >
              <Text style={styles.filterText}>{filter}</Text>
            </TouchableOpacity>
          ))}
        </ScrollView>

        {/* Suggestions */}
        <ScrollView 
          horizontal 
          showsHorizontalScrollIndicator={false}
          style={styles.suggestionsContainer}
        >
          {SUGGESTIONS.map((suggestion, index) => (
            <TouchableOpacity 
              key={index} 
              style={styles.suggestionButton}
            >
              <Text style={styles.suggestionText}>{suggestion}</Text>
            </TouchableOpacity>
          ))}
        </ScrollView>

        {/* Question Card */}
        <View style={styles.questionCard}>
          <View style={styles.questionHeader}>
            <View style={styles.titleContainer}>
              <Text style={styles.questionTitle}>AI Questions</Text>
              <Ionicons name="sparkles" size={20} color="#fff" style={styles.sparkleIcon} />
            </View>
            <TouchableOpacity style={styles.heartButton}>
              <Ionicons name="heart-outline" size={24} color="#fff" />
            </TouchableOpacity>
          </View>
          <Text style={styles.questionSubtitle}>Take a moment to reflect...</Text>
          
          <Image 
            source={require('../assets/ghibli_placeholder.webp')}
            style={styles.questionImage}
            resizeMode="cover"
          />
          
          <Text style={styles.questionText}>
            If you could instantly master any skill, what would it be?
          </Text>

          <TextInput
            style={styles.answerInput}
            placeholder="Type in your answer"
            placeholderTextColor="#847C8D"
            value={answer}
            onChangeText={setAnswer}
            multiline
          />

<View style={styles.actionButtonsContainer}>
  <View style={styles.topButtons}>
    <TouchableOpacity style={styles.actionButton}>
      <Ionicons name="refresh" size={24} color="#fff" />
    </TouchableOpacity>
    <TouchableOpacity style={styles.actionButton}>
      <Ionicons name="mic" size={24} color="#fff" />
    </TouchableOpacity>
  </View>
  <View style={styles.bottomButtons}>
    <TouchableOpacity style={styles.nextButton}>
      <Text style={styles.nextButtonText}>Next</Text>
    </TouchableOpacity>
    <TouchableOpacity style={styles.starButton}>
      <Ionicons name="star" size={24} color="#fff" />
    </TouchableOpacity>
    <TouchableOpacity style={styles.noteButton}>
      <Text style={styles.noteButtonText}>Add a note</Text>
    </TouchableOpacity>
  </View>
</View>
        </View>

        {/* Explore Section */}
        <Text style={styles.exploreTitle}>Explore</Text>
        <View style={styles.exploreContainer}>
          <GlassmorphicBox
            title="Saved"
            description="Your favorite questions, saved for later reflection or fun"
            icon="heart"
            containerStyle={styles.exploreBox}
          />
          <GlassmorphicBox
            title="Shared"
            description="Shared responses from past discussions - revisit insights and memories"
            icon="chatbubbles"
            containerStyle={styles.exploreBox}
          />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'transparent',
    paddingTop: Platform.OS === 'android' ? StatusBar.currentHeight : 0,
  },
  mainScrollContent: {
    flexGrow: 1,
    paddingBottom: 100,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    paddingTop: 8,
  },
  backButton: {
    width: 40,
    height: 40,
    borderRadius: 10,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.2)',
  },
  searchBarContainer: {
    flex: 1,
    marginHorizontal: 12,
  },
  notificationButton: {
    width: 40,
    height: 40,
    borderRadius: 10,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.2)',
  },
  filterTitle: {
    color: '#9B9B9B',
    fontSize: 14,
    marginLeft: 16,
    marginTop: 16,
    fontFamily: 'title_font',
  },
  filtersContainer: {
    paddingHorizontal: 16,
    marginTop: 8,
  },
  filterButton: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderRadius: 20,
    marginRight: 8,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.2)',
  },
  filterText: {
    color: '#fff',
    fontSize: 14,
    fontFamily: 'secondary_font',
  },
  suggestionsContainer: {
    paddingHorizontal: 16,
    marginTop: 16,
    marginBottom: 16,
  },
  suggestionButton: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderRadius: 10,
    marginRight: 8,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.2)',
  },
  suggestionText: {
    color: '#fff',
    fontSize: 14,
    fontFamily: 'secondary_font',
  },
  questionCard: {
    margin: 16,
    padding: 16,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.2)',
    marginBottom: 24,
  },
  questionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
    position: 'relative',
  },
  titleContainer: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  questionTitle: {
    color: '#fff',
    fontSize: 20,
    fontWeight: '600',
    fontFamily: 'secondary_font',
    textAlign: 'center',
  },
  sparkleIcon: {
    marginLeft: 8,
  },
  heartButton: {
    position: 'absolute',
    right: 0,
  },
  questionSubtitle: {
    color: '#9B9B9B',
    fontSize: 14,
    marginBottom: 16,
    fontFamily: 'secondary_font',
    textAlign: 'center',
  },
  questionImage: {
    width: '100%',
    height: 200,
    borderRadius: 16,
    marginBottom: 16,
  },
  questionText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 16,
    fontFamily: 'title_font',
    textAlign: 'center',
  },
  answerInput: {
    backgroundColor: 'rgba(0, 0, 0, 0.3)',
    borderRadius: 10,
    padding: 12,
    color: '#fff',
    fontFamily: 'title_font',
    marginBottom: 24,
    minHeight: 50,
  },
  actionButtonsContainer: {
    gap: 16,
    alignItems: 'center',
  },
  topButtons: {
    flexDirection: 'row',
    gap: 8,
    justifyContent: 'center',
    width: '100%',
  },
  bottomButtons: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    width: '100%',
  },
  actionButton: {
    width: 40,
    height: 40,
    borderRadius: 10,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.2)',
  },
  nextButton: {
    paddingHorizontal: 24,
    paddingVertical: 8,
    backgroundColor: '#6B3FA0',
    borderRadius: 10,
    minWidth: 80,
    alignItems: 'center',
  },
  nextButtonText: {
    color: '#fff',
    fontSize: 16,
    fontFamily: 'secondary_font',
  },
  starButton: {
    width: 40,
    height: 40,
    borderRadius: 10,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.2)',
  },
  noteButton: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderRadius: 10,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.2)',
    justifyContent: 'center',
    marginLeft: 'auto',
  },
  noteButtonText: {
    color: '#fff',
    fontSize: 14,
    fontFamily: 'secondary_font',
  },
  exploreTitle: {
    color: '#fff',
    fontSize: 24,
    fontWeight: '600',
    marginLeft: 16,
    marginBottom: 16,
    fontFamily: 'secondary_font',
  },
  exploreContainer: {
    flexDirection: 'row',
    paddingHorizontal: 16,
    gap: 16,
    marginBottom: 24,
  },
  exploreBox: {
    height: 200,
  },
});

export default AIQuestionsScreen;