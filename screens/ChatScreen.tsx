import React, { useState } from 'react';
import type { StyleSheet as RNStyleSheet } from 'react-native';
import {
  View,
  Text,
  TouchableOpacity,
  Image,
  ScrollView,
  TextInput,
  KeyboardAvoidingView,
  Platform,
  Modal,
  Dimensions,
  StyleSheet,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import AskAIModal from '../components/AskAIModal';

const SCREEN_HEIGHT = Dimensions.get('window').height;

interface Message {
  id: number;
  name: string;
  text: string;
  time: string;
  avatar: any;
  isUser?: boolean;
}

interface Place {
  title: string;
  description: string;
}

const ChatMessage: React.FC<{ message: Message; isUser?: boolean }> = ({ message, isUser }) => (
  <View style={[styles.messageContainer, isUser ? styles.userMessage : styles.otherMessage]}>
    {!isUser && (
      <Image
        source={message.avatar}
        style={styles.avatar}
      />
    )}
    <View style={[styles.messageBubble, isUser ? styles.userBubble : styles.otherBubble]}>
      {!isUser && <Text style={styles.userName}>{message.name}</Text>}
      <Text style={styles.messageTime}>{message.time}</Text>
      <Text style={styles.messageText}>{message.text}</Text>
    </View>
    {isUser && (
      <Image
        source={message.avatar}
        style={styles.avatar}
      />
    )}
  </View>
);

const PlaceCard: React.FC<{ place: Place }> = ({ place }) => (
  <View style={styles.placeCard}>
    <Text style={styles.placeTitle}>{place.title}</Text>
    <Text style={styles.placeDescription}>{place.description}</Text>
  </View>
);

const ChatScreen = () => {
  const [showAIModal, setShowAIModal] = useState(false);
  const [messages] = useState<Message[]>([
    {
      id: 1,
      name: 'Mike',
      text: 'Got the tickets!',
      time: '09:00 AM',
      avatar: require('../assets/ghibli_placeholder.webp'),
    },
    {
      id: 2,
      name: 'Susan',
      text: 'Awesome!',
      time: '09:00 AM',
      avatar: require('../assets/ghibli_placeholder.webp'),
      isUser: true,
    },
    {
      id: 3,
      name: 'Mike',
      text: 'Where would you like to meet?',
      time: '09:00 AM',
      avatar: require('../assets/ghibli_placeholder.webp'),
    },
  ]);

  const [aiResponse] = useState({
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
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <View style={styles.headerLeft}>
          <TouchableOpacity style={styles.iconButton}>
            <Ionicons name="arrow-back" size={24} color="#fff" />
          </TouchableOpacity>
          <Image
            source={require('../assets/ghibli_placeholder.webp')}
            style={styles.headerAvatar}
          />
          <Text style={styles.headerName}>Mike</Text>
        </View>
        <View style={styles.headerRight}>
          <TouchableOpacity style={styles.iconButton}>
            <Ionicons name="videocam" size={24} color="#fff" />
          </TouchableOpacity>
          <TouchableOpacity style={styles.iconButton}>
            <Ionicons name="call" size={24} color="#fff" />
          </TouchableOpacity>
          <TouchableOpacity style={styles.iconButton}>
            <Ionicons name="ellipsis-vertical" size={24} color="#fff" />
          </TouchableOpacity>
        </View>
      </View>

      {/* Chat Messages */}
      <ScrollView style={styles.messagesContainer}>
        {messages.map((message) => (
          <ChatMessage
            key={message.id}
            message={message}
            isUser={message.isUser}
          />
        ))}
      </ScrollView>

      {/* Ask AI Button */}
      <TouchableOpacity
        style={styles.askAIButton}
        onPress={() => setShowAIModal(true)}
      >
        <Text style={styles.askAIText}>Ask AI</Text>
        <Ionicons name="chevron-forward" size={24} color="#fff" />
      </TouchableOpacity>

      {/* Input Area */}
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={styles.inputContainer}
      >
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
      </KeyboardAvoidingView>

      {/* AI Modal */}
      <Modal
        visible={showAIModal}
        animationType="slide"
        transparent={true}
        onRequestClose={() => setShowAIModal(false)}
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
          <TouchableOpacity style={styles.closeButton} onPress={() => setShowAIModal(false)}>
            <View style={styles.closeBar} />
          </TouchableOpacity>
        </View>
      </Modal>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#1f1b35',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 16,
    paddingTop: Platform.OS === 'ios' ? 50 : 16,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(255, 255, 255, 0.1)',
  },
  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  iconButton: {
    width: 40,
    height: 40,
    borderRadius: 10,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.2)',
    marginHorizontal: 6,
  },
  headerAvatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    marginLeft: 12,
  },
  headerName: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '600',
    marginLeft: 12,
  },
  headerRight: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  messagesContainer: {
    flex: 1,
    padding: 16,
  },
  messageContainer: {
    flexDirection: 'row',
    marginBottom: 16,
    alignItems: 'flex-end',
  },
  userMessage: {
    justifyContent: 'flex-end',
  },
  otherMessage: {
    justifyContent: 'flex-start',
  },
  avatar: {
    width: 36,
    height: 36,
    borderRadius: 18,
    marginHorizontal: 8,
  },
  messageBubble: {
    maxWidth: '70%',
    padding: 12,
    borderRadius: 20,
  },
  userBubble: {
    backgroundColor: '#5c5aa7',
    borderBottomRightRadius: 4,
  },
  otherBubble: {
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderBottomLeftRadius: 4,
  },
  userName: {
    color: '#fff',
    fontSize: 14,
    fontWeight: '600',
    marginBottom: 4,
  },
  messageTime: {
    color: 'rgba(255, 255, 255, 0.5)',
    fontSize: 12,
    marginBottom: 4,
  },
  messageText: {
    color: '#fff',
    fontSize: 16,
  },
  askAIButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    margin: 16,
    padding: 16,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.2)',
  },
  askAIText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
  inputContainer: {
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
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.2)',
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
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.2)',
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
});

export default ChatScreen;