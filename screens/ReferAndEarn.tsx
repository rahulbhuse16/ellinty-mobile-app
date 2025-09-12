import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Share,
  Alert,
  Platform,
  Dimensions,
  SafeAreaView,
  Clipboard
} from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { AntDesign, FontAwesome, MaterialCommunityIcons } from "@expo/vector-icons";
import TopHeader from "../components/TopHeader";

const { width } = Dimensions.get("window");

const ReferralScreen: React.FC = () => {
  const [count] = useState<number>(24);
  const [referralCode] = useState<string>("Friends2025");
  const [copied, setCopied] = useState<boolean>(false);

  const copyToClipboard = async () => {
    try {
      await Clipboard.setStringAsync(referralCode);
      setCopied(true);
      if (Platform.OS === "android") {
        // small quick feedback on Android
        Alert.alert("Copied", "Referral code copied to clipboard");
      } else {
        Alert.alert("Copied", "Referral code copied to clipboard");
      }
      setTimeout(() => setCopied(false), 1500);
    } catch (err) {
      Alert.alert("Error", "Could not copy code",);
    }
  };

  const shareCode = async () => {
    try {
      await Share.share({
        message: `Use my referral code ${referralCode} to sign up and get rewards!`,
        title: "Join using my referral",
      });
    } catch (err) {
      Alert.alert("Error", "Could not open share dialog");
    }
  };

  return (
    <LinearGradient
      colors={["#0b1020", "#2a1740", "#4b1b7b"]}
      style={styles.container}
    >
      <SafeAreaView style={{ flex: 1 }}>
        {/* Header */}
        <TopHeader text="Refer And Earn"/>
        {/* Title */}
        <Text style={styles.title}>
          Refer your friends and{"\n"}family, & win exciting prizes!
        </Text>

        {/* Big metric card */}
        <View style={styles.metricWrap}>
          <LinearGradient
            colors={["rgba(255,255,255,0.03)", "rgba(255,255,255,0.01)"]}
            style={styles.metricCard}
          >
            <Text style={styles.metricNumber}>{count}</Text>
            <Text style={styles.metricLabel}>Total Referrals</Text>
          </LinearGradient>
        </View>

        {/* Referral code area */}
        <View style={styles.referralArea}>
          <Text style={styles.referralLabel}>Your Referral's Code</Text>

          <View style={styles.codeRow}>
            <View style={styles.codeBox}>
              <Text style={styles.codeText}>{referralCode}</Text>
            </View>

            <TouchableOpacity onPress={copyToClipboard} activeOpacity={0.85}>
              <LinearGradient
                colors={["#FF2DAB", "#065AD7"]}
                start={[0, 0]}
                end={[1, 1]}
                style={styles.copyBtn}
              >
                <Text style={styles.copyBtnText}>{copied ? "Copied" : "Copy"}</Text>
              </LinearGradient>
            </TouchableOpacity>
          </View>

          <TouchableOpacity style={styles.copyHintRow} activeOpacity={0.8} onPress={copyToClipboard}>
            <MaterialCommunityIcons name="content-copy" size={14} color="#9fa3b2" />
            <Text style={styles.copyHintText}>  Copy your referral</Text>
          </TouchableOpacity>
        </View>

        {/* Invite card */}
        <View style={styles.inviteCard}>
          <Text style={styles.inviteTitle}>Invite Your friends & Family</Text>

          <Text style={styles.inviteText}>
            Your friends get joining bonus on their first purchase and you will get exciting prizes when they join.
          </Text>

          <TouchableOpacity onPress={shareCode} activeOpacity={0.9}>
            <LinearGradient
              colors={["#7B61FF", "#FF2DAB"]}
              start={[0, 0]}
              end={[1, 1]}
              style={styles.shareBtn}
            >
              <Text style={styles.shareBtnText}>Share your Code</Text>
            </LinearGradient>
          </TouchableOpacity>

          <View style={styles.socialRow}>
            <TouchableOpacity onPress={shareCode} style={styles.socialIcon}>
              <FontAwesome name="whatsapp" size={18} color="#fff" />
            </TouchableOpacity>
            <TouchableOpacity onPress={shareCode} style={styles.socialIcon}>
              <AntDesign name="message1" size={18} color="#fff" />
            </TouchableOpacity>
            <TouchableOpacity onPress={shareCode} style={styles.socialIcon}>
              <FontAwesome name="envelope" size={16} color="#fff" />
            </TouchableOpacity>
            <TouchableOpacity onPress={shareCode} style={styles.socialIcon}>
              <FontAwesome name="facebook" size={16} color="#fff" />
            </TouchableOpacity>
          </View>
        </View>

        <View style={{ height: 30 }} />
      </SafeAreaView>
    </LinearGradient>
  );
};

