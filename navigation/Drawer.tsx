import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Image, ScrollView, Platform } from 'react-native';
import { BlurView } from 'expo-blur';
import { Ionicons, MaterialIcons, MaterialCommunityIcons, AntDesign } from '@expo/vector-icons';
import SearchBar from '../components/searchBar';
import IconButton from '../components/iconButton';
import { LinearGradient } from 'expo-linear-gradient';
import { SafeAreaView } from 'react-native-safe-area-context';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useNavigation } from '@react-navigation/native';

// Dummy user data for profile section (replace with props or context as needed)
const user = {
  name: 'Jessica Parker',
  avatar: require('../assets/ghibli_placeholder.webp'),
};

// Type for DrawerMenu items
interface DrawerMenuItem {
  label: string;
  icon: React.ReactNode;
  expandable?: boolean;
  children?: DrawerMenuItem[];
  isChild?: boolean;
  route:any
}

interface DrawerProps {
  activeItem?: string;
  onMenuPress?: (label: string) => void;
  onLogout?: () => void;
  onProfilePress?: () => void;
}

const DrawerMenu: DrawerMenuItem[] = [
  { label: 'Home',route:"Prompt", icon: <Ionicons name="home-outline" size={22} color="#fff" /> },
  { label: 'Video Call',route:"VideoCall", icon: <Ionicons name="share-social-outline" size={22} color="#fff" /> },
  { label: 'Message',route:"", icon: <Ionicons name="chatbubble-ellipses-outline" size={22} color="#fff" /> },
  { label: 'Deep User Profile',route:"", icon: <Ionicons name="person-circle-outline" size={22} color="#fff" /> },
  { label: 'Referrals',route:"Referral", icon: <Ionicons name="people-outline" size={22} color="#fff" /> },
  {
    label: 'Subscription',
    icon: <MaterialCommunityIcons name="credit-card-outline" size={22} color="#fff" />,
    expandable: true,
    children: [
      { label: 'Payments', icon: <MaterialIcons name="payment" size={20} color="#fff" />, isChild: true },
    ],
  },
    { label: 'Create Event',route:"CreateEvent", icon: <Ionicons name="people-outline" size={22} color="#fff" /> },

];

const Drawer = ({ activeItem = 'Home', onMenuPress, onLogout, onProfilePress }: DrawerProps) => {
  const [expanded, setExpanded] = useState(false);

  const handleMenuPress = (item: DrawerMenuItem) => {
    if (item.expandable) {
      setExpanded((prev) => !prev);
    } else if (onMenuPress) {
      onMenuPress(item.route);
    }
  };

  const[search,setSearch]=useState('')

  const[menus,setMenus]=useState(DrawerMenu)

 const handleSearch = (search: string) => {
  const filteredMenus = DrawerMenu?.filter((i) =>
    i.label.toLowerCase().includes(search?.toLowerCase() || "")
  );
  setMenus(filteredMenus);
};


  useEffect(()=>{
    handleSearch(search)
  },[search])

  const navigation=useNavigation()


  const handleLogOut=async()=>{
    await AsyncStorage.removeItem("info")
    navigation.navigate("Auth")

  }

  return (
    <LinearGradient
      colors={["#4242BA", "#1E1E54"]}
      start={{ x: 0, y: 0 }}
      end={{ x: 0, y: 1 }}
      style={styles.gradientBg}
    >
      <BlurView intensity={60} tint="dark" style={styles.drawerContainer}>
        <SafeAreaView style={{ flex: 1 }} edges={["top", "bottom"]}>
          {/* Cross (close) button */}
          
          {/* Top: Logo and Search */}
          <View style={styles.topSection}>
            <View style={styles.logoRow}>
              <Image source={require('../assets/logo.png')} style={styles.logo} />
              <Text style={styles.appName}>Elinity</Text>
            </View>
            <TouchableOpacity
            style={styles.closeBtn}
            onPress={onLogout}
            activeOpacity={0.7}
          >
            <Ionicons name="close" size={26} color="#fff" />
          </TouchableOpacity>
          </View>
                      <SearchBar onChangeText={(val)=>{
                        setSearch(val)
                      }} value={search}  containerStyle={styles.searchBar} placeholder="Search" />


          {/* Menu Items */}
          <ScrollView style={styles.menuScroll} showsVerticalScrollIndicator={false}>
            {menus.map((item, idx) => (
              <View key={item.label}>
                <TouchableOpacity
                  style={[
                    styles.menuItem,
                    activeItem === item.label && styles.menuItemActive,
                  ]}
                  onPress={() => handleMenuPress(item)}
                  activeOpacity={0.7}
                >
                  <View style={styles.iconLabelRow}>
                    {item.icon}
                    <Text style={styles.menuLabel}>{item.label}</Text>
                  </View>
                  {item.expandable && (
                    <Ionicons
                      name={expanded ? 'chevron-up' : 'chevron-down'}
                      size={18}
                      color="#fff"
                    />
                  )}
                </TouchableOpacity>
                {/* Expandable children */}
                {item.expandable && expanded && item.children && (
                  <View style={styles.childMenuContainer}>
                    {item.children.map((child) => (
                      <TouchableOpacity
                        key={child.label}
                        style={[
                          styles.menuItem,
                          styles.childMenuItem,
                          activeItem === child.label && styles.menuItemActive,
                        ]}
                        onPress={() => onMenuPress && onMenuPress(child.label)}
                        activeOpacity={0.7}
                      >
                        <View style={styles.iconLabelRow}>
                          {child.icon}
                          <Text style={styles.menuLabel}>{child.label}</Text>
                        </View>
                      </TouchableOpacity>
                    ))}
                  </View>
                )}
              </View>
            ))}
          </ScrollView>

          {/* Bottom: Settings, Notifications, Profile */}
          <View style={styles.bottomSection}>
            <View style={styles.bottomRow}>
              <TouchableOpacity style={styles.bottomIconBtn} onPress={() => onMenuPress && onMenuPress('Setting')}>
                <Ionicons name="settings-outline" size={22} color="#fff" />
                <Text style={styles.bottomLabel}>Setting</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.bottomIconBtn} onPress={() => onMenuPress && onMenuPress('Notifications')}>
                <Ionicons name="notifications-outline" size={22} color="#fff" />
                <Text style={styles.bottomLabel}>Notifications</Text>
              </TouchableOpacity>
            </View>
            <View style={styles.profileRow}>
              <TouchableOpacity style={styles.profileInfo} onPress={onProfilePress}>
                <Image source={user.avatar} style={styles.profileAvatar} />
                <View style={{ marginLeft: 10 }}>
                  <Text style={styles.profileName}>{user.name}</Text>
                  <Text style={styles.profileRole}>User Profile</Text>
                </View>
              </TouchableOpacity>
              <TouchableOpacity style={styles.logoutBtn} onPress={handleLogOut}>
                <MaterialIcons name="logout" size={22} color="#FF5A5F" />
              </TouchableOpacity>
            </View>
          </View>
        </SafeAreaView>
      </BlurView>
    </LinearGradient>
  );
};

