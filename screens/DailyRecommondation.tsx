import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  TouchableOpacity,
  Image,
  ActivityIndicator,
  Platform,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { BlurView } from 'expo-blur';
import { Ionicons, MaterialCommunityIcons, AntDesign } from '@expo/vector-icons';
import TopHeader from '../components/TopHeader';
import {CircleFade} from 'react-native-animated-spinkit'

// Types
interface Recommendation {
  id: number;
  name: string;
  age: number;
  location: string;
  avatar: any;
  status: string;
  bio: string;
  tags: string[];
  aiInsights: string;
  aiScore: number;
  aiScoreLabel: string;
  aiScoreType: string;
}

interface RecommendationCardProps {
  user: Recommendation;
  onReject: () => void;
  onLike: () => void;
}

// Mock API fetch function (replace with real API call)
const fetchRecommendations = async (): Promise<Recommendation[]> => {
  // Simulate network delay
  await new Promise((res) => setTimeout(res, 800));
  return [
    {
      id: 1,
      name: 'Noah Hersworth',
      age: 29,
      location: 'New York',
      avatar: require('../assets/ghibli_placeholder.webp'),
      status: 'NEW MATCH',
      bio: 'Product designer at a fintech startup. Loves climbing, psychology, and jazz music. Looking to connect with creative minds.',
      tags: ['Design', 'Climbing', 'Music'],
      aiInsights: 'Based on your interests, you both love creative problem-solving and music. Could be a strong foundation!',
      aiScore: 94,
      aiScoreLabel: 'AI Score',
      aiScoreType: 'Compatibility',
    },
    {
      id: 2,
      name: 'James Wilson',
      age: 28,
      location: 'Brooklyn',
      avatar: require('../assets/ghibli_placeholder.webp'),
      status: 'NEW MATCH',
      bio: 'Analyst, aspiring writer, and music lover. Enjoys board games, running, and deep conversations.',
      tags: ['Writing', 'Running', 'Cooking'],
      aiInsights: 'You both enjoy writing and value deep, meaningful conversations. Strong compatibility detected.',
      aiScore: 82,
      aiScoreLabel: 'AI Score',
      aiScoreType: 'Compatibility',
    },
  ];
};

const RecommendationCard: React.FC<RecommendationCardProps> = ({ user, onReject, onLike }) => (
  <BlurView intensity={30} tint="dark" style={styles.cardContainer}>
    {/* Header */}
    <View style={styles.cardHeader}>
      <View style={{ flexDirection: 'row', alignItems: 'center' }}>
        <Image source={user.avatar} style={styles.avatar} />
        <View style={{ marginLeft: 10 }}>
          <Text style={styles.nameText}>{user.name}, {user.age}</Text>
          <Text style={styles.locationText}>{user.location}</Text>
        </View>
      </View>
      <View style={styles.statusBadge}>
        <Text style={styles.statusBadgeText}>{user.status}</Text>
      </View>
    </View>
    {/* Bio */}
    <Text style={styles.bioText}>{user.bio}</Text>
    {/* Tags */}
    <View style={styles.tagsRow}>
      {user.tags.map((tag: string) => (
        <View key={tag} style={styles.tagChip}>
          <Text style={styles.tagText}>{tag}</Text>
        </View>
      ))}
    </View>
    {/* AI Score */}
    <View style={styles.scoreRow}>
      <Text style={styles.scoreLabel}>{user.aiScoreLabel}</Text>
      <View style={styles.scoreBarBg}>
        <LinearGradient
          colors={['#D1B3FF', '#9A5DEB', '#6A1B9A']}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 0 }}
          style={[styles.scoreBar, { width: `${user.aiScore}%` }]}
        />
      </View>
      <Text style={styles.scorePercent}>{user.aiScore}%</Text>
    </View>
    {/* AI Insights */}
    <View style={styles.aiInsightsBox}>
      <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 4 }}>
        <MaterialCommunityIcons name="robot-excited-outline" size={18} color="#BCA4F7" />
        <Text style={styles.aiInsightsTitle}>AI Insights</Text>
      </View>
      <Text style={styles.aiInsightsText}>{user.aiInsights}</Text>
    </View>
    {/* Actions */}
    <View style={styles.actionRow}>
      <TouchableOpacity style={styles.rejectBtn} onPress={onReject}>
        <AntDesign name="close" size={28} color="#FF5A5F" />
      </TouchableOpacity>
      <TouchableOpacity style={styles.likeBtn} onPress={onLike}>
        <AntDesign name="hearto" size={28} color="#BCA4F7" />
      </TouchableOpacity>
    </View>
  </BlurView>
);

const DailyRecommendations: React.FC = () => {
  const [loading, setLoading] = useState<boolean>(true);
  const [recommendations, setRecommendations] = useState<Recommendation[]>([]);
  const [date] = useState<string>('Monday, Jun 24');
  const [newMatches] = useState<number>(2);

  useEffect(() => {
    fetchRecommendations().then((data) => {
      setRecommendations(data);
      setLoading(false);
    });
  }, []);

  const handleReject = (id: number) => {
    setRecommendations((prev) => prev.filter((u) => u.id !== id));
  };
  const handleLike = (id: number) => {
    setRecommendations((prev) => prev.filter((u) => u.id !== id));
  };

  return (
    <LinearGradient
      colors={['#101442', '#101442', '#101442']}
      style={styles.gradientBg}
    >
      <SafeAreaView style={{ flex: 1 }}>
        {/* Header */}
       <TopHeader text='Daily Recommondations'/>
        {/* Date and new matches */}
        <View style={styles.dateRow}>
          <Text style={styles.dateText}>{date}</Text>
          <Text style={styles.newMatchesText}>{newMatches} new matches today</Text>
        </View>
        {/* Recommendations List */}
        {loading ? (
          <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
            <CircleFade size={40} color="#BCA4F7" />
          </View>
        ) : (
          <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
            {recommendations.map((user) => (
              <RecommendationCard
                key={user.id}
                user={user}
                onReject={() => handleReject(user.id)}
                onLike={() => handleLike(user.id)}
              />
            ))}
            <TouchableOpacity style={styles.seeMoreBtn}>
              <Text style={styles.seeMoreText}>See more</Text>
            </TouchableOpacity>
          </ScrollView>
        )}
      </SafeAreaView>
    </LinearGradient>
  );
};

