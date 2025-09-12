import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Image,
  Platform,
  ActivityIndicator,
  Dimensions,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import BottomTab from '../components/bottomTab';
import { Ionicons, MaterialIcons, MaterialCommunityIcons, FontAwesome6, FontAwesome5 } from '@expo/vector-icons';
import { SafeAreaView } from 'react-native-safe-area-context';
import HomeButton from '../components/HomeButton';
import { useNavigation } from '@react-navigation/native';

// Types
interface DashboardCard {
  id: string;
  title: string;
  icon: { type: 'Ionicons' | 'MaterialIcons' | 'MaterialCommunityIcons'; name: string };
  onPress: () => void;
  group: string;
}

const getIconComponent = (icon: DashboardCard['icon'], color: string, size: number) => {
  if (icon.type === 'Ionicons') return <Ionicons name={icon.name as any} size={size} color={color} />;
  if (icon.type === 'MaterialIcons') return <MaterialIcons name={icon.name as any} size={size} color={color} />;
  if (icon.type === 'MaterialCommunityIcons') return <MaterialCommunityIcons name={icon.name as any} size={size} color={color} />;
  return null;
};

// Mock API fetch function (replace with real API call)
const fetchDashboardCards = async (): Promise<DashboardCard[]> => {
  await new Promise((res) => setTimeout(res, 600));
  return [
    // Group 1
    {
      id: '1',
      title: 'Express play',
      icon: { type: 'Ionicons', name: 'flash-outline' }, onPress: () => {}, group: 'quick',
    },
    {
      id: '2',
      title: 'Prompt page (AI)',
      icon: { type: 'MaterialCommunityIcons', name: 'robot-excited-outline' }, onPress: () => {}, group: 'quick',
    },
    {
      id: '3',
      title: 'Do your Soundtrack',
      icon: { type: 'Ionicons', name: 'musical-notes-outline' }, onPress: () => {}, group: 'quick',
    },
    // Group 2
    {
      id: '4',
      title: 'Relationship Consultant',
      icon: { type: 'MaterialIcons', name: 'support-agent' }, onPress: () => {}, group: 'relationship',
    },
    {
      id: '5',
      title: 'Question Cards',
      icon: { type: 'Ionicons', name: 'albums-outline' }, onPress: () => {}, group: 'relationship',
    },
    {
      id: '6',
      title: 'Relationship System',
      icon: { type: 'MaterialCommunityIcons', name: 'account-group-outline' }, onPress: () => {}, group: 'relationship',
    },
    {
      id: '7',
      title: 'Relationship FAQ',
      icon: { type: 'Ionicons', name: 'help-circle-outline' }, onPress: () => {}, group: 'relationship',
    },
    // Group 3
    {
      id: '8',
      title: 'See your matches',
      icon: { type: 'Ionicons', name: 'heart-outline' }, onPress: () => {}, group: 'matches',
    },
    {
      id: '9',
      title: 'Messenger',
      icon: { type: 'Ionicons', name: 'chatbubble-ellipses-outline' }, onPress: () => {}, group: 'matches',
    },
    // Group 4
    {
      id: '10',
      title: 'Connection Games Suite',
      icon: { type: 'MaterialCommunityIcons', name: 'gamepad-variant-outline' }, onPress: () => {}, group: 'games',
    },
    {
      id: '11',
      title: 'Mass Connection Room',
      icon: { type: 'MaterialCommunityIcons', name: 'account-multiple-plus-outline' }, onPress: () => {}, group: 'games',
    },
    // Group 5
    {
      id: '12',
      title: 'Voice Journal',
      icon: { type: 'Ionicons', name: 'mic-outline' }, onPress: () => {}, group: 'journal',
    },
    {
      id: '13',
      title: 'Smart Journal',
      icon: { type: 'MaterialCommunityIcons', name: 'notebook-outline' }, onPress: () => {}, group: 'journal',
    },
    {
      id: '14',
      title: 'Group chat',
      icon: { type: 'Ionicons', name: 'people-outline' }, onPress: () => {}, group: 'journal',
    },
    {
      id: '15',
      title: 'AI coach or AI therapist',
      icon: { type: 'MaterialCommunityIcons', name: 'account-tie-voice-outline' }, onPress: () => {}, group: 'journal',
    },
    // Group 6
    {
      id: '16',
      title: 'My Scheduler',
      icon: { type: 'Ionicons', name: 'calendar-outline' }, onPress: () => {}, group: 'scheduler',
    },
  ];
};

