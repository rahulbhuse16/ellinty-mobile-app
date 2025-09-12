import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ActivityIndicator, Animated } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { CircleFade } from 'react-native-animated-spinkit';
import TopHeader from '../components/TopHeader';
import { useNavigation } from '@react-navigation/native';

// Mock API function for curation
const curatePeopleAPI = async () => {
  return new Promise(resolve => setTimeout(resolve, 1800));
};

const NaturalLanguageSearch = () => {
  const [loading, setLoading] = useState(false);
  const [selectedMode, setSelectedMode] = useState<string | null>(null);
  const navigation=useNavigation()

  const handleCurate = async () => {
    setLoading(true);
    await curatePeopleAPI();
    setLoading(false);
    // You can add navigation or success logic here
    navigation.navigate("NLPResults")
  };

  return (
    
    <View style={styles.container}>
      <TopHeader text='Prompt your way to your people'/>
      {/* Header */}
      

      {/* Prompt Card */}
      <LinearGradient
        colors={["#FF3A8166", "#141F41"]}
        
        style={styles.promptCard}
      >
        <Text style={styles.promptText}>
          Someone who loves to talk about{"\n"}Quantum Physics and psychology stuff.
        </Text>
      </LinearGradient>

      {/* Mode Selection */}
      <Text style={styles.chooseText}>Choose a mode to match your intention...</Text>
      <View style={styles.modesContainer}>
        <TouchableOpacity
          style={[styles.modeBtn, selectedMode === 'Romantic' && styles.modeBtnSelected]}
          onPress={() => setSelectedMode('Romantic')}
          disabled={loading}
        >
          <Text style={[styles.modeBtnText, selectedMode === 'Romantic' && styles.modeBtnTextSelected]}>Romantic Mode</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.modeBtn, selectedMode === 'Leisure' && styles.modeBtnSelected]}
          onPress={() => setSelectedMode('Leisure')}
          disabled={loading}
        >
          <Text style={[styles.modeBtnText, selectedMode === 'Leisure' && styles.modeBtnTextSelected]}>Leisure Mode</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.modeBtn, selectedMode === 'Collaboration' && styles.modeBtnSelected]}
          onPress={() => setSelectedMode('Collaboration')}
          disabled={loading}
        >
          <Text style={[styles.modeBtnText, selectedMode === 'Collaboration' && styles.modeBtnTextSelected]}>Collaboration Mode</Text>
        </TouchableOpacity>
      </View>

      {/* Curate Button */}
      <TouchableOpacity
        style={[styles.curateBtn, loading && styles.curateBtnDisabled]}
        onPress={handleCurate}
        disabled={loading}
        activeOpacity={0.85}
      >
        <Ionicons name="people" size={20} color={loading ? '#B0A9C7' : '#A084E8'} style={{ marginRight: 8 }} />
        <Text style={[styles.curateBtnText, loading && styles.curateBtnTextDisabled]}>Curate People</Text>
      </TouchableOpacity>

      {/* Loading Spinner or Footer Text */}
      <View style={styles.footerArea}>
        {loading ? (
          <CircleFade size={40} color="#A084E8" style={{ marginTop: 10 }} />
        ) : (
          <Text style={styles.footerText}>Finding your vibe-matched people...</Text>
        )}
      </View>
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
    marginBottom: 18,
  },
  backBtn: {
    marginRight: 10,
    padding: 4,
  },
  headerTitle: {
    color: '#fff',
    fontSize: 18,
    fontFamily: 'Comfortaa-Bold',
    flex: 1,
    textAlign: 'left',
    lineHeight: 22,
  },
  promptCard: {
    backgroundColor: '#393053',
    borderRadius: 18,
    padding: 24,
    marginBottom: 18,
    shadowColor: '#000',
    shadowOpacity: 0.10,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 2 },
    margin:16
  },
  promptText: {
    color: '#fff',
    fontSize: 18,
    fontFamily: 'Comfortaa-Bold',
    textAlign: 'left',
    lineHeight: 26,
  },
  chooseText: {
    color: '#B0A9C7',
    fontSize: 14,
    fontFamily: 'Comfortaa-Regular',
    margin: 16,
    marginTop: 2,
    textAlign: 'left',
  },
  modesContainer: {
    margin: 16,

  },
  modeBtn: {
    backgroundColor: '#2D264B',
    borderRadius: 10,
    paddingVertical: 13,
    alignItems: 'center',
    marginBottom: 10,
    borderWidth: 1.5,
    borderColor: 'transparent',
    width:"50%",
    alignSelf:"center"
  },
  modeBtnSelected: {
    borderColor: '#A084E8',
    backgroundColor: '#393053',
  },
  modeBtnText: {
    color: '#fff',
    fontSize: 15,
    fontFamily: 'Comfortaa-Bold',
  },
  modeBtnTextSelected: {
    color: '#A084E8',
  },
  curateBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    borderRadius: 10,
    paddingVertical: 13,
    justifyContent: 'center',
    marginBottom: 18,
    borderColor: '#A084E8',
     width:"50%",
    alignSelf:"center"
  },
  curateBtnDisabled: {
    backgroundColor: '#393053',
    borderColor: '#B0A9C7',
  },
  curateBtnText: {
    color: '#686868',
    fontSize: 15,
    fontFamily: 'Comfortaa-Bold',
  },
  curateBtnTextDisabled: {
    color: '#B0A9C7',
  },
  footerArea: {
    alignItems: 'center',
    marginTop: 10,
  },
  footerText: {
    color: '#B0A9C7',
    fontSize: 13,
    fontFamily: 'Comfortaa-Regular',
    marginTop: 8,
  },
});

export default NaturalLanguageSearch;
