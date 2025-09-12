import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  Image,
  ScrollView,
  ActivityIndicator,
} from "react-native";
import { Ionicons, Feather } from "@expo/vector-icons";
import { CircleFade } from "react-native-animated-spinkit";
import TopHeader from "../components/TopHeader";

// Mock API function
const fetchDashboardData = async () => {
  return new Promise((resolve) =>
    setTimeout(
      () =>
        resolve({
          session: "28th ongoing session",
          dailyIntention:
            "Today, I will focus on having one genuine and real talk, away from screens and free from distraction with people I care about.",
          reminder:
            "Your 6-month anniversary is coming up next week. Plan something special!",
          quote: {
            text: "The best and most beautiful things in the world cannot be seen or even touched - they must be felt with the heart.",
            author: "Helen Keller",
          },
          image: {
            url: "https://media.istockphoto.com/id/2198966747/photo/couple-closing-real-estate-contract-with-real-estate-agent.webp?a=1&b=1&s=612x612&w=0&k=20&c=MRupwwS_sR21cACmOIEPxd5ykbXbZsxLoc_oKUsaNhc=",
            caption:
              "Moments of safe togetherness build the strongest foundation.",
          },
          connectionPrompt:
            "Share a childhood memory that shaped who you are today. What did you learn? Why is it important to you? (Extra points for sharing your response in your partner’s Love Language).",
          gratitude: [
            "The way they remember the small details about you.",
            "Patience and the ability to listen during difficult conversations.",
            "Resilience and the ability to thrive during difficult times.",
          ],
          aiSuggestions:
            "Based on your relationship pattern, try a 7-min check-in tonight. Share one thing you appreciate about each other, and one picture taken recently that makes you smile.",
        }),
      900
    )
  );
};

