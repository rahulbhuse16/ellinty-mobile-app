import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Image,
  SafeAreaView,
  StatusBar,
  Platform,
  ScrollView,
  Dimensions,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { BlurView } from 'expo-blur';

const { width } = Dimensions.get('window');

// Replace the mock API function with a real API call
const fetchTimerStyles = async () => {
  const API_URL = 'https://your-api.com/timer-styles';
  const response = await fetch(API_URL, {
    // headers: { 'Authorization': 'Bearer YOUR_TOKEN' },
  });
  if (!response.ok) throw new Error('Failed to fetch timer styles');
  return await response.json(); // Should return TimerStyle[]
};

interface TimerStyle {
  id: string;
  label: string;
  images: string[];
}

const TimerStyleScreen = ({ navigation }: any) => {
  const [stylesList, setStylesList] = useState<TimerStyle[]>([]);
  const [selected, setSelected] = useState<string>('classic');
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [applying, setApplying] = useState<boolean>(false);
  const [applyError, setApplyError] = useState<string | null>(null);

  useEffect(() => {
    setLoading(true);
    fetchTimerStyles()
      .then((data) => {
        setStylesList(data);
        setLoading(false);
      })
      .catch((err) => {
        setError('Failed to load timer styles');
        setLoading(false);
      });
  }, []);

  const handleSelect = (id: string) => setSelected(id);

  const handleApply = async () => {
    setApplying(true);
    setApplyError(null);
    try {
      const API_URL = 'https://your-api.com/timer-style';
      const response = await fetch(API_URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          // 'Authorization': 'Bearer YOUR_TOKEN',
        },
        body: JSON.stringify({ styleId: selected }),
      });
      if (!response.ok) throw new Error('Failed to apply timer style');
      // Optionally show a success message or navigate back
      if (navigation && navigation.goBack) navigation.goBack();
    } catch (e) {
      setApplyError('Failed to apply timer style');
    }
    setApplying(false);
  };

  const renderImages = (images: string[], isMain: boolean) => (
    <View style={{ flexDirection: 'row', gap: 8 }}>
      {images.map((img, idx) => (
        <Image
          key={img + idx}
          source={{ uri: img }}
          style={isMain ? styles.mainImage : styles.subImage}
          resizeMode="cover"
        />
      ))}
    </View>
  );

  return (
    <LinearGradient colors={["#1D0E2F", "#252154", "#2F104C"]} style={styles.gradientBg}>
      <SafeAreaView style={{ flex: 1 }}>
        <StatusBar barStyle="light-content" />
        <View style={styles.headerRow}>
          <TouchableOpacity style={styles.backBtn}>
            <Ionicons name="chevron-back" size={24} color="#fff" />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Timer Style</Text>
          <View style={{ width: 32 }} />
        </View>
        <ScrollView contentContainerStyle={{ paddingBottom: 32 }} showsVerticalScrollIndicator={false}>
          <Text style={styles.title}>Select your timer style</Text>
          <Text style={styles.subtitle}>Choose your preffered timer appearance</Text>

          {/* Main Card (Selected) */}
          {stylesList.length > 0 && (
            <TouchableOpacity
              activeOpacity={0.95}
              style={[styles.card, { borderColor: selected === stylesList[0].id ? '#A084F7' : 'transparent', borderWidth: selected === stylesList[0].id ? 2 : 0 }]}
              onPress={() => handleSelect(stylesList[0].id)}
            >
              <View style={styles.cardHeaderRow}>
                <Text style={styles.cardTitle}>{stylesList[0].label}</Text>
                {selected === stylesList[0].id && (
                  <Ionicons name="checkmark-circle" size={22} color="#A084F7" />
                )}
              </View>
              {renderImages(stylesList[0].images, true)}
            </TouchableOpacity>
          )}

          {/* Other Styles */}
          <View style={styles.gridRow}>
            {stylesList.slice(1).map((style) => (
              <TouchableOpacity
                key={style.id}
                style={[styles.gridCard, { borderColor: selected === style.id ? '#A084F7' : 'transparent', borderWidth: selected === style.id ? 2 : 0 }]}
                activeOpacity={0.92}
                onPress={() => handleSelect(style.id)}
              >
                {renderImages(style.images, false)}
                <Text style={styles.gridCardTitle}>{style.label}</Text>
                {selected === style.id && (
                  <Ionicons name="checkmark-circle" size={18} color="#A084F7" style={{ position: 'absolute', top: 8, right: 8 }} />
                )}
              </TouchableOpacity>
            ))}
          </View>
        </ScrollView>
        <View style={styles.bottomBtnWrapper}>
          <BlurView intensity={20} tint="dark" style={styles.bottomBtnBlur}>
            <TouchableOpacity style={styles.bottomBtn} activeOpacity={0.85} onPress={handleApply} disabled={applying}>
              <Text style={styles.bottomBtnText}>{applying ? 'Applying...' : 'Apply selected style'}</Text>
            </TouchableOpacity>
            {applyError && <Text style={{ color: 'red', textAlign: 'center', marginTop: 4 }}>{applyError}</Text>}
          </BlurView>
        </View>
      </SafeAreaView>
    </LinearGradient>
  );
};

