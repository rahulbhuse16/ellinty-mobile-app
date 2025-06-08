import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Modal,
  TouchableOpacity,
  TextInput,
  ScrollView,
  Platform,
  Dimensions,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

const SCREEN_HEIGHT = Dimensions.get('window').height;

const PlaceCard = ({ place }) => (
  <View style={styles.placeCard}>
    <Text style={styles.placeTitle}>{place.title}</Text>
    <Text style={styles.placeDescription}>{place.description}</Text>
  </View>
);

const AskAIModal = ({ visible, onClose }) => {
  const [aiResponse, setAiResponse] = useState({
    text: "Yeah, sure! Let's grab a coffee, just let me know when works for you!",
    places: [
      {
        title: '1. Ember & Oak',
        description: 'Ember & Oak is a haven for coffee lovers seeking rich, bold flavors in a setting that feels like home. With handcrafte...',
      },
      {
        title: '2. Lume Café',
        description: 'Lume Café is a modern, vibrant coffee shop designed for dreamers, doers, and thinkers. With sleek interiors, natural li...',
      },
    ],
  });

  return (
    <Modal
      visible={visible}
      animationType="slide"
      transparent={true}
      onRequestClose={onClose}
    >
      <View style={styles.modalContainer}>
        <View style={styles.modalContent}>
          {/* AI Response Section */}
          <View style={styles.responseSection}>
            <Text style={styles.responseTitle}>AI Response</Text>
            <View style={styles.responseBubble}>
              <Text style={styles.responseText}>{aiResponse.text}</Text>
              <TouchableOpacity style={styles.sendButton}>
                <Ionicons name="paper-plane" size={20} color="#fff" />
              </TouchableOpacity>
            </View>
          </View>

          {/* Places Section */}
          <View style={styles.placesSection}>
            <Text style={styles.placesTitle}>Places nearby</Text>
            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              style={styles.placesScroll}
            >
              {aiResponse.places.map((place, index) => (
                <PlaceCard key={index} place={place} />
              ))}
            </ScrollView>
          </View>

          {/* Input Section */}
          <View style={styles.inputSection}>
            <TouchableOpacity style={styles.attachButton}>
              <Ionicons name="arrow-up" size={24} color="#666" />
            </TouchableOpacity>
            <TextInput
              style={styles.input}
              placeholder="Start a new message..."
              placeholderTextColor="#666"
            />
            <TouchableOpacity style={styles.sendButton}>
              <Ionicons name="paper-plane" size={24} color="#666" />
            </TouchableOpacity>
            <TouchableOpacity style={styles.micButton}>
              <Ionicons name="mic" size={24} color="#666" />
            </TouchableOpacity>
          </View>
        </View>

        {/* Close Button */}
        <TouchableOpacity style={styles.closeButton} onPress={onClose}>
          <View style={styles.closeBar} />
        </TouchableOpacity>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  modalContainer: {
    flex: 1,
    justifyContent: 'flex-end',
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
  },
  modalContent: {
    backgroundColor: '#1f1b35',
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    paddingTop: 20,
    maxHeight: SCREEN_HEIGHT * 0.9,
  },
  closeButton: {
    alignItems: 'center',
    paddingVertical: 10,
  },
  closeBar: {
    width: 40,
    height: 4,
    backgroundColor: '#fff',
    borderRadius: 2,
  },
  responseSection: {
    padding: 16,
  },
  responseTitle: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 12,
  },
  responseBubble: {
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderRadius: 16,
    padding: 16,
    flexDirection: 'row',
    alignItems: 'flex-end',
  },
  responseText: {
    color: '#fff',
    fontSize: 16,
    flex: 1,
    marginRight: 12,
  },
  placesSection: {
    padding: 16,
  },
  placesTitle: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 12,
  },
  placesScroll: {
    marginHorizontal: -16,
    paddingHorizontal: 16,
  },
  placeCard: {
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderRadius: 16,
    padding: 16,
    width: 250,
    marginRight: 12,
  },
  placeTitle: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 8,
  },
  placeDescription: {
    color: 'rgba(255, 255, 255, 0.7)',
    fontSize: 14,
    lineHeight: 20,
  },
  inputSection: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    paddingBottom: Platform.OS === 'ios' ? 30 : 16,
    borderTopWidth: 1,
    borderTopColor: 'rgba(255, 255, 255, 0.1)',
  },
  attachButton: {
    marginRight: 12,
  },
  input: {
    flex: 1,
    height: 44,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderRadius: 22,
    paddingHorizontal: 16,
    color: '#fff',
    marginRight: 12,
  },
  sendButton: {
    marginRight: 12,
  },
  micButton: {},
});

export default AskAIModal;