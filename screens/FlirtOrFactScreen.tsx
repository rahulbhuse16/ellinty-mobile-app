import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  TouchableOpacity,
  ScrollView,
  Platform,
  StatusBar,
  Image,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';

type FlirtOrFactScreenProps = {
  navigation: NativeStackNavigationProp<any>;
};

const FlirtOrFactScreen: React.FC<FlirtOrFactScreenProps> = ({ navigation }) => {
  return (
    <LinearGradient
      colors={['#1D0E2F', '#252154', '#2F104C']}
      style={styles.container}
    >
      <SafeAreaView style={styles.safeArea}>
        <StatusBar barStyle="light-content" />
        
        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity 
            style={styles.backButton}
            onPress={() => navigation.goBack()}
          >
            <Ionicons name="arrow-back" size={24} color="#fff" />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Flirt Or Fact</Text>
          <TouchableOpacity style={styles.menuButton}>
            <Ionicons name="menu" size={24} color="#fff" />
          </TouchableOpacity>
        </View>

        <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
          {/* Game Image */}
          <View style={styles.imageContainer}>
            <Image 
              source={require('../assets/splash-icon.png')} 
              style={styles.image}
              resizeMode="cover"
            />
          </View>

          {/* Instructions (Outside Box) */}
          <View style={styles.instructionsContainer}>
            <Text style={styles.sectionTitle}>Instructions</Text>
            <View style={styles.infoRow}>
              <Ionicons name="game-controller-outline" size={20} color="#fff" />
              <Text style={styles.infoText}>Game : Flirt or Fact</Text>
            </View>
            <View style={[styles.infoRow, styles.lastInfo]}>
              <Ionicons name="people-outline" size={20} color="#fff" />
              <Text style={styles.infoText}>Number of Players : 2 (You and your match)</Text>
            </View>
          </View>

          {/* Content Box */}
          <View style={styles.contentBox}>
            {/* Rules */}
            <View style={styles.sectionHeader}>
              <Ionicons name="list-outline" size={24} color="#fff" />
              <Text style={styles.sectionTitle}>Rules:</Text>
            </View>
            <View style={styles.rulesList}>
              <Text style={styles.ruleText}>1. You and your match each write 3 statements:</Text>
              <Text style={styles.subRuleText}>a) One true fact about yourself</Text>
              <Text style={styles.subRuleText}>b) One flirty compliment</Text>
              <Text style={styles.subRuleText}>c) One nonsense (something random or silly)</Text>
              <Text style={styles.ruleText}>2. You take turns guessing which one is which</Text>
              <Text style={styles.ruleText}>3. No repeating the same line twice.</Text>
              <Text style={styles.ruleText}>4. Keep it fun, respectful, and lighthearted!</Text>
            </View>

            {/* How to Play */}
            <View style={styles.sectionHeader}>
              <Ionicons name="game-controller-outline" size={24} color="#fff" />
              <Text style={styles.sectionTitle}>How to play?</Text>
            </View>
            <View style={styles.instructionsList}>
              <Text style={styles.instructionText}>• Write your 3 lines.</Text>
              <Text style={styles.instructionText}>• Send them to your match.</Text>
              <Text style={styles.instructionText}>• They guess the fact, flirt, and nonsense.</Text>
              <Text style={styles.instructionText}>• Then swap!</Text>
            </View>

            {/* AI Role */}
            <View style={styles.sectionHeader}>
              <Ionicons name="sparkles-outline" size={24} color="#fff" />
              <Text style={styles.sectionTitle}>Role of AI?</Text>
            </View>
            <View style={styles.aiList}>
              <Text style={styles.instructionText}>• Stuck? AI can help you write fun flirts or silly lines.</Text>
              <Text style={styles.instructionText}>• It can also give feedback or remix your ideas.</Text>
            </View>

            {/* Learning */}
            <View style={styles.sectionHeader}>
              <Ionicons name="bulb-outline" size={24} color="#fff" />
              <Text style={styles.sectionTitle}>What can you learn?</Text>
            </View>
            <View style={styles.learningList}>
              <Text style={styles.instructionText}>• Their charm, creativity, and banter style.</Text>
              <Text style={styles.instructionText}>• Whether they're smooth, chaotic, or wildly unpredictable 😉</Text>
            </View>

            {/* Start Button */}
            <TouchableOpacity style={styles.startButton}>
              <Text style={styles.startButtonText}>Start</Text>
            </TouchableOpacity>
          </View>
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
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  backButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  menuButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  headerTitle: {
    color: '#fff',
    fontSize: 24,
    fontFamily: 'title_font',
    textAlign: 'center',
  },
  content: {
    flex: 1,
  },
  imageContainer: {
    alignItems: 'center',
    marginVertical: 20,
    paddingHorizontal: 20,
  },
  image: {
    width: 120,
    height: 120,
    borderRadius: 60,
  },
  instructionsContainer: {
    paddingHorizontal: 20,
    marginBottom: 24,
  },
  contentBox: {
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    paddingVertical: 20,
    paddingHorizontal: 20,
    paddingBottom: 100,
    flex: 1,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginTop: 24,
    marginBottom: 12,
  },
  sectionTitle: {
    color: '#fff',
    fontSize: 20,
    fontFamily: 'title_font',
    fontWeight: 'bold',
  },
  infoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
    gap: 8,
  },
  lastInfo: {
    marginBottom: 16,
  },
  infoText: {
    color: '#fff',
    fontSize: 14,
    fontFamily: 'secondary_font',
  },
  rulesList: {
    gap: 8,
    marginBottom: 8,
  },
  ruleText: {
    color: '#fff',
    fontSize: 14,
    fontFamily: 'secondary_font',
  },
  subRuleText: {
    color: '#fff',
    fontSize: 14,
    fontFamily: 'secondary_font',
    marginLeft: 16,
  },
  instructionsList: {
    gap: 8,
    marginBottom: 8,
  },
  instructionText: {
    color: '#fff',
    fontSize: 14,
    fontFamily: 'secondary_font',
  },
  aiList: {
    gap: 8,
    marginBottom: 8,
  },
  learningList: {
    gap: 8,
  },
  startButton: {
    backgroundColor: '#fff',
    borderRadius: 25,
    paddingVertical: 10,
    paddingHorizontal: 32,
    alignItems: 'center',
    alignSelf: 'center',
    width: '40%',
    marginTop: 32,
    marginBottom: 20,
  },
  startButtonText: {
    color: '#1D0E2F',
    fontSize: 18,
    fontFamily: 'title_font',
    fontWeight: 'bold',
  },
});

export default FlirtOrFactScreen; 