const CARD_WIDTH = width - 40;
const GRID_CARD_WIDTH = (width - 56) / 2;

const styles = StyleSheet.create({
  gradientBg: {
    flex: 1,
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingTop: Platform.OS === 'android' ? 18 : 8,
    marginBottom: 2,
  },
  backBtn: {
    width: 32,
    height: 32,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(255,255,255,0.08)',
  },
  headerTitle: {
    color: '#fff',
    fontSize: 20,
    fontFamily: 'title_font',
    fontWeight: 'bold',
    textAlign: 'center',
  },
  title: {
    color: '#fff',
    fontSize: 18,
    fontFamily: 'title_font',
    fontWeight: 'bold',
    marginLeft: 20,
    marginTop: 18,
    marginBottom: 2,
  },
  subtitle: {
    color: '#BCA4F7',
    fontSize: 14,
    fontFamily: 'secondary_font',
    marginLeft: 20,
    marginBottom: 18,
  },
  card: {
    width: CARD_WIDTH,
    alignSelf: 'center',
    backgroundColor: 'rgba(255,255,255,0.10)',
    borderRadius: 18,
    marginBottom: 18,
    padding: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.10,
    shadowRadius: 8,
    borderWidth: 0,
  },
  cardHeaderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 10,
  },
  cardTitle: {
    color: '#fff',
    fontSize: 16,
    fontFamily: 'title_font',
    fontWeight: 'bold',
  },
  mainImage: {
    width: CARD_WIDTH - 32,
    height: 110,
    borderRadius: 12,
    marginRight: 8,
    marginBottom: 2,
  },
  gridRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    marginHorizontal: 12,
    gap: 8,
  },
  gridCard: {
    width: GRID_CARD_WIDTH,
    backgroundColor: 'rgba(255,255,255,0.10)',
    borderRadius: 16,
    marginBottom: 14,
    padding: 10,
    alignItems: 'center',
    position: 'relative',
    borderWidth: 0,
  },
  subImage: {
    width: GRID_CARD_WIDTH - 20,
    height: 60,
    borderRadius: 10,
    marginBottom: 8,
  },
  gridCardTitle: {
    color: '#fff',
    fontSize: 14,
    fontFamily: 'title_font',
    fontWeight: 'bold',
    marginTop: 2,
    marginBottom: 2,
    textAlign: 'center',
  },
  bottomBtnWrapper: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 18,
    alignItems: 'center',
    zIndex: 10,
  },
  bottomBtnBlur: {
    width: '92%',
    borderRadius: 16,
    overflow: 'hidden',
    alignSelf: 'center',
    backgroundColor: 'rgba(255,255,255,0.10)',
  },
  bottomBtn: {
    paddingVertical: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  bottomBtnText: {
    color: '#fff',
    fontSize: 17,
    fontFamily: 'title_font',
    fontWeight: 'bold',
  },
});

export default TimerStyleScreen;
