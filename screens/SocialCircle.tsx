// components/SocialCircle.tsx
import React, { useRef, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  TouchableOpacity,
  ScrollView,
  Platform,
  StatusBar,
  Animated,
  Dimensions,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import SearchBar from '../components/searchBar'
import { BlurView } from "expo-blur";
import CustomButton from '../components/customButton';

const { width } = Dimensions.get('window');
const TAB_TITLES = ['All', 'Family', 'Friends', 'Mentors'];

interface StoryProps {
  position: string;
  message: string;
}

const Story: React.FC<StoryProps> = ({ position, message }) => (
  <View style={[styles.storyContainer, styles[`position${position}`]]}>
    <View style={styles.storyWrapper}>
      <TouchableOpacity style={styles.storyButton}>
        <View style={styles.placeholderImage} />
      </TouchableOpacity>
      <Text style={styles.storyMessage}>{message}</Text>
    </View>
  </View>
);

const GlassmorphicBox: React.FC<{
  title: string;
  description: string;
  icon: string;
}> = ({ title, description, icon }) => (
  <View style={styles.glassBox}>
    <BlurView
      style={StyleSheet.absoluteFillObject}
      intensity={20}
      tint="dark"
    />
    <View style={styles.glassContent}>
      <View style={styles.iconContainer}>
        <Ionicons name={icon} size={32} color="#fff" />
      </View>
      <Text style={styles.glassTitle}>{title}</Text>
      <Text style={styles.glassDescription}>{description}</Text>
    </View>
  </View>
);

const SocialCircle: React.FC = () => {
  const [activeTab, setActiveTab] = useState(0);
  const [tabLayouts, setTabLayouts] = useState({});
  const indicatorLeft = useRef(new Animated.Value(0)).current;
  const indicatorWidth = useRef(new Animated.Value(0)).current;

  const handleTabPress = (index) => {
    setActiveTab(index);
    const layout = tabLayouts[index];
    if (layout) {
      Animated.parallel([
        Animated.timing(indicatorLeft, {
          toValue: layout.x,
          duration: 200,
          useNativeDriver: false,
        }),
        Animated.timing(indicatorWidth, {
          toValue: layout.width,
          duration: 200,
          useNativeDriver: false,
        }),
      ]).start();
    }
  };

  const handleLayout = (event, index) => {
    const { x, width } = event.nativeEvent.layout;
    setTabLayouts(prev => {
      const newLayouts = { ...prev, [index]: { x, width } };
      if (Object.keys(newLayouts).length === TAB_TITLES.length) {
        const current = newLayouts[activeTab];
        indicatorLeft.setValue(current.x);
        indicatorWidth.setValue(current.width);
      }
      return newLayouts;
    });
  };

  const stories = [
    { position: 'topLeft', message: 'Ready for our trip?' },
    { position: 'topRight', message: 'Got the tickets' },
    { position: 'center', message: 'Lunch Tomorrow?' },
    { position: 'bottomLeft', message: 'Thank you!' },
    { position: 'right', message: 'Got the tickets' },
    { position: 'bottomRight', message: 'Call me when free' },
    { position: 'top', message: 'Hi' },
  ];

  return (
    <SafeAreaView style={styles.container}>
      <LinearGradient
        colors={['#1D0E2F', '#252154', '#2F104C']}
        start={{ x: 0.6, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={StyleSheet.absoluteFillObject}
      />
      <StatusBar barStyle="light-content" />

      <ScrollView 
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity style={styles.backButton}>
            <Ionicons name="arrow-back" size={24} color="#fff" />
          </TouchableOpacity>
          <SearchBar 
            containerStyle={styles.searchBarContainer}
            placeholder="Search..."
          />
          <TouchableOpacity style={styles.notificationButton}>
            <Ionicons name="notifications-outline" size={24} color="#fff" />
          </TouchableOpacity>
        </View>
        <View style={styles.tabContainer}>
          {TAB_TITLES.map((title, index) => (
            <TouchableOpacity
              key={title}
              onLayout={(e) => handleLayout(e, index)}
              onPress={() => handleTabPress(index)}
              style={styles.tab}
            >
              <Text style={[
                styles.tabText,
                activeTab === index && styles.activeTabText
              ]}>
                {title}
              </Text>
            </TouchableOpacity>
          ))}
          <Animated.View style={[
            styles.tabIndicator,
            {
              left: indicatorLeft,
              width: indicatorWidth,
            }
          ]} />
        </View>
        <View style={styles.titleContainer}>
          <View style={styles.titleWrapper}>
            <Text style={styles.title}>Social Circle</Text>
            <Ionicons name="sparkles" size={20} color="#fff" />
          </View>
        </View>



        <View style={styles.storiesContainer}>
          <View style={styles.outerCircle} />
          <View style={styles.innerCircle} />
          {stories.map((story, index) => (
            <Story key={index} {...story} />
          ))}
        </View>

        <View style={styles.recentContainer}>
  <View style={styles.recentContent}>
    <View style={styles.recentHeader}>
      <Ionicons name="time-outline" size={24} color="#fff" />
      <Text style={styles.recentTitle}>Recent</Text>
    </View>
    <Text style={styles.recentDescription}>
      Pick up where you left off, continue meaningful discussions.
    </Text>
    <View style={styles.recentList}>
      <View style={styles.recentItem}>
        <Text style={styles.recentName}>Mark</Text>
        <Text style={styles.recentTime}>now</Text>
      </View>
      <View style={styles.recentItem}>
        <Text style={styles.recentName}>Maya</Text>
        <Text style={styles.recentTime}>1 min ago</Text>
      </View>
    </View>
  </View>
  <CustomButton 
    title="View More" 
    style={styles.viewMoreButtonStyle}
  />
</View>

        <View style={styles.featuresContainer}>
          <GlassmorphicBox
            title="Chat Analytics"
            description="Track engagement and sentiment in your conversations"
            icon="analytics-outline"
          />
          <GlassmorphicBox
            title="AI Chats"
            description="Smart, personalized conversations with AI"
            icon="chatbubbles-outline"
          />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'transparent',
  },
  scrollContent: {
    flexGrow: 1,
    paddingTop: Platform.OS === 'android' ? StatusBar.currentHeight : 0,

    paddingBottom: 80, // Increased to account for bottom tab
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    paddingTop: 8,
  },
  backButton: {
    width: 40,
    height: 40,
    borderRadius: 10,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.2)',
  },
  notificationButton: {
    width: 40,
    height: 40,
    borderRadius: 10,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.2)',
  },
  titleContainer: {
    paddingHorizontal: 20,
    paddingTop: 20,
    alignItems: 'center',
  },
  titleWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  title: {
    fontSize: 24,
    fontWeight: '600',
    color: '#fff',
    fontFamily: 'title_font',
  },
  searchBarContainer: {
    flex: 1,
    marginHorizontal: 12,
  },
  tabContainer: {
    flexDirection: 'row',
    marginTop: 20,
    paddingHorizontal: 20,
    position: 'relative',
  },
  tab: {
    paddingHorizontal: 16,
    paddingVertical: 8,
  },
  tabText: {
    color: '#9B9B9B',
    fontSize: 16,
    fontFamily: 'title_font',
  },
  activeTabText: {
    color: '#fff',
  },
  tabIndicator: {
    position: 'absolute',
    bottom: 0,
    height: 2,
    backgroundColor: '#fff',
  },
  storiesContainer: {
    height: 480,
    position: 'relative',
    marginVertical: 0, // Remove vertical margin
    marginBottom: -20, // Reduce space between stories and recent
    alignItems: 'center',
    justifyContent: 'center',
  },
  outerCircle: {
    position: 'absolute',
    width: 340,
    height: 340,
    borderRadius: 170,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.2)',
    top: '50%',
    left: '50%',
    transform: [{ translateX: -170 }, { translateY: -170 }],
  },
  innerCircle: {
    position: 'absolute',
    width: 240,
    height: 240,
    borderRadius: 120,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.2)',
    top: '50%',
    left: '50%',
    transform: [{ translateX: -120 }, { translateY: -120 }],
  },
  storyContainer: {
    position: 'absolute',
    width: 70,
    height: 100,
  },
  storyWrapper: {
    alignItems: 'center',
  },
  storyButton: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: '#332441',
    marginBottom: 8,
  },
  placeholderImage: {
    width: '100%',
    height: '100%',
    borderRadius: 30,
    backgroundColor: '#463E4D',
  },
  storyMessage: {
    color: '#fff',
    fontSize: 12,
    textAlign: 'center',
    position: 'absolute',
    top: 70,
    width: 100,
  },
  positiontopLeft: {
    top: '15%',
    left: '15%',
  },
  positiontopRight: {
    top: '15%',
    right: '15%',
  },
  positioncenter: {
    top: '50%',
    left: '50%',
    transform: [{ translateX: -35 }, { translateY: -50 }],
  },
  positionbottomLeft: {
    bottom: '15%',
    left: '15%',
  },
  positionbottomRight: {
    bottom: '15%',
    right: '15%',
  },
  positionright: {
    top: '50%',
    right: '5%',
    transform: [{ translateY: -50 }],
  },
  positiontop: {
    top: '5%',
    left: '50%',
    transform: [{ translateX: -35 }],
  },
  recentContainer: {
    margin: 16,
    marginTop: 0, // Remove top margin to bring it closer to stories
    padding: 16,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.2)',
  },
  recentContent: {
    marginBottom: 16,
  },
  recentHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  recentTitle: {
    fontSize: 20,
    fontWeight: '600',
    color: '#fff',
    marginLeft: 8,
    fontFamily: 'title_font',
  },
  recentDescription: {
    color: '#9B9B9B',
    fontSize: 14,
    marginBottom: 16,
    fontFamily: 'title_font',
  },
  recentList: {
    marginBottom: 16,
  },
  recentItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(255, 255, 255, 0.1)',
  },
  recentName: {
    color: '#fff',
    fontSize: 16,
    fontFamily: 'title_font',
  },
  recentTime: {
    color: '#9B9B9B',
    fontSize: 14,
    fontFamily: 'title_font',
  },
  viewMoreButtonStyle: {
    alignSelf: 'flex-end',
    marginTop: 8,
  },
  featuresContainer: {
    flexDirection: 'row',
    gap: 16,
    paddingHorizontal: 20,
    marginTop: 16, // Add top margin
    marginBottom: 20, // Increase bottom margin for bottom tab
  },
  glassBox: {
    flex: 1,
    height: 180,
    borderRadius: 16,
    overflow: 'hidden',
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.2)',
  },
  glassContent: {
    padding: 16,
    height: '100%',
    justifyContent: 'center',
    alignItems: 'center',
  },
  iconContainer: {
    marginBottom: 8,
    alignItems: 'center',
  },
  glassTitle: {
    color: '#fff',
    fontSize: 16, // Reduced from 18
    fontWeight: '600',
    marginBottom: 8,
    fontFamily: 'title_font',
    textAlign: 'center',
    paddingHorizontal: 4,
  },
  glassDescription: {
    color: '#9B9B9B',
    fontSize: 12, // Reduced from 14
    lineHeight: 16, // Reduced from 20
    fontFamily: 'title_font',
    textAlign: 'center',
    paddingHorizontal: 4,
    maxWidth: '100%',
  },
});

export default SocialCircle;