const RelationShipDashBoard = () => {
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchDashboardData().then((d: any) => {
      setData(d);
      setLoading(false);
    });
  }, []);

  if (loading || !data) {
    return (
      <View
        style={[
          styles.container,
          { justifyContent: "center", alignItems: "center" },
        ]}
      >
        <CircleFade color="#A084E8" size={40} />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <TopHeader text="Relationship Dashboard" />
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Header */}

        {/* Dashboard Card */}
        <View style={styles.dashboardCard}>
          <Text style={styles.dashboardTitle}>Relationship dashboard</Text>
          <Text style={styles.dashboardSession}>{data.session}</Text>
        </View>
        {/* Daily Intention */}
        <View style={styles.sectionCard}>
          <View style={styles.sectionRow}>
            <Ionicons
              name="sparkles"
              size={18}
              color="#A084E8"
              style={{ marginRight: 8 }}
            />
            <Text style={styles.sectionTitle}>Daily Intention</Text>
          </View>
          <Text style={styles.sectionText}>{data.dailyIntention}</Text>
        </View>
        {/* Reminder */}
        <View style={styles.sectionCard}>
          <View style={styles.sectionRow}>
            <Ionicons
              name="notifications"
              size={18}
              color="#A084E8"
              style={{ marginRight: 8 }}
            />
            <Text style={styles.sectionTitle}>Reminder</Text>
          </View>
          <Text style={styles.sectionText}>{data.reminder}</Text>
        </View>
        {/* Quote of the day */}
        <View style={styles.sectionCard}>
          <View style={styles.sectionRow}>
            <Ionicons
              name="chatbox-ellipses"
              size={18}
              color="#A084E8"
              style={{ marginRight: 8 }}
            />
            <Text style={styles.sectionTitle}>Quote of the day</Text>
          </View>
          <Text style={styles.sectionText}>&quot;{data.quote.text}&quot;</Text>
          <Text style={styles.sectionAuthor}>- {data.quote.author}</Text>
        </View>
        {/* Image Card */}
        <View style={styles.imageCard}>
          <Image source={{ uri: data.image.url }} style={styles.image} />
          <Text style={styles.imageCaption}>{data.image.caption}</Text>
        </View>
        {/* Connection Prompt */}
        <View style={styles.sectionCard}>
          <View style={styles.sectionRow}>
            <Ionicons
              name="bulb"
              size={18}
              color="#A084E8"
              style={{ marginRight: 8 }}
            />
            <Text style={styles.sectionTitle}>Connection Prompt</Text>
          </View>
          <Text style={styles.sectionText}>{data.connectionPrompt}</Text>
        </View>
        {/* Reason for Gratitude */}
        <View style={styles.sectionCard}>
          <View style={styles.sectionRow}>
            <Ionicons
              name="heart"
              size={18}
              color="#A084E8"
              style={{ marginRight: 8 }}
            />
            <Text style={styles.sectionTitle}>Reason for Gratitude</Text>
          </View>
          {data.gratitude.map((item: string, idx: number) => (
            <View key={idx} style={styles.gratitudeRow}>
              <Ionicons
                name="checkmark-circle"
                size={16}
                color="#A084E8"
                style={{ marginRight: 8 }}
              />
              <Text style={styles.gratitudeText}>{item}</Text>
            </View>
          ))}
        </View>
        {/* AI Suggestions */}
        <View style={styles.sectionCard}>
          <View style={styles.sectionRow}>
            <Ionicons
              name="sparkles"
              size={18}
              color="#A084E8"
              style={{ marginRight: 8 }}
            />
            <Text style={styles.sectionTitle}>Elinity AI Suggestions</Text>
          </View>
          <Text style={styles.sectionText}>{data.aiSuggestions}</Text>
        </View>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#141749",
  },
  headerRow: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 18,
    marginBottom: 10,
    marginLeft: 18,
  },
  headerTitle: {
    color: "#fff",
    fontSize: 20,
    fontFamily: "Comfortaa-Bold",
  },
  dashboardCard: {
    backgroundColor: "#393053",
    borderRadius: 18,
    marginHorizontal: 16,
    marginVertical: 16,
    padding: 18,
    alignItems: "center",
  },
  dashboardTitle: {
    color: "#fff",
    fontSize: 16,
    fontFamily: "Comfortaa-Bold",
    marginBottom: 2,
  },
  dashboardSession: {
    color: "#A084E8",
    fontSize: 13,
    fontFamily: "Comfortaa-Regular",
  },
  sectionCard: {
    backgroundColor: "#393053",
    borderRadius: 14,
    marginHorizontal: 16,
    marginBottom: 14,
    padding: 16,
  },
  sectionRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 6,
  },
  sectionTitle: {
    color: "#A084E8",
    fontSize: 15,
    fontFamily: "Comfortaa-Bold",
  },
  sectionText: {
    color: "#fff",
    fontSize: 14,
    fontFamily: "Comfortaa-Regular",
    marginBottom: 2,
  },
  sectionAuthor: {
    color: "#B0A9C7",
    fontSize: 13,
    fontFamily: "Comfortaa-Regular",
    marginTop: 2,
    marginBottom: 2,
    textAlign: "right",
  },
  imageCard: {
    backgroundColor: "#393053",
    borderRadius: 14,
    marginHorizontal: 16,
    marginBottom: 14,
    overflow: "hidden",
  },
  image: {
    width: "100%",
    height: 110,
    borderTopLeftRadius: 14,
    borderTopRightRadius: 14,
  },
  imageCaption: {
    color: "#fff",
    fontSize: 13,
    fontFamily: "Comfortaa-Regular",
    padding: 10,
    backgroundColor: "#2D264B",
    borderBottomLeftRadius: 14,
    borderBottomRightRadius: 14,
  },
  gratitudeRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 4,
  },
  gratitudeText: {
    color: "#fff",
    fontSize: 13,
    fontFamily: "Comfortaa-Regular",
    flex: 1,
    flexWrap: "wrap",
  },
});

export default RelationShipDashBoard;

