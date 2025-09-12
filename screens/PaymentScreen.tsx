import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  TouchableOpacity,
  TextInput,
  Platform,
  ScrollView,
  KeyboardAvoidingView,
  Alert,
  ActivityIndicator,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons, MaterialIcons, FontAwesome, FontAwesome5 } from '@expo/vector-icons';

interface PlanOption {
  id: 'yearly' | 'monthly';
  label: string;
  price: string;
  subLabel?: string;
  discount?: string;
  isActive: boolean;
}

const plans: PlanOption[] = [
  {
    id: 'yearly',
    label: 'Yearly',
    price: '$500/year',
    subLabel: '-16%',
    discount: '$500/year',
    isActive: true,
  },
  {
    id: 'monthly',
    label: 'Monthly',
    price: '$120/month',
    isActive: false,
  },
];

const cities = ['Los Franscisco', 'New York', 'London', 'Berlin'];

const PaymentScreen: React.FC = () => {
  const [selectedPlan, setSelectedPlan] = useState<'yearly' | 'monthly'>('yearly');
  const [paymentMethod, setPaymentMethod] = useState<'card' | 'bank'>('card');
  const [cardNumber, setCardNumber] = useState('');
  const [expiry, setExpiry] = useState('');
  const [cvc, setCvc] = useState('');
  const [city, setCity] = useState(cities[0]);
  const [postal, setPostal] = useState('');
  const [discountCode, setDiscountCode] = useState('NEWMEMBER');
  const [discountApplied, setDiscountApplied] = useState(true);
  const [showCityDropdown, setShowCityDropdown] = useState(false);
  const [loading, setLoading] = useState(false);

  // Pricing logic
  const price = selectedPlan === 'yearly' ? 500 : 120;
  const discount = discountApplied ? (selectedPlan === 'yearly' ? 4 : 0) : 0;
  const total = price - discount;

  // Dummy payment API call
  const handleUpgrade = async () => {
    setLoading(true);
    try {
      // Simulate network delay
      await new Promise((res) => setTimeout(res, 1500));
      // Simulate success
      setLoading(false);
      Alert.alert('Success', 'Your payment was successful!');
      // TODO: Replace with real API call
    } catch (e) {
      setLoading(false);
      Alert.alert('Error', 'Payment failed. Please try again.');
    }
  };

  return (
    <LinearGradient colors={["#1D0E2F", "#252154", "#2F104C"]} style={styles.gradientBg}>
      <SafeAreaView style={{ flex: 1 }}>
        <KeyboardAvoidingView
          style={{ flex: 1 }}
          behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        >
          <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
            {/* Header */}
            <View style={styles.headerRow}>
              <TouchableOpacity style={styles.headerIconBtn}>
                <Ionicons name="arrow-back" size={24} color="#fff" />
              </TouchableOpacity>
              <Text style={styles.headerTitle}>Payment Page</Text>
              <View style={{ width: 32 }} />
            </View>
            {/* Plan Selection */}
            <Text style={styles.sectionLabel}>Choose your plan</Text>
            <View style={styles.planToggleRow}>
              {plans.map((plan) => (
                <TouchableOpacity
                  key={plan.id}
                  style={[styles.planToggleBtn, selectedPlan === plan.id && styles.planToggleBtnActive]}
                  onPress={() => setSelectedPlan(plan.id)}
                  activeOpacity={0.85}
                >
                  <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                    <View style={[styles.radioOuter, selectedPlan === plan.id && styles.radioOuterActive]}>
                      {selectedPlan === plan.id && <View style={styles.radioInner} />}
                    </View>
                    <Text style={styles.planToggleText}>{plan.label}</Text>
                    {plan.subLabel && selectedPlan === plan.id && (
                      <View style={styles.discountBadge}>
                        <Text style={styles.discountBadgeText}>{plan.subLabel}</Text>
                      </View>
                    )}
                  </View>
                  <Text style={styles.planTogglePrice}>{plan.price}</Text>
                </TouchableOpacity>
              ))}
            </View>
            {/* Payment Method */}
            <View style={styles.paymentMethodRow}>
              <TouchableOpacity
                style={[styles.paymentMethodBtn, paymentMethod === 'card' && styles.paymentMethodBtnActive]}
                onPress={() => setPaymentMethod('card')}
              >
                <Ionicons name="card" size={20} color={paymentMethod === 'card' ? '#fff' : '#BCA4F7'} />
                <Text style={[styles.paymentMethodText, paymentMethod === 'card' && styles.paymentMethodTextActive]}>Card</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={[styles.paymentMethodBtn, paymentMethod === 'bank' && styles.paymentMethodBtnActive]}
                onPress={() => setPaymentMethod('bank')}
              >
                <MaterialIcons name="account-balance" size={20} color={paymentMethod === 'bank' ? '#fff' : '#BCA4F7'} />
                <Text style={[styles.paymentMethodText, paymentMethod === 'bank' && styles.paymentMethodTextActive]}>Bank Transfer</Text>
              </TouchableOpacity>
            </View>
            {/* Card Details */}
            <Text style={styles.sectionLabel}>Credit card details</Text>
            <View style={styles.cardInputRow}>
              <TextInput
                style={styles.cardInput}
                placeholder="0000 0000 0000 0000"
                placeholderTextColor="#847C8D"
                keyboardType="number-pad"
                value={cardNumber}
                onChangeText={setCardNumber}
                maxLength={19}
              />
              <View style={styles.cardIconsRow}>
                <FontAwesome name="cc-visa" size={22} color="#fff" style={{ marginRight: 6 }} />
                <FontAwesome name="cc-mastercard" size={22} color="#fff" style={{ marginRight: 6 }} />
                <FontAwesome5 name="cc-amex" size={22} color="#fff" />
              </View>
            </View>
            <View style={styles.cardDetailsRow}>
              <TextInput
                style={[styles.cardInput, { flex: 1, marginRight: 8 }]}
                placeholder="MM / YYYY"
                placeholderTextColor="#847C8D"
                value={expiry}
                onChangeText={setExpiry}
                maxLength={7}
              />
              <TextInput
                style={[styles.cardInput, { flex: 1 }]}
                placeholder="CVC"
                placeholderTextColor="#847C8D"
                value={cvc}
                onChangeText={setCvc}
                maxLength={4}
                secureTextEntry
              />
              <Ionicons name="lock-closed-outline" size={20} color="#BCA4F7" style={{ marginLeft: 8, alignSelf: 'center' }} />
            </View>
            <Text style={styles.cardInfoText}>
              By providing your card information, you allow us to charge your card for future payments in accordance with their terms.
            </Text>
            {/* Billing Address */}
            <Text style={styles.sectionLabel}>Billing address</Text>
            <TouchableOpacity
              style={styles.dropdown}
              onPress={() => setShowCityDropdown((prev) => !prev)}
              activeOpacity={0.85}
            >
              <Text style={styles.dropdownText}>{city}</Text>
              <Ionicons name={showCityDropdown ? 'chevron-up' : 'chevron-down'} size={18} color="#BCA4F7" />
            </TouchableOpacity>
            {showCityDropdown && (
              <View style={styles.dropdownList}>
                {cities.map((c) => (
                  <TouchableOpacity
                    key={c}
                    style={styles.dropdownItem}
                    onPress={() => {
                      setCity(c);
                      setShowCityDropdown(false);
                    }}
                  >
                    <Text style={styles.dropdownText}>{c}</Text>
                  </TouchableOpacity>
                ))}
              </View>
            )}
            <TextInput
              style={styles.input}
              placeholder="Postal code"
              placeholderTextColor="#847C8D"
              value={postal}
              onChangeText={setPostal}
              keyboardType="default"
            />
            {/* Discount Code */}
            <View style={styles.discountRow}>
              <Text style={styles.sectionLabel}>Discount code</Text>
              {discountApplied && (
                <TouchableOpacity onPress={() => { setDiscountApplied(false); setDiscountCode(''); }}>
                  <Text style={styles.cancelText}>cancel</Text>
                </TouchableOpacity>
              )}
            </View>
            <View style={styles.discountCodeBox}>
              <TextInput
                style={styles.discountInput}
                placeholder="Enter code"
                placeholderTextColor="#847C8D"
                value={discountCode}
                onChangeText={setDiscountCode}
                editable={!discountApplied}
              />
              {discountApplied && (
                <Ionicons name="checkmark-circle" size={22} color="#BCA4F7" style={{ marginLeft: 8 }} />
              )}
            </View>
            {/* Price Breakdown */}
            <View style={styles.priceRow}>
              <Text style={styles.priceLabel}>Price</Text>
              <Text style={styles.priceValue}>${price}</Text>
            </View>
            <View style={styles.priceRow}>
              <Text style={styles.priceLabel}>Discount</Text>
              <Text style={styles.priceValue}>-${discount}</Text>
            </View>
            <View style={styles.priceRow}>
              <Text style={styles.priceLabelBold}>Total due</Text>
              <Text style={styles.priceValueBold}>${total}</Text>
            </View>
            {/* Upgrade Button */}
            <TouchableOpacity style={styles.upgradeBtn} onPress={handleUpgrade} disabled={loading}>
              {loading ? (
                <ActivityIndicator color="#1D0E2F" />
              ) : (
                <Text style={styles.upgradeBtnText}>Upgrade to Premium</Text>
              )}
            </TouchableOpacity>
          </ScrollView>
        </KeyboardAvoidingView>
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
  sectionLabel: {
    color: '#fff',
    fontSize: 15,
    fontFamily: 'primary_font',
    marginBottom: 6,
    marginTop: 16,
  },
  planToggleRow: {
    flexDirection: 'row',
    gap: 16,
    marginBottom: 10,
  },
  planToggleBtn: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: 'rgba(255,255,255,0.04)',
    borderRadius: 12,
    paddingVertical: 14,
    paddingHorizontal: 16,
    marginRight: 8,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.08)',
  },
  planToggleBtnActive: {
    borderColor: '#BCA4F7',
    backgroundColor: 'rgba(188,164,247,0.13)',
  },
  planToggleText: {
    color: '#fff',
    fontSize: 15,
    fontFamily: 'primary_font',
    marginLeft: 8,
    marginRight: 2,
  },
  planTogglePrice: {
    color: '#fff',
    fontSize: 15,
    fontFamily: 'primary_font',
    fontWeight: 'bold',
  },
  radioOuter: {
    width: 18,
    height: 18,
    borderRadius: 9,
    borderWidth: 2,
    borderColor: '#BCA4F7',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 6,
  },
  radioOuterActive: {
    borderColor: '#fff',
  },
  radioInner: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: '#fff',
  },
  discountBadge: {
    backgroundColor: '#BCA4F7',
    borderRadius: 8,
    paddingHorizontal: 6,
    paddingVertical: 2,
    marginLeft: 8,
  },
  discountBadgeText: {
    color: '#1D0E2F',
    fontSize: 12,
    fontFamily: 'primary_font',
    fontWeight: 'bold',
  },
  paymentMethodRow: {
    flexDirection: 'row',
    gap: 12,
    marginTop: 16,
    marginBottom: 10,
  },
  paymentMethodBtn: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(255,255,255,0.04)',
    borderRadius: 10,
    paddingVertical: 12,
    marginRight: 8,
  },
  paymentMethodBtnActive: {
    backgroundColor: '#BCA4F7',
  },
  paymentMethodText: {
    color: '#BCA4F7',
    fontSize: 15,
    fontFamily: 'primary_font',
    marginLeft: 8,
  },
  paymentMethodTextActive: {
    color: '#fff',
    fontWeight: 'bold',
  },
  cardInputRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255,255,255,0.04)',
    borderRadius: 10,
    paddingHorizontal: 10,
    marginBottom: 8,
  },
  cardInput: {
    flex: 1,
    color: '#fff',
    fontSize: 16,
    fontFamily: 'primary_font',
    paddingVertical: 12,
    backgroundColor: 'transparent',
    borderWidth: 0,
  },
  cardIconsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginLeft: 8,
  },
  cardDetailsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255,255,255,0.04)',
    borderRadius: 10,
    paddingHorizontal: 10,
    marginBottom: 8,
  },
  cardInfoText: {
    color: '#847C8D',
    fontSize: 12,
    fontFamily: 'primary_font',
    marginBottom: 10,
    marginTop: 2,
  },
  dropdown: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: 'rgba(255,255,255,0.04)',
    borderRadius: 10,
    paddingVertical: 12,
    paddingHorizontal: 14,
    marginBottom: 8,
  },
  dropdownText: {
    color: '#fff',
    fontSize: 15,
    fontFamily: 'primary_font',
  },
  dropdownList: {
    backgroundColor: 'rgba(255,255,255,0.08)',
    borderRadius: 10,
    marginBottom: 8,
    marginTop: -8,
    zIndex: 10,
  },
  dropdownItem: {
    paddingVertical: 12,
    paddingHorizontal: 14,
  },
  input: {
    backgroundColor: 'rgba(255,255,255,0.04)',
    borderRadius: 10,
    color: '#fff',
    fontSize: 15,
    fontFamily: 'primary_font',
    paddingVertical: 12,
    paddingHorizontal: 14,
    marginBottom: 8,
  },
  discountRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 16,
    marginBottom: 2,
  },
  cancelText: {
    color: '#BCA4F7',
    fontSize: 14,
    fontFamily: 'primary_font',
    fontWeight: 'bold',
  },
  discountCodeBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255,255,255,0.04)',
    borderRadius: 10,
    paddingHorizontal: 14,
    marginBottom: 8,
  },
  discountInput: {
    flex: 1,
    color: '#fff',
    fontSize: 15,
    fontFamily: 'primary_font',
    paddingVertical: 12,
    backgroundColor: 'transparent',
    borderWidth: 0,
  },
  priceRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 2,
    marginTop: 2,
  },
  priceLabel: {
    color: '#fff',
    fontSize: 15,
    fontFamily: 'primary_font',
  },
  priceValue: {
    color: '#fff',
    fontSize: 15,
    fontFamily: 'primary_font',
  },
  priceLabelBold: {
    color: '#fff',
    fontSize: 16,
    fontFamily: 'title_font',
    fontWeight: 'bold',
  },
  priceValueBold: {
    color: '#BCA4F7',
    fontSize: 18,
    fontFamily: 'title_font',
    fontWeight: 'bold',
  },
  upgradeBtn: {
    backgroundColor: '#BCA4F7',
    borderRadius: 12,
    paddingVertical: 16,
    alignItems: 'center',
    marginTop: 18,
    marginBottom: 20,
  },
  upgradeBtnText: {
    color: '#1D0E2F',
    fontSize: 17,
    fontFamily: 'title_font',
    fontWeight: 'bold',
    letterSpacing: 0.5,
  },
});

export default PaymentScreen;