export default ReferralScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  headerRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 18,
    marginTop: 6,
  },
  iconBtn: {
    width: 40,
    height: 40,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "rgba(255,255,255,0.04)",
  },
  logoText: {
    color: "#FFF",
    fontWeight: "700",
    fontSize: 16,
  },
  title: {
    color: "#E6E9F2",
    fontSize: 18,
    textAlign: "center",
    marginTop: 18,
    lineHeight: 26,
    fontWeight: "600",
    paddingHorizontal: 30,
  },
  metricWrap: {
    alignItems: "center",
    marginTop: 22,
  },
  metricCard: {
    width: Math.min(width - 60, 320),
    height: 120,
    borderRadius: 16,
    alignItems: "center",
    justifyContent: "center",
    shadowColor: "#000",
    shadowOpacity: 0.25,
    shadowRadius: 12,
    elevation: 6,
    padding: 8,
    backgroundColor: "rgba(255,255,255,0.02)",
  },
  metricNumber: {
    color: "#FFFFFF",
    fontSize: 42,
    fontWeight: "800",
  },
  metricLabel: {
    color: "#BFC6E0",
    fontSize: 12,
    marginTop: 6,
    backgroundColor: "rgba(0,0,0,0)",
  },
  referralArea: {
    marginTop: 26,
    paddingHorizontal: 22,
  },
  referralLabel: {
    color: "#D7DFF6",
    fontSize: 14,
    marginBottom: 12,
    fontWeight: "600",
  },
  codeRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  codeBox: {
    flex: 1,
    marginRight: 12,
    backgroundColor: "rgba(255,255,255,0.03)",
    paddingVertical: 14,
    paddingHorizontal: 16,
    borderRadius: 12,
  },
  codeText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "700",
  },
  copyBtn: {
    minWidth: 90,
    paddingHorizontal: 14,
    paddingVertical: 12,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
    shadowColor: "#000",
    shadowOpacity: 0.18,
    shadowRadius: 8,
    elevation: 3,
  },
  copyBtnText: {
    color: "#fff",
    fontWeight: "700",
  },
  copyHintRow: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 10,
  },
  copyHintText: {
    color: "#9fa3b2",
    fontSize: 13,
  },
  inviteCard: {
    marginTop: 24,
    marginHorizontal: 18,
    borderRadius: 18,
    padding: 16,
    backgroundColor: "rgba(255,255,255,0.03)",
    shadowColor: "#000",
    shadowOpacity: 0.18,
    shadowRadius: 10,
    elevation: 4,
  },
  inviteTitle: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "700",
  },
  inviteText: {
    color: "#c6cbe2",
    marginTop: 10,
    lineHeight: 18,
    fontSize: 13,
  },
  shareBtn: {
    marginTop: 16,
    paddingVertical: 12,
    borderRadius: 12,
    alignItems: "center",
  },
  shareBtnText: {
    color: "#fff",
    fontWeight: "800",
    fontSize: 15,
  },
  socialRow: {
    flexDirection: "row",
    marginTop: 12,
    justifyContent: "flex-start",
  },
  socialIcon: {
    width: 44,
    height: 36,
    borderRadius: 10,
    marginRight: 10,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "rgba(255,255,255,0.03)",
  },
});