const groupTitles: { [key: string]: string } = {
  quick: '',
  relationship: '',
  matches: 'Your Relationship Home',
  games: '',
  journal: '',
  scheduler: '',
};

const Home: React.FC<{ onLogoPress?: () => void }> = ({ onLogoPress }) => {
  const [cards, setCards] = useState<DashboardCard[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const navigation=useNavigation()
  const userName = 'Suraj';

  useEffect(() => {
    fetchDashboardCards().then((data) => {
      setCards(data);
      setLoading(false);
    });
  }, []);

  // Group cards by group
  const groupedCards: { [key: string]: DashboardCard[] } = cards.reduce((acc, card) => {
    if (!acc[card.group]) acc[card.group] = [];
    acc[card.group].push(card);
    return acc;
  }, {} as { [key: string]: DashboardCard[] });

  const onGoToProfile=()=>{
    navigation.navigate('DeepProfile')
  }


  const Line=()=>{
    return (
      <View style={{
        height:1,
        backgroundColor:"#D9D9D966",
        marginVertical:20
      }}>

      </View>
    )
  }

  return (
    <View  style={styles.gradientBg}>
      <SafeAreaView style={{ flex: 1 }}>
        {/* Header */}
        <View style={styles.headerRow}>
          <TouchableOpacity onPress={onLogoPress} activeOpacity={0.7} style={{ flexDirection: 'row', alignItems: 'center' }}>
            <Image source={require('../assets/logo.png')} style={styles.logo} />
            <Text style={styles.logoText}>Elinity</Text>
          </TouchableOpacity>
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10 }}>
            <TouchableOpacity style={styles.headerIconBtn}>
              <Ionicons name="search" size={22} color="#fff" />
            </TouchableOpacity>
            <TouchableOpacity onPress={onGoToProfile} style={styles.headerIconBtn}>
              <FontAwesome5 size={22} color={"#fff"} name={"user-circle"}/>
            </TouchableOpacity>
          </View>
        </View>
        {/* Greeting */}
        <View style={styles.greetingRow}>
          <Text style={styles.greetingText}>Hey <Text style={{ color: '#BCA4F7' }}>{userName}</Text>,</Text>
          <Text style={styles.greetingSubText}>What would you like to do?</Text>
        </View>
        {/* Cards by Section */}
        <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
          <View style={styles.flexRow}>
            <HomeButton
             icon={'people'}
             title='Explore your daily Recommendation'
             screen={'DailyRecommendations'}
            />
            <HomeButton
             title='Prompt your way to your people'
             key={'DailyRecommendations'}
             screen={'NLPSearch'}
            />

          </View>
           <HomeButton
             icon={'home'}
             title='Go to your Social Home'
             width={'100%'}
            />
            <Line/>
            <View style={styles.flexRow}>
            <HomeButton
             title={'Relationship Dashboard'}
             icon='people'
             screen={'RelationShipDashBoard'}
            />
            <HomeButton
             title='Question Cards'
             icon={'document-text'}
            />

          </View>
          <View style={styles.flexRow}>
            <HomeButton
             icon={'hand-left'}
             title='Relationship Coach'
             screen={'RelationShipCoaching'}
            />
            <HomeButton
             title='Relationship Pad'
             icon={'albums'}
            />

          </View>
           <HomeButton
             icon={'home-sharp'}
             title='Your Relationship Home'
             width={'100%'}
            />
           
            <View style={styles.flexRow}>
            <HomeButton
             title={'See Your Matches'}
             icon='people'
             screen={'Matches'}
            />
            <HomeButton
             title='Messages'
             icon={'logo-wechat'}
            />

          </View>
          <View style={styles.flexRow}>
            <HomeButton
             icon={'hand-left'}
             title='Connection Game Suite'
             screen={'ConnectionGameSuite'}
            />
            <HomeButton
             title='Other Connections Modes'
             icon={'albums'}
            />


          </View>
          <Line/>
          <View style={styles.flexRow}>
            <HomeButton
             icon={'logo-tableau'}
             title='Voice Journal'
             screen={'VoiceJournal'}
            />
            <HomeButton
             title='Smart Journal'
             icon={'journal'}
             screen={'AIJournal'}
            />

          </View>
          <View style={styles.flexRow}>
            <HomeButton
             icon={'chatbox'}
             title='EllintyAI Chat'
             screen={'ChatEllinty'}
            />
            <HomeButton
             title={'AI Coach or AI Therapists'}
             icon={'sparkles'}
             screen={'AICoach'}
            />

          </View>
           <HomeButton
             icon={'flower'}
             title='My Sanctuary'
             width={'100%'}
             screen={'PersonalSanctuary'}
            />
            
        </ScrollView>
      </SafeAreaView>
    </View>
  );
};

