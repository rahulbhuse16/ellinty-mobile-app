import { StyleSheet, Text, View } from 'react-native';
import React from 'react';
import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';
import Ionicons from '@expo/vector-icons/Ionicons';

const HistoryTab = ({ logo, title, entries }) => {
  return (
    <View style={styles.container}>
      <View style={styles.logoContainer}>
        {logo}
      </View>

      <View style={styles.textContainer}>
        <Text style={styles.title}>{title}</Text>
        <Text style={styles.entries}>{entries} Entries</Text>
      </View>

      <View style={styles.iconContainer}>
        <Ionicons name="trash-outline" size={20} color="white" style={styles.icon} />
        <MaterialCommunityIcons name="dots-vertical" size={20} color="white" />
      </View>
    </View>
  );
};

export default HistoryTab;
const styles = StyleSheet.create({
    container: {
      width: '100%',
      flexDirection: 'row',
      alignItems: 'center',
      padding: 10,
      backgroundColor: 'transparent',
      borderRadius: 10,
      marginVertical: 6,
    },
    logoContainer: {
      marginRight: 10,
    },
    textContainer: {
      flex: 1,
    },
    title: {
      color: 'white',
      fontWeight: 'bold',
      fontSize: 16,
    },
    entries: {
      color: '#aaa',
      fontSize: 12,
    },
    iconContainer: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 10,
    },
    icon: {
      marginRight: 10,
    },
  });
  