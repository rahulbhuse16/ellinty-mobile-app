import { StyleSheet, Text, View, SafeAreaView, Platform, StatusBar, ScrollView, TouchableOpacity } from 'react-native';
import React from 'react';
import IconButton from '../components/iconButton';
import InputField from '../components/InputField';
import { LinearGradient } from 'expo-linear-gradient';
import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';
import ProfileCard from '../components/profile-card';

const PeopleScreen = () => {
  return (
    <LinearGradient
      colors={['#1D0E2F', '#252154', '#2F104C']}
      start={{ x: 0.6, y: 0 }}
      end={{ x: 1, y: 1 }}
      style={styles.linearGradient}
    >
      <SafeAreaView style={styles.safeArea}>
        <ScrollView contentContainerStyle={{ paddingBottom: 40 }}>
          <View style={styles.searchBar}>
            <IconButton type="arrowleft" />
            <InputField
              placeholder="Search..."
              customStyles={{
                height: 50,
                width: '70%',
                textAlign: 'left',
                padding: 10,
                backgroundColor: '#332441',
                borderRadius: 10,
              }}
            />
            <IconButton
              customFont={<MaterialCommunityIcons name="chat-plus" size={24} color="white" />}
            />
          </View>

          <Text style={{ color: '#847C8D', margin: 8 }}>
            Find people you like based on...
          </Text>

          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.testScrollContainer}
            style={styles.testScrollView}
          >
            {['Location', 'Interests', 'Availability', 'Mutuals', 'Nearby', 'New Users', 'Favorites', 'Online Now'].map((item, index) => (
              <TouchableOpacity key={index} style={styles.testButton}>
                <Text style={styles.testButtonText}>{item}</Text>
              </TouchableOpacity>
            ))}
          </ScrollView>

          <View>
            <ProfileCard />
            <ProfileCard />
            <ProfileCard />
          </View>
        </ScrollView>

        <StatusBar translucent backgroundColor="transparent" barStyle="light-content" />
      </SafeAreaView>
    </LinearGradient>
  );
};

export default PeopleScreen;


const styles = StyleSheet.create({
  linearGradient: {
    flex: 1,
  },
  safeArea: {
    flex: 1,
    paddingTop: Platform.OS === 'android' ? StatusBar.currentHeight : 0,
  },
  background: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    top: 0,
    zIndex: -1,
  },
  testScrollView: {
    marginVertical: 10,
  },
  
  testScrollContainer: {
    paddingHorizontal: 10,
    flexDirection: 'row',
    alignItems: 'center',
  },
  
  testButton: {
    backgroundColor: '#332441',
    paddingVertical: 10,
    paddingHorizontal: 15,
    borderRadius: 8,
    marginRight: 10,
    ...Platform.select({
      android: {
        elevation: 3,
      },
      ios: {
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.2,
        shadowRadius: 1.41,
      },
    }),
  },
  testButtonText: {
    color: '#847C8D',
  
  },
  
  searchBar: {
    flexDirection: 'row',
    justifyContent: 'space-evenly',
    alignItems: 'center',
    marginVertical: 10,
  },
  artImage: {
    height: 250,
    width: '85%',
    margin: 10,
    alignSelf: 'center',
    borderRadius: 20,
    ...Platform.select({
      android: {
        elevation: 10,
      },
      ios: {
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 4.65,
      },
    }),
  },
  mainBox: {
    borderRadius: 10,
    margin: 20,
    width: '90%',
    alignSelf: 'center',
    padding: 16,
    alignItems: 'center',
    ...Platform.select({
      android: {
        elevation: 4,
      },
      ios: {
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.25,
        shadowRadius: 3.84,
      },
    }),
  },

  title: {
    textAlign: 'center',
    color: 'white',
    fontWeight: 'bold',
    fontSize: 18,
    marginVertical: 6,
  },
  subtitle: {
    textAlign: 'center',
    color: '#847C8D',
    marginBottom: 8,
  },
  headerText: {
    color: 'white',
    fontWeight: 'bold',
    fontSize: 20,
    textAlign: 'center',
    marginVertical: 10,
  },
  inputContainer: {
    textAlign: 'center',
    margin: 10,
    padding: 10,
    width: '100%',
    borderColor: '#ccc',
    borderWidth: 1,
    borderRadius: 8,
    color: 'white',
  },
  icons: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: 10,
  },
  iconBtn: {
    borderWidth: 0,
    backgroundColor: 'purple',
    elevation: 0,
    marginRight: 10,
  },
  suggestionButtons: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    marginTop: 20,
  },
  suggestionBtn: {
    justifyContent: 'center',
    borderRadius: 10,
    borderWidth: 0.3,
    backgroundColor: '#332441',
    marginHorizontal: 5,
    width: 95,
    height: 35,
    borderColor: 'white',
    alignItems: 'center',
    marginVertical: 5,
    ...Platform.select({
      android: {
        elevation: 4,
      },
      ios: {
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.2,
        shadowRadius: 1.41,
      },
    }),
  },
  suggestionTitle: {
    color: 'lightgray',
    fontFamily: 'sans-serif',
  },
  footerButtons: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    marginVertical: 20,
  },
  
  leftFooter: {
    flexDirection: 'row',
    alignItems: 'center',
    
  },
  
  starBtn: {
    marginLeft: 10,
    backgroundColor: 'white',
    borderRadius: 10,
    padding: 6,
    justifyContent: 'center',
    alignItems: 'center',
    height: 40,
    ...Platform.select({
      android: {
        elevation: 5,
      },
      ios: {
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.2,
        shadowRadius: 1.41,
      },
    }),
  },
  noteBtn: {
    marginLeft: 'auto',
    backgroundColor: 'white',
    padding: 10,
    borderRadius: 10,
    ...Platform.select({
      android: {
        elevation: 5,
      },
      ios: {
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.2,
        shadowRadius: 1.41,
      },
    }),
  },
  
});
