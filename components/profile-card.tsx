import { StyleSheet, Text, View, Image, Pressable, TouchableOpacity } from 'react-native';
import React from 'react';
import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import AntDesign from '@expo/vector-icons/AntDesign';
import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';
import { LinearGradient } from 'expo-linear-gradient';

import { BlurView } from 'expo-blur'; // ✅ Add this import

const ProfileCard = () => {
  return (
    <BlurView intensity={20} tint="dark" style={styles.cardContainer}> {/* ✅ Glass effect wrapper */}
      {/* Header */}
      <View style={styles.header}>
        <Image style={styles.userImage} source={require('../assets/favicon.png')} />
        <View style={styles.nameSection}>
          <Text style={styles.mainText}>Name: Emma Carter</Text>
          <Text style={styles.mainText}>Occupation: UX Designer</Text>
        </View>
        <View style={styles.headerIcons}>
          <Pressable style={styles.iconButton}>
            <MaterialIcons name="loop" size={24} color="gray" />
          </Pressable>
          <Pressable style={styles.iconButton}>
            <AntDesign name="hearto" size={24} color="lightgray" />
          </Pressable>
          <Pressable style={styles.iconButton}>
            <MaterialCommunityIcons name="dots-horizontal" size={24} color="gray" />
          </Pressable>
        </View>
      </View>

      {/* Brief Info */}
      <View style={styles.infoSection}>
        <Text style={styles.secondaryText}>
          <Text style={styles.mainText}>Brief Info: </Text>
          Passionate about psychology and experiences. Loves hiking and reading sci-fi novels.
        </Text>
      </View>

      {/* AI Insight */}
      <View style={styles.infoSection}>
        <Text style={styles.secondaryText}>
          <Text style={styles.mainText}>AI Insight: </Text>
          Emma was suggested because of your shared interest in behavioural psychology and creative problem-solving.
        </Text>
      </View>

      {/* Footer */}
      <View style={styles.footerCard}>
        <View style={styles.scoreSection}>
          <Text style={styles.mainText}>Compatibility Score: 89%</Text>
          <View style={styles.progressContainer}>
            <LinearGradient
              colors={['#D1B3FF', '#9A5DEB', '#6A1B9A']}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 0 }}
              style={styles.progress}
            />
          </View>
        </View>
        <TouchableOpacity style={styles.connectButton}>
          <View style={styles.buttonContent}>
            <Text style={styles.mainText}>Connect</Text>
            <MaterialIcons name="person-add-alt" size={20} color="lightgray" />
          </View>
        </TouchableOpacity>
      </View>
    </BlurView>
  );
};

export default ProfileCard;

const styles = StyleSheet.create({
  cardContainer: {
    margin: 15,
    padding: 20,
    borderRadius: 20,
    backgroundColor: 'rgba(51, 36, 65, 0.3)',
    overflow:'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 5 },
    shadowOpacity: 0.2,
    shadowRadius: 10,
    elevation:0
    
  },
    userImage: {
      borderRadius: 20,
      borderWidth: 2,
      height: 50,
      width: 50,
      resizeMode: 'cover'
    },
    header: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      marginBottom: 10
    },
    nameSection: {
      flex: 1,
      marginLeft: 10
    },
    headerIcons: {
      flexDirection: 'row',
      gap: 10
    },
    iconButton: {
      marginHorizontal: 5
    },
    mainText: {
      color: 'lightgray',
      fontSize: 14,
      fontFamily:'secondary_font'
    },
    secondaryText: {
      color: '#847C8D',
      fontSize: 13,
      fontFamily:'secondary_font',
      marginVertical: 4
    },
    infoSection: {
      marginBottom: 8
    },
    footerCard: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      marginTop: 10
    },
    scoreSection: {
      flex: 1,
      marginRight: 10
    },
    progressContainer: {
      width: '100%',
      height: 6,
      backgroundColor: '#ccc',
      borderRadius: 2,
      overflow: 'hidden',
      marginTop: 4
    },
    progress: {
      width: '80%',
      height: '100%',
      backgroundColor: 'purple'
    },
    connectButton: {
      backgroundColor: '#473658',
      paddingVertical: 10,
      paddingHorizontal: 15,
      borderRadius: 6,
      elevation: 5
    },
    buttonContent: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 6
    }
  });
  