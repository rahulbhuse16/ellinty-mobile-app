import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Image } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

interface GameCardProps {
  title: string;
  description: string;
  image: any;
  onPress: () => void;
}

const GameCard = ({ title, description, image, onPress }: GameCardProps) => {
  return (
    <TouchableOpacity style={styles.card} onPress={onPress}>
      <Image source={image} style={styles.image} resizeMode="cover" />
      <View style={styles.playIconContainer}>
        <Ionicons name="play" size={24} color="#fff" />
      </View>
      <Text style={styles.title}>{title}</Text>
      <Text style={styles.description}>{description}</Text>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  card: {
    width: '45%',
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderRadius: 20,
    padding: 16,
    margin: 8,
    alignItems: 'center',
    minHeight: 220,
  },
  image: {
    width: '100%',
    height: 100,
    borderRadius: 12,
    marginBottom: 16,
  },
  playIconContainer: {
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    borderRadius: 20,
    padding: 8,
    marginBottom: 12,
  },
  title: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 12,
    textAlign: 'center',
    fontFamily: 'title_font',
  },
  description: {
    color: '#999',
    fontSize: 12,
    textAlign: 'center',
    fontFamily: 'secondary_font',
  },
});

export default GameCard; 