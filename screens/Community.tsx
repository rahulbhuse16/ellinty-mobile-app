import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  TextInput,
  TouchableOpacity,
  Switch,
  Alert,
  Platform,
} from 'react-native';
import { Ionicons, Feather, MaterialIcons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';

const CATEGORIES = ['Technology', 'Design', 'Business'];

export default function Community() {
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState(CATEGORIES[0]);
  const [details, setDetails] = useState('');
  const [attachments, setAttachments] = useState([]);
  const [tags, setTags] = useState([]);
  const [isPublic, setIsPublic] = useState(true);

  const handleAddAttachment = () => {
    Alert.alert('Add Attachments', 'Open image/file picker here.');
  };
  const handleAddTags = () => {
    Alert.alert('Add Tags', 'Open tag picker here.');
  };
  const handleBack = () => {
    Alert.alert('Back', 'Go back to previous screen.');
  };
  const handlePost = () => {
    Alert.alert('Posted!', 'Your question has been posted.');
  };

  const canPost = title.trim() && details.trim();

  return (
    <SafeAreaView style={styles.safeArea}>
      <LinearGradient
        colors={["#1D0E2F", "#252154", "#2F104C"]}
        style={styles.gradientBg}
      >
        {/* Header */}
        <View style={styles.headerRow}>
          <TouchableOpacity onPress={handleBack} style={styles.headerIconBtn}>
            <Ionicons name="arrow-back" size={24} color="#fff" />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Community</Text>
          <TouchableOpacity
            onPress={handlePost}
            disabled={!canPost}
            style={[styles.headerPostBtn, !canPost && { opacity: 0.5 }]}
          >
            <Text style={styles.headerPostText}>Post</Text>
          </TouchableOpacity>
        </View>
        {/* Title Input */}
        <View style={styles.inputCard}>
          <TextInput
            style={styles.titleInput}
            placeholder="Title"
            placeholderTextColor="#B0B8D1"
            value={title}
            onChangeText={setTitle}
            maxLength={80}
          />
          <Text style={styles.inputHint}>What's your question be specific.</Text>
        </View>
        {/* Categories */}
        <Text style={styles.sectionLabel}>Select Categories</Text>
        <View style={styles.categoriesRow}>
          {CATEGORIES.map((cat) => (
            <TouchableOpacity
              key={cat}
              style={[styles.categoryPill, category === cat && styles.categoryPillActive]}
              onPress={() => setCategory(cat)}
              activeOpacity={0.85}
            >
              <Text style={[styles.categoryText, category === cat && styles.categoryTextActive]}>{cat}</Text>
            </TouchableOpacity>
          ))}
        </View>
        {/* Details Input */}
        <View style={styles.detailsCard}>
          <TextInput
            style={styles.detailsInput}
            placeholder="Provide more details about your question..."
            placeholderTextColor="#B0B8D1"
            value={details}
            onChangeText={setDetails}
            multiline
            textAlignVertical="top"
            maxLength={500}
          />
        </View>
        {/* Add Attachments */}
        <TouchableOpacity style={styles.attachmentCard} onPress={handleAddAttachment} activeOpacity={0.8}>
          <Feather name="paperclip" size={20} color="#B0B8D1" style={{ marginRight: 10 }} />
          <Text style={styles.attachmentText}>Add Attachments</Text>
          <Text style={styles.attachmentHint}>Add images or files(optional)</Text>
        </TouchableOpacity>
        {/* Tags */}
        <TouchableOpacity style={styles.tagsCard} onPress={handleAddTags} activeOpacity={0.8}>
          <Feather name="hash" size={20} color="#B0B8D1" style={{ marginRight: 10 }} />
          <Text style={styles.tagsText}>Tags</Text>
          <Text style={styles.tagsHint}>Add Relevant Tags(optional)</Text>
        </TouchableOpacity>
        {/* Public Toggle */}
        <View style={styles.publicCard}>
          <MaterialIcons name="public" size={22} color="#B0B8D1" style={{ marginRight: 10 }} />
          <Text style={styles.publicText}>Public</Text>
          <View style={{ flex: 1 }} />
          <Switch
            value={isPublic}
            onValueChange={setIsPublic}
            trackColor={{ false: '#847C8D', true: '#6C3EF5' }}
            thumbColor={isPublic ? '#fff' : '#fff'}
            ios_backgroundColor="#847C8D"
          />
        </View>
      </LinearGradient>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#1D0E2F',
  },
  gradientBg: {
    flex: 1,
    paddingHorizontal: 0,
    paddingTop: 0,
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 18,
    paddingTop: Platform.OS === 'ios' ? 8 : 8,
    paddingBottom: 8,
    marginBottom: 2,
  },
  headerIconBtn: {
    padding: 6,
    borderRadius: 8,
    backgroundColor: 'rgba(255,255,255,0.04)',
  },
  headerTitle: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
    fontFamily: 'title_font',
  },
  headerPostBtn: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
    backgroundColor: 'transparent',
  },
  headerPostText: {
    color: '#6C3EF5',
    fontWeight: 'bold',
    fontSize: 16,
  },
  inputCard: {
    backgroundColor: 'rgba(255,255,255,0.04)',
    borderRadius: 14,
    marginHorizontal: 18,
    marginBottom: 10,
    paddingHorizontal: 14,
    paddingTop: 8,
    paddingBottom: 2,
  },
  titleInput: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
    paddingVertical: 4,
    fontFamily: 'primary_font',
  },
  inputHint: {
    color: '#B0B8D1',
    fontSize: 13,
    marginBottom: 2,
    fontFamily: 'secondary_font',
  },
  sectionLabel: {
    color: '#B0B8D1',
    fontSize: 14,
    marginLeft: 22,
    marginBottom: 6,
    fontFamily: 'primary_font',
  },
  categoriesRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
    marginLeft: 10,
  },
  categoryPill: {
    paddingHorizontal: 18,
    paddingVertical: 7,
    borderRadius: 16,
    backgroundColor: 'rgba(255,255,255,0.06)',
    marginRight: 10,
  },
  categoryPillActive: {
    backgroundColor: '#6C3EF5',
  },
  categoryText: {
    color: '#B0B8D1',
    fontSize: 15,
    fontWeight: '600',
    fontFamily: 'primary_font',
  },
  categoryTextActive: {
    color: '#fff',
  },
  detailsCard: {
    backgroundColor: 'rgba(255,255,255,0.04)',
    borderRadius: 14,
    marginHorizontal: 18,
    marginBottom: 10,
    paddingHorizontal: 14,
    paddingTop: 8,
    paddingBottom: 8,
    minHeight: 90,
  },
  detailsInput: {
    color: '#fff',
    fontSize: 15,
    fontFamily: 'primary_font',
    minHeight: 70,
    maxHeight: 120,
  },
  attachmentCard: {
    backgroundColor: 'rgba(255,255,255,0.04)',
    borderRadius: 14,
    marginHorizontal: 18,
    marginBottom: 10,
    paddingHorizontal: 14,
    paddingVertical: 12,
    flexDirection: 'row',
    alignItems: 'center',
  },
  attachmentText: {
    color: '#fff',
    fontSize: 15,
    fontFamily: 'primary_font',
    fontWeight: '600',
    marginRight: 8,
  },
  attachmentHint: {
    color: '#B0B8D1',
    fontSize: 13,
    fontFamily: 'secondary_font',
  },
  tagsCard: {
    backgroundColor: 'rgba(255,255,255,0.04)',
    borderRadius: 14,
    marginHorizontal: 18,
    marginBottom: 10,
    paddingHorizontal: 14,
    paddingVertical: 12,
    flexDirection: 'row',
    alignItems: 'center',
  },
  tagsText: {
    color: '#fff',
    fontSize: 15,
    fontFamily: 'primary_font',
    fontWeight: '600',
    marginRight: 8,
  },
  tagsHint: {
    color: '#B0B8D1',
    fontSize: 13,
    fontFamily: 'secondary_font',
  },
  publicCard: {
    backgroundColor: 'rgba(255,255,255,0.04)',
    borderRadius: 14,
    marginHorizontal: 18,
    marginBottom: 18,
    paddingHorizontal: 14,
    paddingVertical: 12,
    flexDirection: 'row',
    alignItems: 'center',
  },
  publicText: {
    color: '#fff',
    fontSize: 15,
    fontFamily: 'primary_font',
    fontWeight: '600',
  },
});