const styles = StyleSheet.create({
  gradientBg: {
    flex: 1,
    borderTopRightRadius: 24,
    borderBottomRightRadius: 24,
    overflow: 'hidden',
    minWidth: 320,
    maxWidth: 320,
  },
  drawerContainer: {
    flex: 1,
    // Remove or comment out backgroundColor for better gradient effect
    // backgroundColor: 'rgba(30, 15, 40, 0.85)',
    paddingTop: Platform.OS === 'ios' ? 50 : 30,
    paddingHorizontal: 0,
    borderTopRightRadius: 24,
    borderBottomRightRadius: 24,
    overflow: 'hidden',
    minWidth: 320,
    maxWidth: 320,
  },
  topSection: {
    paddingHorizontal: 18,
    marginBottom: 10,
  },
  logoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 18,
  },
  logo: {
    width: 32,
    height: 32,
    resizeMode: 'contain',
    marginRight: 8,
  },
  appName: {
    color: '#fff',
    fontSize: 20,
    fontFamily: 'title_font',
    fontWeight: 'bold',
    letterSpacing: 1.2,
  },
  searchBar: {
    marginBottom: 8,
  },
  menuScroll: {
    flex: 1,
    paddingHorizontal: 8,
    marginBottom: 10,
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 13,
    paddingHorizontal: 16,
    borderRadius: 12,
    marginBottom: 2,
    backgroundColor:"#D1C9EB0D"
  },
  menuItemActive: {
    backgroundColor: '#4D44ACBF',
  },
  iconLabelRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
  },
  menuLabel: {
    color: '#fff',
    fontSize: 16,
    fontFamily: 'primary_font',
    marginLeft: 16,
  },
  childMenuContainer: {
    marginLeft: 32,
    marginBottom: 2,
  },
  childMenuItem: {
    backgroundColor: 'rgba(255,255,255,0.02)',
    paddingVertical: 10,
    borderRadius: 10,
  },
  bottomSection: {
    paddingHorizontal: 18,
    paddingBottom: Platform.OS === 'ios' ? 30 : 18,
  },
  bottomRow: {
    flexDirection: 'column',
    justifyContent: 'space-between',
    marginBottom: 18,
    gap:6
  },
  bottomIconBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    backgroundColor: 'rgba(255,255,255,0.04)',
    paddingVertical: 8,
    paddingHorizontal: 14,
    borderRadius: 10,
  },
  bottomLabel: {
    color: '#fff',
    fontSize: 14,
    fontFamily: 'primary_font',
    marginLeft: 6,
  },
  profileRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 8,
  },
  profileInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  profileAvatar: {
    width: 38,
    height: 38,
    borderRadius: 19,
    borderWidth: 2,
    borderColor: '#fff',
  },
  profileName: {
    color: '#fff',
    fontSize: 15,
    fontFamily: 'primary_font',
    fontWeight: 'bold',
  },
  profileRole: {
    color: '#847C8D',
    fontSize: 12,
    fontFamily: 'secondary_font',
  },
  logoutBtn: {
    marginLeft: 16,
    backgroundColor: 'rgba(255,90,95,0.08)',
    borderRadius: 8,
    padding: 8,
  },
  closeBtn: {
    position: 'absolute',
    top: -18,
    right: 18,
    zIndex: 10,
    backgroundColor: 'rgba(255,255,255,0.08)',
    borderRadius: 18,
    padding: 6,
  },
});

export default Drawer;

