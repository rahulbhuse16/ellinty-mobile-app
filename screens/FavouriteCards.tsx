import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  SafeAreaView,
  StatusBar,
  Platform,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import SearchBar from '../components/searchBar';

interface CardProps {
  question: string;
  sentBy: string;
  savedDate: string;
}

const Card: React.FC<CardProps> = ({ question, sentBy, savedDate }) => {
  const [isStarred, setIsStarred] = useState(false);

  return (
    <View style={styles.card}>
      <View style={styles.cardContent}>
        <Text style={styles.questionText}>{question}</Text>
        <View style={styles.cardFooter}>
          <View style={styles.metaInfo}>
            <Text style={styles.sentByText}>Sent by: {sentBy}</Text>
            <Text style={styles.savedText}>Saved: {savedDate}</Text>
          </View>
          <TouchableOpacity 
            style={styles.starButton}
            onPress={() => setIsStarred(!isStarred)}
          >
            <Ionicons 
              name={isStarred ? "star" : "star-outline"} 
              size={20} 
              color={isStarred ? "brown" : "#666"}
            />
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
};

const FavoriteCards: React.FC = () => {
  const cards = [
    {
      question: "What is your favorite travel destination?",
      sentBy: "John",
      savedDate: "October 12",
    },
    {
      question: "Describe a memorable concert experience?",
      sentBy: "John",
      savedDate: "October 12",
    },
    {
      question: "If you could instantly master any skill, what would it be?",
      sentBy: "John",
      savedDate: "October 12",
    },
    {
      question: "Share a hobby that brings you joy.",
      sentBy: "John",
      savedDate: "October 12",
    },
  ];

  return (
    <LinearGradient
      colors={['#1D0E2F', '#252154', '#2F104C']}
      start={{ x: 0.6, y: 0 }}
      end={{ x: 1, y: 1 }}
      style={styles.container}
    >
      <StatusBar barStyle="light-content" />
      <SafeAreaView style={styles.safeArea}>
        <View style={styles.content}>
          <View style={styles.header}>
            <TouchableOpacity style={styles.backButton}>
              <Ionicons name="arrow-back" size={24} color="#fff" />
            </TouchableOpacity>
            <SearchBar />
            <TouchableOpacity style={styles.filterButton}>
              <Ionicons name="options" size={24} color="#fff" />
            </TouchableOpacity>
          </View>

          <ScrollView 
            style={styles.cardList}
            contentContainerStyle={styles.cardListContent}
          >
            {cards.map((card, index) => (
              <Card
                key={index}
                question={card.question}
                sentBy={card.sentBy}
                savedDate={card.savedDate}
              />
            ))}
          </ScrollView>
        </View>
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
  content: {
    flex: 1,
    paddingBottom: 80,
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
    backgroundColor: 'rgba(51, 36, 65, 0.8)',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.1)',
  },
  filterButton: {
    width: 40,
    height: 40,
    borderRadius: 10,
    backgroundColor: 'rgba(51, 36, 65, 0.8)',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.1)',
  },
  cardList: {
    flex: 1,
  },
  cardListContent: {
    padding: 16,
  },
  card: {
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderRadius: 16,
    padding: 16,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.2)',
    // Inner shadow
    shadowColor: 'rgba(0, 0, 0, 0.25)',
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 1,
    shadowRadius: 20,
    elevation: 5,
    // Outer glow
    overflow: 'visible',
  },
  cardContent: {
    flex: 1,
  },
  cardFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
    marginTop: 12,
  },
  metaInfo: {
    flex: 1,
  },
  questionText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 8,
  },
  sentByText: {
    color: '#9B9B9B',
    fontSize: 14,
    marginBottom: 4,
  },
  savedText: {
    color: '#9B9B9B',
    fontSize: 14,
  },
  starButton: {
    width: 30,
    height: 30,
    borderRadius: 20,
    backgroundColor: '#fff',
    justifyContent: 'center',
    alignItems: 'center',
    marginLeft: 12,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  },
});

export default FavoriteCards;