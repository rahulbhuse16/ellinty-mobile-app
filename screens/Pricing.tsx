import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  TouchableOpacity,
  Platform,
  ActivityIndicator,
  ScrollView,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { BlurView } from 'expo-blur';
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { CircleFade } from 'react-native-animated-spinkit';

// Types
interface Plan {
  id: string;
  name: string;
  description: string;
  price: string;
  features: string[];
  gradient: string[];
}

// Mock API fetch function (replace with real API call)
const fetchPlans = async (): Promise<Plan[]> => {
  await new Promise((res) => setTimeout(res, 600));
  return [
    {
      id: 'basic',
      name: 'Basic Plan',
      description: 'For Starters',
      price: '$100',
      features: ['Lorem ipsum', 'Lorem ipsum', 'Lorem ipsum'],
      gradient: ['#7F53AC', '#647DEE'],
    },
    {
      id: 'standard',
      name: 'Standard Plan',
      description: 'For Regulars',
      price: '$300',
      features: ['Lorem ipsum', 'Lorem ipsum', 'Lorem ipsum'],
      gradient: ['#FF5858', '#FB5895'],
    },
    {
      id: 'premium',
      name: 'Premium Plan',
      description: 'For Growing Connections',
      price: '$500',
      features: ['Lorem ipsum', 'Lorem ipsum', 'Lorem ipsum'],
      gradient: ['#F857A6', '#FF5858'],
    },
  ];
};

const Pricing: React.FC = () => {
  const [plans, setPlans] = useState<Plan[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [selected, setSelected] = useState<string | null>(null);

  useEffect(() => {
    fetchPlans().then((data) => {
      setPlans(data);
      setLoading(false);
    });
  }, []);

  const selectedPlan = plans.find((p) => p.id === selected);

  return (
    <LinearGradient colors={["#7F53AC", "#647DEE", "#F857A6"]} style={styles.gradientBg}>
      <SafeAreaView style={{ flex: 1 }}>
        {/* Header */}
        <View style={styles.headerRow}>
          <TouchableOpacity style={styles.headerIconBtn}>
            <Ionicons name="arrow-back" size={24} color="#fff" />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Pricing Page</Text>
          <View style={{ width: 32 }} />
        </View>
        {/* Plans List */}
        {loading ? (
          <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
            <CircleFade color="#fff" />
          </View>
        ) : (
          <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
            {plans.map((plan) => (
              <TouchableOpacity
                key={plan.id}
                style={styles.planBtnWrap}
                activeOpacity={0.9}
                onPress={() => setSelected(plan.id === selected ? null : plan.id)}
              >
                <LinearGradient
                  colors={plan.gradient as any}
                  start={{ x: 0, y: 0 }}
                  end={{ x: 1, y: 1 }}
                  style={[
                    styles.planBtn,
                    selected === plan.id && styles.planBtnSelected,
                  ]}
                >
                  <Text style={styles.planBtnText}>{plan.name}</Text>
                  {selected === plan.id && (
                    <Ionicons name="checkmark-circle" size={22} color="#fff" style={{ marginLeft: 8 }} />
                  )}
                </LinearGradient>
              </TouchableOpacity>
            ))}
            {/* Plan Details Modal/Card */}
            {selectedPlan && (
              <BlurView intensity={40} tint="dark" style={styles.detailCardWrap}>
                <LinearGradient
                  colors={selectedPlan.gradient as any}
                  start={{ x: 0, y: 0 }}
                  end={{ x: 1, y: 1 }}
                  style={styles.detailCardBg}
                >
                  <View style={styles.detailCardHeader}>
                    <MaterialCommunityIcons name="layers-outline" size={28} color="#fff" />
                    <TouchableOpacity onPress={() => setSelected(null)}>
                      <Ionicons name="close" size={24} color="#fff" />
                    </TouchableOpacity>
                  </View>
                  <Text style={styles.detailPlanName}>{selectedPlan.name}</Text>
                  <Text style={styles.detailPlanDesc}>{selectedPlan.description}</Text>
                  <Text style={styles.detailPlanPrice}>{selectedPlan.price}</Text>
                  <View style={styles.detailFeatures}>
                    {selectedPlan.features.map((f, i) => (
                      <View key={i} style={styles.detailFeatureRow}>
                        <Ionicons name="checkmark" size={16} color="#fff" style={{ marginRight: 8 }} />
                        <Text style={styles.detailFeatureText}>{f}</Text>
                      </View>
                    ))}
                  </View>
                  <TouchableOpacity style={styles.getStartedBtn}>
                    <Text style={styles.getStartedText}>Get Started</Text>
                  </TouchableOpacity>
                </LinearGradient>
              </BlurView>
            )}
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
  scrollContent: {
    paddingHorizontal: 10,
    paddingBottom: 30,
    paddingTop: 10,
  },
  planBtnWrap: {
    marginBottom: 16,
    borderRadius: 16,
    overflow: 'hidden',
  },
  planBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 22,
    paddingHorizontal: 22,
    borderRadius: 16,
    backgroundColor: 'rgba(255,255,255,0.08)',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 5 },
    shadowOpacity: 0.10,
    shadowRadius: 10,
    elevation: 2,
  },
  planBtnSelected: {
    borderWidth: 2,
    borderColor: '#fff',
  },
  planBtnText: {
    color: '#fff',
    fontSize: 17,
    fontFamily: 'title_font',
    fontWeight: 'bold',
    letterSpacing: 0.5,
  },
  detailCardWrap: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    marginHorizontal: 0,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    overflow: 'hidden',
    zIndex: 10,
    minHeight: 320,
    paddingHorizontal: 0,
    paddingBottom: 0,
  },
  detailCardBg: {
    flex: 1,
    padding: 24,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    minHeight: 320,
    justifyContent: 'flex-start',
  },
  detailCardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 10,
  },
  detailPlanName: {
    color: '#fff',
    fontSize: 20,
    fontFamily: 'title_font',
    fontWeight: 'bold',
    marginBottom: 2,
  },
  detailPlanDesc: {
    color: '#fff',
    fontSize: 15,
    fontFamily: 'primary_font',
    marginBottom: 8,
  },
  detailPlanPrice: {
    color: '#fff',
    fontSize: 32,
    fontFamily: 'title_font',
    fontWeight: 'bold',
    marginBottom: 10,
  },
  detailFeatures: {
    marginBottom: 18,
  },
  detailFeatureRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 6,
  },
  detailFeatureText: {
    color: '#fff',
    fontSize: 15,
    fontFamily: 'primary_font',
  },
  getStartedBtn: {
    backgroundColor: '#fff',
    borderRadius: 12,
    paddingVertical: 14,
    alignItems: 'center',
    marginTop: 8,
  },
  getStartedText: {
    color: '#7F53AC',
    fontSize: 17,
    fontFamily: 'title_font',
    fontWeight: 'bold',
    letterSpacing: 0.5,
  },
});

export default Pricing;