const styles = StyleSheet.create({
  gradientBg: {
    flex: 1,
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 18,
    paddingTop: Platform.OS === 'ios' ? 8 : 18,
    paddingBottom: 8,
  },
  headerIconBtn: {
    padding: 6,
    borderRadius: 8,
  },
  headerTitle: {
    color: '#fff',
    fontSize: 18,
    fontFamily: 'title_font',
    fontWeight: 'bold',
    letterSpacing: 0.5,
  },
  dateRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 18,
    marginBottom: 8,
    paddingVertical:12,
    borderTopWidth:0.5,
    borderBottomWidth:0.5,
    borderColor:"#006CAFB2"
  },
  dateText: {
    color: '#BCA4F7',
    fontSize: 15,
    fontFamily: 'primary_font',
  },
  newMatchesText: {
    color: '#fff',
    fontSize: 13,
    fontFamily: 'primary_font',
    backgroundColor: 'rgba(188,164,247,0.13)',
    paddingHorizontal: 10,
    paddingVertical: 3,
    borderRadius: 10,
    overflow: 'hidden',
  },
  scrollContent: {
    paddingHorizontal: 12,
    paddingBottom: 30,
  },
  cardContainer: {
    backgroundColor: 'rgba(51, 36, 65, 0.7)',
    borderRadius: 18,
    marginBottom: 18,
    padding: 18,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 5 },
    shadowOpacity: 0.12,
    shadowRadius: 10,
    elevation: 2,
  },
  cardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  avatar: {
    width: 48,
    height: 48,
    borderRadius: 24,
    borderWidth: 2,
    borderColor: '#BCA4F7',
  },
  nameText: {
    color: '#fff',
    fontSize: 16,
    fontFamily: 'title_font',
    fontWeight: 'bold',
  },
  locationText: {
    color: '#BCA4F7',
    fontSize: 13,
    fontFamily: 'primary_font',
    marginTop: 2,
  },
  statusBadge: {
    backgroundColor: 'rgba(188,164,247,0.13)',
    borderRadius: 8,
    paddingHorizontal: 10,
    paddingVertical: 3,
    alignSelf: 'flex-start',
  },
  statusBadgeText: {
    color: '#BCA4F7',
    fontSize: 12,
    fontFamily: 'primary_font',
    fontWeight: 'bold',
  },
  bioText: {
    color: '#fff',
    fontSize: 14,
    fontFamily: 'primary_font',
    marginBottom: 8,
    marginTop: 2,
  },
  tagsRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginBottom: 8,
  },
  tagChip: {
    borderRadius: 15,
    paddingHorizontal: 10,
    paddingVertical: 3,
    marginRight: 6,
    marginBottom: 4,
    borderWidth:0.5,
    borderColor:'#7B42FF'
  },
  tagText: {
    color: '#fff',
    fontSize: 13,
    fontFamily: 'primary_font',
  },
  scoreRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
    gap: 8,
  },
  scoreLabel: {
    color: '#fff',
    fontSize: 13,
    fontFamily: 'primary_font',
    marginRight: 6,
  },
  scoreBarBg: {
    flex: 1,
    height: 7,
    backgroundColor: '#2F104C',
    borderRadius: 4,
    overflow: 'hidden',
    marginHorizontal: 6,
  },
  scoreBar: {
    height: '100%',
    borderRadius: 4,
  },
  scorePercent: {
    color: '#fff',
    fontSize: 13,
    fontFamily: 'primary_font',
    fontWeight: 'bold',
    marginLeft: 4,
  },
  aiInsightsBox: {
    backgroundColor: 'rgba(255,255,255,0.04)',
    borderRadius: 12,
    padding: 10,
    marginBottom: 10,
  },
  aiInsightsTitle: {
    color: '#BCA4F7',
    fontSize: 14,
    fontFamily: 'title_font',
    fontWeight: 'bold',
    marginLeft: 6,
  },
  aiInsightsText: {
    color: '#fff',
    fontSize: 13,
    fontFamily: 'primary_font',
    marginLeft: 2,
  },
  actionRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 30,
    marginTop: 2,
  },
  rejectBtn: {
    backgroundColor: 'rgba(255,90,95,0.08)',
    borderRadius: 12,
    padding: 10,
  },
  likeBtn: {
    backgroundColor: 'rgba(188,164,247,0.08)',
    borderRadius: 12,
    padding: 10,
  },
  seeMoreBtn: {
    alignSelf: 'center',
    marginTop: 8,
    backgroundColor: 'rgba(255,255,255,0.04)',
    borderRadius: 10,
    paddingHorizontal: 24,
    paddingVertical: 10,
  },
  seeMoreText: {
    color: '#BCA4F7',
    fontSize: 15,
    fontFamily: 'title_font',
    fontWeight: 'bold',
    letterSpacing: 0.5,
  },
});

export default DailyRecommendations;
