import React from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
  StatusBar,
  Platform,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';

const PromptPage = () => {
  return (
    <LinearGradient
      colors={['#1D0E2F', '#252154', '#2F104C']}
      style={styles.container}
    >
      <SafeAreaView style={styles.safeArea}>
        <StatusBar barStyle="light-content" />
        
        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity style={styles.backButton}>
            <Ionicons name="arrow-back" size={24} color="#fff" />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Prompt your People</Text>
        </View>

        {/* Input Area */}
        <View style={styles.inputContainer}>
          <TextInput
            style={styles.input}
            placeholder="E.g. Someone who loves stargazing"
            placeholderTextColor="#666"
            multiline
          />
        </View>

        {/* Mode Selection Text */}
        <Text style={styles.modeText}>Choose a mode to match your intention...</Text>

        {/* Mode Buttons */}
        <View style={styles.modeButtonsContainer}>
          <TouchableOpacity style={styles.modeButton}>
            <Text style={styles.modeButtonText}>Romantic Mode</Text>
          </TouchableOpacity>
          
          <TouchableOpacity style={styles.modeButton}>
            <Text style={styles.modeButtonText}>Leisure Mode</Text>
          </TouchableOpacity>
          
          <TouchableOpacity style={styles.modeButton}>
            <Text style={styles.modeButtonText}>Collaboration Mode</Text>
          </TouchableOpacity>
        </View>

        {/* Curate People Button */}
        <TouchableOpacity style={styles.curateButton}>
          <Ionicons name="sparkles" size={20} color="#000" />
          <Text style={styles.curateButtonText}>Curate People</Text>
        </TouchableOpacity>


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
    paddingTop: Platform.OS === 'android' ? StatusBar.currentHeight : 40,
    paddingHorizontal: 16,
    paddingBottom: 20,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
  },
  backButton: {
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
    fontWeight: '600',
    marginLeft: 16,
    fontFamily: 'title_font',
  },
  inputContainer: {
    margin: 16,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderRadius: 16,
    padding: 16,
    height: 150,
  },
  input: {
    color: '#fff',
    fontSize: 18,
    fontFamily: 'secondary_font',
  },
  modeText: {
    color: '#999',
    fontSize: 16,
    textAlign:'center',
    marginHorizontal: 16,
    marginTop: 24,
    fontFamily: 'secondary_font',
  },
  modeButtonsContainer: {
    padding: 16,
    gap: 12,
  },
  modeButton: {
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    padding: 16,
    width:'60%',
    alignSelf:'center',
    borderRadius: 12,
    alignItems: 'center',
  },
  modeButtonText: {
    color: '#fff',
    fontSize: 14,
    fontWeight: '500',
    fontFamily: 'secondary_font',
  },
  curateButton: {
    flexDirection: 'row',
    backgroundColor: '#fff',
    margin: 16,
    padding: 16,
    width:'60%',
    borderRadius: 12,
    alignSelf:'center',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  curateButtonText: {
    color: '#000',
    fontSize: 16,
    fontWeight: '600',
    fontFamily: 'secondary_font',
  },
  bottomNav: {
    flexDirection: 'row',
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: 60,
    justifyContent: 'space-around',
    alignItems: 'center',
    paddingBottom: 8,
  },
  navItem: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  addButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    justifyContent: 'center',
    alignItems: 'center',
  },
});

export default PromptPage;