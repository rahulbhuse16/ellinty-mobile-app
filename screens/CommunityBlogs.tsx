import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  TextInput,
  TouchableOpacity,
  FlatList,
  Image,
  Alert,
  Platform,
  ActivityIndicator,
} from 'react-native';
import { Ionicons, Feather, MaterialIcons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';

const TABS = ['Latest', 'Popular', 'Trending'];

// Placeholder API for demo
const BLOGS_API = 'https://jsonplaceholder.typicode.com/posts?_limit=10';
const USERS_API = 'https://jsonplaceholder.typicode.com/users';

interface Blog {
  userId: number;
  id: number;
  title: string;
  body: string;
}
interface User {
  id: number;
  name: string;
}

export default function CommunityBlogs() {
  const [search, setSearch] = useState('');
  const [activeTab, setActiveTab] = useState(TABS[0]);
  const [blogs, setBlogs] = useState<Blog[]>([]);
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);
  const [showing, setShowing] = useState(5);

  // Fetch blogs and users
  useEffect(() => {
    setLoading(true);
    Promise.all([
      fetch(`${BLOGS_API}&_page=${page}`).then((res) => res.json()),
      fetch(USERS_API).then((res) => res.json()),
    ]).then(([blogData, userData]) => {
      setBlogs(blogData);
      setUsers(userData);
      setLoading(false);
    });
  }, [page]);

  // Get author info
  const getAuthor = (userId: number): User | {} => users.find((u) => u.id === userId) || {};

  // Simulate filter/sort
  const handleFilter = () => Alert.alert('Filter', 'Show filter modal here.');
  const handleSort = () => Alert.alert('Sort', 'Show sort modal here.');

  // Show more
  const handleShowMore = () => setShowing((s) => s + 5);

  // Filtered and searched blogs
  const filteredBlogs = blogs
    .filter((b) =>
      b.title.toLowerCase().includes(search.toLowerCase()) ||
      b.body.toLowerCase().includes(search.toLowerCase())
    )
    .slice(0, showing);

  // Blog card
  const renderBlog = ({ item }: { item: Blog }) => {
    const author = getAuthor(item.userId) as User;
    return (
      <View style={styles.blogCard}>
        <View style={{ flex: 1 }}>
          <View style={styles.blogHeaderRow}>
            <Image
              source={require('../assets/ghibli_placeholder.webp')}
              style={styles.authorAvatar}
            />
            <View style={{ marginLeft: 8 }}>
              <Text style={styles.authorName}>{author?.name || 'John Anderson'}</Text>
              <Text style={styles.blogTime}>2 min ago</Text>
            </View>
          </View>
          <Text style={styles.blogTitle} numberOfLines={1}>{item.title}</Text>
          <Text style={styles.blogSnippet} numberOfLines={2}>{item.body}</Text>
          <View style={styles.blogStatsRow}>
            <Feather name="eye" size={15} color="#B0B8D1" style={{ marginRight: 4 }} />
            <Text style={styles.blogStat}>1.2k</Text>
            <Feather name="message-circle" size={15} color="#B0B8D1" style={{ marginLeft: 12, marginRight: 4 }} />
            <Text style={styles.blogStat}>24</Text>
            <Feather name="heart" size={15} color="#B0B8D1" style={{ marginLeft: 12, marginRight: 4 }} />
            <Text style={styles.blogStat}>120</Text>
          </View>
        </View>
        <Image
          source={require('../assets/ghibli_placeholder.webp')}
          style={styles.blogImage}
        />
      </View>
    );
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <LinearGradient
        colors={["#1D0E2F", "#252154", "#2F104C"]}
        style={styles.gradientBg}
      >
        {/* Header */}
        <View style={styles.headerRow}>
          <TouchableOpacity style={styles.headerIconBtn}>
            <Ionicons name="arrow-back" size={24} color="#fff" />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Community Blogs</Text>
          <View style={{ width: 32 }} />
        </View>
        {/* Search bar */}
        <View style={styles.searchRow}>
          <Ionicons name="search" size={18} color="#B0B8D1" style={{ marginLeft: 8 }} />
          <TextInput
            style={styles.searchInput}
            placeholder="Search articles, topics"
            placeholderTextColor="#B0B8D1"
            value={search}
            onChangeText={setSearch}
          />
        </View>
        {/* Filter/Sort Row */}
        <View style={styles.filterRow}>
          <TouchableOpacity style={styles.filterBtn} onPress={handleFilter}>
            <Feather name="filter" size={16} color="#B0B8D1" style={{ marginRight: 6 }} />
            <Text style={styles.filterText}>Filter by author</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.sortBtn} onPress={handleSort}>
            <Text style={styles.sortText}>Sort by Newest</Text>
            <Feather name="chevron-down" size={16} color="#B0B8D1" style={{ marginLeft: 4 }} />
          </TouchableOpacity>
        </View>
        {/* Tabs */}
        <View style={styles.tabsRow}>
          {TABS.map((tab) => (
            <TouchableOpacity
              key={tab}
              style={[styles.tabBtn, activeTab === tab && styles.tabBtnActive]}
              onPress={() => setActiveTab(tab)}
            >
              <Text style={[styles.tabText, activeTab === tab && styles.tabTextActive]}>{tab}</Text>
            </TouchableOpacity>
          ))}
        </View>
        {/* Blog List */}
        {loading ? (
          <ActivityIndicator size="large" color="#BCA4F7" style={{ marginTop: 40 }} />
        ) : (
          <FlatList
            data={filteredBlogs}
            keyExtractor={(item) => String(item.id)}
            renderItem={renderBlog}
            contentContainerStyle={styles.blogsList}
            showsVerticalScrollIndicator={false}
            ListFooterComponent={
              filteredBlogs.length < blogs.length ? (
                <TouchableOpacity style={styles.showMoreBtn} onPress={handleShowMore}>
                  <Text style={styles.showMoreText}>See more</Text>
                </TouchableOpacity>
              ) : null
            }
          />
        )}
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
  searchRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255,255,255,0.04)',
    borderRadius: 14,
    marginHorizontal: 18,
    marginBottom: 10,
    paddingHorizontal: 8,
    paddingVertical: 4,
  },
  searchInput: {
    flex: 1,
    color: '#fff',
    fontSize: 15,
    fontFamily: 'primary_font',
    marginLeft: 8,
    paddingVertical: 4,
  },
  filterRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginHorizontal: 18,
    marginBottom: 8,
  },
  filterBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255,255,255,0.04)',
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 6,
  },
  filterText: {
    color: '#B0B8D1',
    fontSize: 14,
    fontFamily: 'primary_font',
  },
  sortBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255,255,255,0.04)',
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 6,
  },
  sortText: {
    color: '#B0B8D1',
    fontSize: 14,
    fontFamily: 'primary_font',
  },
  tabsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginHorizontal: 18,
    marginBottom: 8,
  },
  tabBtn: {
    paddingHorizontal: 16,
    paddingVertical: 7,
    borderRadius: 16,
    backgroundColor: 'rgba(255,255,255,0.06)',
    marginRight: 10,
  },
  tabBtnActive: {
    backgroundColor: '#6C3EF5',
  },
  tabText: {
    color: '#B0B8D1',
    fontSize: 15,
    fontWeight: '600',
    fontFamily: 'primary_font',
  },
  tabTextActive: {
    color: '#fff',
  },
  blogsList: {
    paddingHorizontal: 10,
    paddingBottom: 16,
  },
  blogCard: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    backgroundColor: 'rgba(255,255,255,0.04)',
    borderRadius: 16,
    padding: 14,
    marginBottom: 12,
    minHeight: 120,
  },
  blogHeaderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 4,
  },
  authorAvatar: {
    width: 32,
    height: 32,
    borderRadius: 16,
    borderWidth: 2,
    borderColor: '#6C3EF5',
  },
  authorName: {
    color: '#fff',
    fontSize: 14,
    fontWeight: '600',
    fontFamily: 'primary_font',
  },
  blogTime: {
    color: '#B0B8D1',
    fontSize: 12,
    fontFamily: 'secondary_font',
  },
  blogTitle: {
    color: '#fff',
    fontSize: 15,
    fontWeight: 'bold',
    fontFamily: 'primary_font',
    marginBottom: 2,
    marginTop: 2,
  },
  blogSnippet: {
    color: '#B0B8D1',
    fontSize: 14,
    fontFamily: 'primary_font',
    marginBottom: 8,
  },
  blogStatsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 2,
  },
  blogStat: {
    color: '#B0B8D1',
    fontSize: 13,
    fontFamily: 'primary_font',
  },
  blogImage: {
    width: 70,
    height: 70,
    borderRadius: 12,
    marginLeft: 12,
    marginTop: 2,
    resizeMode: 'cover',
  },
  showMoreBtn: {
    alignSelf: 'center',
    marginTop: 8,
    backgroundColor: 'rgba(255,255,255,0.04)',
    borderRadius: 12,
    paddingHorizontal: 24,
    paddingVertical: 10,
  },
  showMoreText: {
    color: '#6C3EF5',
    fontWeight: 'bold',
    fontSize: 15,
    fontFamily: 'primary_font',
  },
});
