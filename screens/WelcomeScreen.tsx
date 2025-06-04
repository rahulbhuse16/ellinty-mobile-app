import React from 'react';
import { View, Text, StyleSheet, Image, TouchableOpacity, ScrollView, SafeAreaView } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import DailyRitualsCard from '../components/DailyRitualsCard';

const WelcomeScreen = () => {
  return (
    <LinearGradient
      colors={['#1D0E2F', '#252154', '#2F104C']}
      style={styles.container}
    >
      <SafeAreaView style={styles.safeArea}>
        <ScrollView 
          style={styles.scrollView}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.scrollContent}
        >
          {/* Logo */}
          <Image 
            source={require('../assets/logo.png')} 
            style={styles.logo}
            resizeMode="contain"
          />

          {/* Title and Description */}
          <Text style={styles.title}>Thrive with AI Knowledge</Text>
          <Text style={styles.description}>
            Discover your strengths and relationship patterns with AI-powered insights. 
            Elinity helps you understand yourself better, fostering deeper connections 
            and stronger relationships.
          </Text>

          {/* Glowing Orb */}
          <View style={styles.orbContainer}>
            <Image 
              source={require('../assets/glow_orb.png')} 
              style={styles.orb}
              resizeMode="contain"
            />
          </View>

          {/* Cards Section */}
          <View style={styles.cardsContainer}>
            {/* Top Row - Resources and Mental & Emotional */}
            <View style={styles.cardRow}>
              <View style={[styles.card, styles.halfCard]}>
                <Text style={styles.cardTitle}>Resources</Text>
                <Text style={styles.cardSubtitle}>Goal setting and motivation</Text>
              </View>

              <View style={[styles.card, styles.halfCard]}>
                <Text style={styles.cardTitle}>Mental & Emotional</Text>
                <Text style={styles.cardSubtitle}>8/10- Balanced and mindful</Text>
                <TouchableOpacity style={styles.trackButton}>
                  <Text style={styles.trackButtonText}>Track</Text>
                </TouchableOpacity>
              </View>
            </View>

            {/* Daily Rituals Card */}
            <DailyRitualsCard 
              showHeader={true}
              containerStyle={styles.dailyRitualsCardStyle}
              maxHeight={160}
            />
          </View>

          {/* Get Started Button */}
          <TouchableOpacity style={styles.getStartedButton}>
            <Text style={styles.getStartedText}>Get Started</Text>
          </TouchableOpacity>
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
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
    paddingHorizontal: 24,
    paddingTop: 60,
    paddingBottom: 100,
  },
  logo: {
    width: 200,
    height: 200,
    marginBottom: 24,
    alignSelf: 'center',
  },
  title: {
    fontSize: 28,
    color: '#fff',
    fontFamily: 'title_font',
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 16,
  },
  description: {
    fontSize: 16,
    color: 'rgba(255, 255, 255, 0.8)',
    fontFamily: 'secondary_font',
    textAlign: 'center',
    lineHeight: 24,
    marginBottom: 32,
  },
  orbContainer: {
    width: '100%',
    height: 200,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 32,
  },
  orb: {
    width: '100%',
    height: '100%',
  },
  cardsContainer: {
    width: '100%',
    flexDirection: 'column',
    gap: 16,
    marginBottom: 32,
  },
  cardRow: {
    flexDirection: 'row',
    gap: 12,
    width: '100%',
  },
  card: {
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderRadius: 16,
    padding: 16,
  },
  halfCard: {
    flex: 1,
  },
  dailyRitualsCardStyle: {
    marginBottom: 0,
  },
  cardTitle: {
    fontSize: 16,
    color: '#fff',
    fontFamily: 'title_font',
    fontWeight: 'bold',
    marginBottom: 8,
  },
  cardSubtitle: {
    fontSize: 12,
    color: 'rgba(255, 255, 255, 0.7)',
    fontFamily: 'secondary_font',
  },
  trackButton: {
    backgroundColor: 'rgba(255, 255, 255, 0.15)',
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 'auto',
  },
  trackButtonText: {
    color: '#fff',
    fontSize: 14,
    fontFamily: 'title_font',
  },
  getStartedButton: {
    backgroundColor: '#8A2BE2',
    paddingVertical: 16,
    paddingHorizontal: 32,
    borderRadius: 30,
    width: '80%',
    alignItems: 'center',
    alignSelf: 'center',
    marginTop: 'auto',
    shadowColor: '#8A2BE2',
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.5,
    shadowRadius: 8,
    elevation: 8,
  },
  getStartedText: {
    color: '#fff',
    fontSize: 18,
    fontFamily: 'title_font',
    fontWeight: 'bold',
  },
});

export default WelcomeScreen; 