const styles = StyleSheet.create({
  gradientBg: {
    flex: 1,
    paddingVertical: 0,
    backgroundColor:"#141749"
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 18,
    paddingTop: Platform.OS === 'ios' ? 18 : 18,
    paddingBottom: 8,
  },
  logo: {
    width: 32,
    height: 32,
    resizeMode: 'contain',
    marginRight: 8,
  },
  logoText: {
    color: '#fff',
    fontSize: 20,
    fontFamily: 'title_font',
    fontWeight: 'bold',
    letterSpacing: 1.2,
  },
  headerIconBtn: {
    padding: 6,
    borderRadius: 8,
    backgroundColor: 'rgba(255,255,255,0.04)',
  },
  avatar: {
    width: 32,
    height: 32,
    borderRadius: 16,
    borderWidth: 2,
    borderColor: '#BCA4F7',
  },
  greetingRow: {
    paddingHorizontal: 18,
    marginBottom: 10,
    marginTop: 2,
  },
  greetingText: {
    color: '#fff',
    fontSize: 22,
    fontFamily: 'title_font',
    fontWeight: 'bold',
    marginBottom: 2,
  },
  greetingSubText: {
    color: '#847C8D',
    fontSize: 15,
    fontFamily: 'primary_font',
    marginBottom: 2,
  },
  scrollContent: {
    paddingHorizontal: 8,
    paddingBottom: 130,
    paddingTop: 2,
    gap:8
  },
  sectionContainer: {
    borderRadius: 22,
    padding: 12,
    marginBottom: 18,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.10,
    shadowRadius: 8,
  },
  sectionTitle: {
    color: '#BCA4F7',
    fontSize: 15,
    fontFamily: 'title_font',
    fontWeight: 'bold',
    marginBottom: 10,
    marginLeft: 4,
  },
  cardGridSection: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  gridCardWrap: {
    width: '48%',
    marginBottom: 16,
  },
  gridCard: {
    borderRadius: 18,
    minHeight: 90,
    paddingVertical: 18,
    paddingHorizontal: 10,
    alignItems: 'flex-start',
    justifyContent: 'center',
    borderWidth: 1.5,
    
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.10,
    shadowRadius: 8,
    elevation: 6,
    position: 'relative',
  },
  cardIconWrap: {
    width: 36,
    height: 36,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 8,
  },
  gridCardTitle: {
    color: '#fff',
    fontSize: 15,
    fontFamily: 'primary_font',
    fontWeight: '600',
    textAlign: 'left',
    marginBottom: 0,
    marginLeft: 0,
  },
  cardChevron: {
    position: 'absolute',
    top: 10,
    right: 10,
  },
  sectionHeaderCard: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 18,
    paddingVertical: 10,
    paddingHorizontal: 16,
    marginBottom: 18,
    marginTop: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.10,
    shadowRadius: 6,
    elevation: 4,
  },
  sectionHeaderIconWrap: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: '#6C3EF5',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 10,
  },
  sectionHeaderTitle: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
    flex: 1,
    fontFamily: 'title_font',
  },
  sectionHeaderChevronWrap: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: 'rgba(255,255,255,0.10)',
    alignItems: 'center',
    justifyContent: 'center',
    marginLeft: 8,
  },
  gridCardFigma: {
    backgroundColor: 'rgba(255,255,255,0.08)',
    borderRadius: 22,
    minHeight: 120,
    paddingVertical: 18,
    paddingHorizontal: 14,
    alignItems: 'flex-start',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.13,
    shadowRadius: 12,
    elevation: 8,
    position: 'relative',
  },
  cardIconFigmaWrap: {
    width: 38,
    height: 38,
    borderRadius: 12,
    backgroundColor: 'rgba(108,62,245,0.18)',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 12,
    marginTop: 2,
  },
  gridCardFigmaTitle: {
    color: '#fff',
    fontSize: 15,
    fontFamily: 'primary_font',
    fontWeight: '600',
    textAlign: 'left',
    marginBottom: 0,
    marginLeft: 0,
  },
  cardChevronFigmaWrap: {
    position: 'absolute',
    top: 12,
    right: 12,
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: 'rgba(255,255,255,0.10)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  flexRow:{
    flexDirection:"row",
    gap:4
  }
});

export default Home;
