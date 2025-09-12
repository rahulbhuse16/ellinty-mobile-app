// PersonalSanctuaryScreen.tsx
import React, { memo, useCallback } from "react";
import {
  View,
  Text,
  StyleSheet,
  Pressable,
  FlatList,
  ListRenderItemInfo,
  Alert,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { LinearGradient } from "expo-linear-gradient";
import Ionicons from "@expo/vector-icons/Ionicons";
import MaterialCommunityIcons from "@expo/vector-icons/MaterialCommunityIcons";
import AntDesign from "@expo/vector-icons/AntDesign";
import TopHeader from "../components/TopHeader";

type CardItem = {
  id: string;
  title: string;
  desc: string;
  icon: React.ComponentProps<typeof Ionicons>["name"] | string;
  lib: "ion" | "mci" | "ant";
};

const COLORS = {
  bg: "#090E2A",
  cardA: "#2A2759",
  cardB: "#1B1A3E",
  tintA: "#8E7CFF",
  tintB: "#6E48F5",
  text: "#FFFFFF",
  textDim: "rgba(255,255,255,0.72)",
  line: "rgba(255,255,255,0.06)",
};

const CARDS: CardItem[] = [
  {
    id: "1",
    title: "Meditation Room",
    desc: "Breathe. Settle. Recharge for a moment.",
    icon: "sparkles-outline",
    lib: "ion",
  },
  {
    id: "2",
    title: "Visualization Room",
    desc: "See the outcome you want. Feel it.",
    icon: "eye-outline",
    lib: "ion",
  },
  {
    id: "3",
    title: "Life Pathing",
    desc: "Map long-term goals and milestones.",
    icon: "routes",
    lib: "mci",
  },
  {
    id: "4",
    title: "Mind Pathing",
    desc: "Think clearly and structure decisions.",
    icon: "brain",
    lib: "mci",
  },
  {
    id: "5",
    title: "Smart Journal",
    desc: "A mindful journal with elegant prompts.",
    icon: "notebook-outline",
    lib: "mci",
  },
  {
    id: "6",
    title: "Voice Journal",
    desc: "Speak your mind. We’ll transcribe.",
    icon: "mic-outline",
    lib: "ion",
  },
  {
    id: "7",
    title: "Intentions & Priorities",
    desc: "Set daily intentions and plan focus.",
    icon: "checklist",
    lib: "mci",
  },
  {
    id: "8",
    title: "AI Coach Room",
    desc: "Guided coaching conversations.",
    icon: "chatbubbles-outline",
    lib: "ion",
  },
];

const ACTIONS = [
  { id: "a1", title: "AI Thought Partner", icon: "sparkles-outline" as const },
  { id: "a2", title: "AI Perfection Partner", icon: "sparkles-outline" as const },
];

const IconBubble = memo(function IconBubble({
  lib,
  icon,
  size = 18,
}: {
  lib: CardItem["lib"];
  icon: CardItem["icon"];
  size?: number;
}) {
  return (
    <LinearGradient
      colors={['#605774', '#4E4D60']}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
      style={styles.iconBubble}
    >
      {lib === "ion" ? (
        <Ionicons name={icon as any} size={size} color="#fff" />
      ) : lib === "mci" ? (
        <MaterialCommunityIcons name={icon as any} size={size} color="#fff" />
      ) : (
        <AntDesign name={icon as any} size={size} color="#fff" />
      )}
    </LinearGradient>
  );
});

const GridCard = memo(function GridCard({
  item,
  onPress,
}: {
  item: CardItem;
  onPress: (t: string) => void;
}) {
  return (
    <Pressable
      onPress={() => onPress(item.title)}
      style={({ pressed }) => [
        styles.card,
        pressed && { transform: [{ scale: 0.98 }], opacity: 0.95 },
      ]}
    >
      <LinearGradient
        colors={[COLORS.cardA, COLORS.cardB]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.cardBg}
      >
        <IconBubble lib={item.lib} icon={item.icon} />
        <Text numberOfLines={1} style={styles.cardTitle}>
          {item.title}
        </Text>
        <Text numberOfLines={2} style={styles.cardDesc}>
          {item.desc}
        </Text>
      </LinearGradient>
    </Pressable>
  );
});

export default function PersonalSanctuary() {
  const onCardPress = useCallback((title: string) => {
    // swap this with navigation: navigation.navigate(...)
    Alert.alert(title, "Open feature");
  }, []);

  const renderCard = useCallback(
    ({ item }: ListRenderItemInfo<CardItem>) => (
      <GridCard item={item} onPress={onCardPress} />
    ),
    [onCardPress]
  );

  return (
    <LinearGradient
      colors={["#141749", '#141749']}
      start={{ x: 0, y: 0 }}
      end={{ x: 0, y: 1 }}
      style={{ flex: 1 }}
    >
      <SafeAreaView style={{ flex: 1 }}>
        {/* Header */}
       <TopHeader text="Personal Sanctuary"/>

        {/* Welcome */}
        <View style={styles.welcome}>
          <Text style={styles.welcomeTitle}>Welcome back, Jessica</Text>
          <Text style={styles.welcomeSub} numberOfLines={2}>
            Your sanctuary awaits. Take a moment for yourself today.
            Try a gently guided session or browse a room.
          </Text>
        </View>

        {/* Grid */}
        <FlatList
          data={CARDS}
          keyExtractor={(it) => it.id}
          renderItem={renderCard}
          numColumns={2}
          columnWrapperStyle={{ gap: 12 }}
          contentContainerStyle={styles.listContent}
          ItemSeparatorComponent={() => <View style={{ height: 12 }} />}
          showsVerticalScrollIndicator={false}
          ListFooterComponent={
            <View style={{ marginTop: 8 }}>
              {ACTIONS.map((a) => (
                <Pressable
                  key={a.id}
                  onPress={() => Alert.alert(a.title, "Open")}
                  style={({ pressed }) => [
                    styles.actionRow,
                    pressed && { transform: [{ scale: 0.995 }], opacity: 0.98 },
                  ]}
                >
                  <LinearGradient
                    colors={[COLORS.cardA, COLORS.cardB]}
                    start={{ x: 0, y: 0 }}
                    end={{ x: 1, y: 1 }}
                    style={styles.actionRowBg}
                  >
                    <View style={styles.actionLeft}>
                      <IconBubble lib="ion" icon={a.icon} size={16} />
                      <Text style={styles.actionTitle}>{a.title}</Text>
                    </View>
                    <Ionicons name="chevron-forward" size={18} color="#B9A9FF" />
                  </LinearGradient>
                </Pressable>
              ))}
              <View style={{ height: 24 }} />
            </View>
          }
        />
      </SafeAreaView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  header: {
    paddingHorizontal: 16,
    flexDirection: "row",
    alignItems: "center",
    height: 48,
  },
  headerBtn: {
    width: 36,
    height: 36,
    borderRadius: 18,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "rgba(255,255,255,0.06)",
  },
  headerTitle: {
    flex: 1,
    textAlign: "center",
    color: COLORS.text,
    fontSize: 18,
    fontWeight: "700",
  },

  welcome: { paddingHorizontal: 16, paddingTop: 6, marginVertical: 20,gap:8,
    borderWidth:0.5,borderColor:"#006CAF99",
    borderRadius:12,
    marginHorizontal:16,
    padding:8,
    backgroundColor:"#37234D"
   },
  welcomeTitle: {
    color: COLORS.text,
    fontSize: 20,
    fontWeight: "700",
    marginBottom: 4,
  },
  welcomeSub: {
    color: COLORS.textDim,
    fontSize: 13.5,
    lineHeight: 18,
  },

  listContent: {
    paddingHorizontal: 16,
    paddingBottom: 8,
  },

  card: {
    flex: 1,
    minHeight: 136,
    borderRadius: 16,
    overflow: "hidden",
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: '#006CAF99',
    // soft shadow
    shadowColor: "#000",
    shadowOpacity: 0.25,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 8 },
    elevation: 3,

  },
  cardBg: {
    flex: 1,
    padding: 14,
    justifyContent: "flex-start",
  },
  iconBubble: {
    width: 36,
    height: 36,
    borderRadius: 18,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 10,
    alignSelf:"center"
  },
  cardTitle: {
    color: COLORS.text,
    fontSize: 16,
    fontWeight: "700",
    marginBottom: 6,
  },
  cardDesc: {
    color: COLORS.textDim,
    fontSize: 12.5,
    lineHeight: 17,
  },

  actionRow: {
    borderRadius: 14,
    overflow: "hidden",
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: COLORS.line,
    marginTop: 12,
  },
  actionRowBg: {
    height: 54,
    paddingHorizontal: 14,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  actionLeft: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },
  actionTitle: {
    color: COLORS.text,
    fontSize: 15,
    fontWeight: "600",
  },
});
