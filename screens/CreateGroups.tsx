import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, Image, ScrollView, TouchableOpacity, TextInput, FlatList, ActivityIndicator } from 'react-native';
import { Ionicons, Feather } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';

// Mock API functions
const fetchContacts = async () => {
  return new Promise(resolve => setTimeout(() => resolve([
    { id: 1, name: 'John Jones', avatar: 'https://randomuser.me/api/portraits/men/32.jpg' },
    { id: 2, name: 'Rebecca Rodriguez', avatar: 'https://randomuser.me/api/portraits/women/44.jpg' },
    { id: 3, name: 'Rebecca Rodriguez', avatar: 'https://randomuser.me/api/portraits/women/45.jpg' },
    { id: 4, name: 'Rebecca Rodriguez', avatar: 'https://randomuser.me/api/portraits/women/46.jpg' },
  ]), 700));
};

const fetchCategories = async () => {
  return new Promise(resolve => setTimeout(() => resolve([
    'Friends', 'Family', 'Work', 'Hobby', 'Other'
  ]), 400));
};

const CreateGroups = () => {
  const [groupName, setGroupName] = useState('');
  const [groupDesc, setGroupDesc] = useState('');
  const [category, setCategory] = useState('');
  const [showCategories, setShowCategories] = useState(false);
  const [privacy, setPrivacy] = useState('Personal');
  const [contacts, setContacts] = useState<any[]>([]);
  const [selectedContacts, setSelectedContacts] = useState<number[]>([]);
  const [categories, setCategories] = useState<string[]>([]);
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    Promise.all([
      fetchContacts(),
      fetchCategories()
    ]).then(([c, cat]) => {
      setContacts(c as any[]);
      setCategories(cat as string[]);
      setLoading(false);
    });
  }, []);

  const filteredContacts = contacts.filter((c) => c.name.toLowerCase().includes(search.toLowerCase()));

  const toggleContact = (id: number) => {
    setSelectedContacts((prev) => prev.includes(id) ? prev.filter(cid => cid !== id) : [...prev, id]);
  };

  const handleSubmit = () => {
    setSubmitting(true);
    setTimeout(() => {
      setSubmitting(false);
      // You can add navigation or success logic here
    }, 1200);
  };

  if (loading) {
    return (
      <View style={[styles.container, { justifyContent: 'center', alignItems: 'center' }]}> 
        <ActivityIndicator color="#A084E8" size="large" />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={styles.headerRow}>
          <TouchableOpacity>
            <Ionicons name="chevron-back" size={24} color="#fff" />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Create Groups</Text>
        </View>
        {/* Group Image Picker */}
        <View style={styles.groupImgWrap}>
          <View style={styles.groupImgCircle}>
            <Ionicons name="camera" size={32} color="#B0A9C7" />
            <TouchableOpacity style={styles.groupImgEditBtn}>
              <Feather name="edit-2" size={16} color="#fff" />
            </TouchableOpacity>
          </View>
        </View>
        {/* Group Name */}
        <Text style={styles.inputLabel}>Display Name*</Text>
        <TextInput
          style={styles.input}
          placeholder="Enter Group Name"
          placeholderTextColor="#B0A9C7"
          value={groupName}
          onChangeText={setGroupName}
        />
        {/* Group Description */}
        <Text style={styles.inputLabel}>Description*</Text>
        <TextInput
          style={[styles.input, styles.inputMultiline]}
          placeholder="Describe your group?"
          placeholderTextColor="#B0A9C7"
          value={groupDesc}
          onChangeText={setGroupDesc}
          multiline
          numberOfLines={3}
        />
        {/* Category Picker */}
        <Text style={styles.inputLabel}>Description*</Text>
        <TouchableOpacity style={styles.input} onPress={() => setShowCategories(!showCategories)}>
          <Text style={{ color: category ? '#fff' : '#B0A9C7', fontFamily: 'Comfortaa-Regular', fontSize: 15 }}>{category || 'Select a Category'}</Text>
          <Ionicons name="chevron-down" size={18} color="#A084E8" style={{ position: 'absolute', right: 12, top: 16 }} />
        </TouchableOpacity>
        {showCategories && (
          <View style={styles.dropdown}>
            {categories.map((cat) => (
              <TouchableOpacity key={cat} style={styles.dropdownItem} onPress={() => { setCategory(cat); setShowCategories(false); }}>
                <Text style={styles.dropdownItemText}>{cat}</Text>
              </TouchableOpacity>
            ))}
          </View>
        )}
        {/* Privacy */}
        <Text style={styles.inputLabel}>Privacy</Text>
        <View style={styles.privacyRow}>
          <TouchableOpacity
            style={[styles.privacyBtn, privacy === 'Personal' && styles.privacyBtnActive]}
            onPress={() => setPrivacy('Personal')}
          >
            <Text style={[styles.privacyBtnText, privacy === 'Personal' && styles.privacyBtnTextActive]}>Personal</Text>
            <Text style={styles.privacyDesc}>Anyone can see the group, its members and posts</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.privacyBtn, privacy === 'Private' && styles.privacyBtnActive]}
            onPress={() => setPrivacy('Private')}
          >
            <Text style={[styles.privacyBtnText, privacy === 'Private' && styles.privacyBtnTextActive]}>Private</Text>
            <Text style={styles.privacyDesc}>Only members can see the group, its members and posts</Text>
          </TouchableOpacity>
        </View>
        {/* Add Members */}
        <Text style={styles.inputLabel}>Add Members</Text>
        <TextInput
          style={styles.input}
          placeholder="Search Contacts"
          placeholderTextColor="#B0A9C7"
          value={search}
          onChangeText={setSearch}
        />
        <FlatList
          data={filteredContacts}
          keyExtractor={item => item.id.toString()}
          renderItem={({ item }) => (
            <TouchableOpacity style={styles.contactRow} onPress={() => toggleContact(item.id)}>
              <Image source={{ uri: item.avatar }} style={styles.contactAvatar} />
              <Text style={styles.contactName}>{item.name}</Text>
              <View style={[styles.contactCheck, selectedContacts.includes(item.id) && styles.contactCheckActive]}>
                {selectedContacts.includes(item.id) && <Ionicons name="checkmark" size={18} color="#fff" />}
              </View>
            </TouchableOpacity>
          )}
          style={{ marginBottom: 18, maxHeight: 220 }}
        />
        {/* Create Button */}
        <TouchableOpacity style={styles.createBtn} onPress={handleSubmit} disabled={submitting}>
          <LinearGradient
            colors={["#A084E8", "#8B5CF6"]}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 0 }}
            style={styles.createBtnGradient}
          >
            <Text style={styles.createBtnText}>{submitting ? 'Creating...' : 'Create Groups'}</Text>
          </LinearGradient>
        </TouchableOpacity>
      </ScrollView>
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
    marginTop: 18,
    marginBottom: 10,
    marginLeft: 18,
  },
  headerTitle: {
    color: '#fff',
    fontSize: 20,
    fontFamily: 'Comfortaa-Bold',
    marginLeft: 12,
  },
  groupImgWrap: {
    alignItems: 'center',
    marginBottom: 18,
    marginTop: 2,
  },
  groupImgCircle: {
    width: 74,
    height: 74,
    borderRadius: 37,
    backgroundColor: '#2D264B',
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
  },
  groupImgEditBtn: {
    position: 'absolute',
    bottom: 0,
    right: 0,
    backgroundColor: '#A084E8',
    borderRadius: 12,
    padding: 4,
    borderWidth: 2,
    borderColor: '#fff',
  },
  inputLabel: {
    color: '#B0A9C7',
    fontSize: 14,
    fontFamily: 'Comfortaa-Bold',
    marginLeft: 22,
    marginBottom: 4,
    marginTop: 2,
  },
  input: {
    backgroundColor: '#2D264B',
    borderRadius: 10,
    color: '#fff',
    fontSize: 15,
    fontFamily: 'Comfortaa-Regular',
    paddingHorizontal: 16,
    paddingVertical: 12,
    marginHorizontal: 16,
    marginBottom: 10,
  },
  inputMultiline: {
    minHeight: 60,
    textAlignVertical: 'top',
  },
  dropdown: {
    backgroundColor: '#2D264B',
    borderRadius: 10,
    marginHorizontal: 16,
    marginBottom: 10,
    paddingVertical: 4,
    zIndex: 10,
  },
  dropdownItem: {
    paddingVertical: 10,
    paddingHorizontal: 16,
  },
  dropdownItemText: {
    color: '#fff',
    fontSize: 15,
    fontFamily: 'Comfortaa-Regular',
  },
  privacyRow: {
    flexDirection: 'row',
    marginHorizontal: 16,
    marginBottom: 10,
    gap: 10,
  },
  privacyBtn: {
    flex: 1,
    backgroundColor: '#2D264B',
    borderRadius: 10,
    padding: 12,
    marginRight: 8,
  },
  privacyBtnActive: {
    backgroundColor: '#A084E8',
  },
  privacyBtnText: {
    color: '#B0A9C7',
    fontSize: 15,
    fontFamily: 'Comfortaa-Bold',
    marginBottom: 2,
  },
  privacyBtnTextActive: {
    color: '#fff',
  },
  privacyDesc: {
    color: '#fff',
    fontSize: 12,
    fontFamily: 'Comfortaa-Regular',
  },
  contactRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#2D264B',
    borderRadius: 10,
    marginHorizontal: 16,
    marginBottom: 8,
    paddingVertical: 8,
    paddingHorizontal: 10,
  },
  contactAvatar: {
    width: 36,
    height: 36,
    borderRadius: 18,
    marginRight: 12,
    borderWidth: 2,
    borderColor: '#A084E8',
  },
  contactName: {
    color: '#fff',
    fontSize: 15,
    fontFamily: 'Comfortaa-Bold',
    flex: 1,
  },
  contactCheck: {
    width: 24,
    height: 24,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: '#B0A9C7',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'transparent',
  },
  contactCheckActive: {
    backgroundColor: '#A084E8',
    borderColor: '#A084E8',
  },
  createBtn: {
    marginHorizontal: 16,
    marginBottom: 32,
    marginTop: 8,
    borderRadius: 12,
    overflow: 'hidden',
  },
  createBtnGradient: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 16,
    borderRadius: 12,
  },
  createBtnText: {
    color: '#fff',
    fontSize: 16,
    fontFamily: 'Comfortaa-Bold',
  },
});

export default CreateGroups;
