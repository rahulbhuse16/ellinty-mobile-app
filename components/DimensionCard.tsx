import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

interface DimensionCardProps {
  title: string;
  score: string;
  description: string;
  icon: string;
  onPress: () => void;
}

const DimensionCard: React.FC<DimensionCardProps> = ({
  title,
  score,
  description,
  icon,
  onPress,
}) => {
  return (
    <TouchableOpacity style={styles.card} onPress={onPress} activeOpacity={0.8}>
      <View style={styles.iconContainer}>
        <Ionicons name={icon as any} size={24} color="#fff" />
      </View>
      <Text style={styles.title}>{title}</Text>
      <Text style={styles.score}>{score}</Text>
      <Text style={styles.description}>{description}</Text>
      <TouchableOpacity style={styles.trackButton}>
        <Text style={styles.trackText}>Track</Text>
        <Ionicons name="chevron-forward" size={16} color="rgba(255, 255, 255, 0.6)" />
      </TouchableOpacity>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderRadius: 16,
    padding: 16,
    width: '48%',
    marginBottom: 16,
    minHeight: 180,
  },
  iconContainer: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 12,
  },
  title: {
    color: '#fff',
    fontSize: 16,
    fontFamily: 'title_font',
    marginBottom: 4,
    lineHeight: 20,
    fontWeight: 'bold',
  },
  score: {
    color: '#fff',
    fontSize: 12,
    fontFamily: 'secondary_font',
    marginBottom: 4,
  },
  description: {
    color: 'rgba(255, 255, 255, 0.7)',
    fontSize: 12,
    fontFamily: 'secondary_font',
    marginBottom: 12,
    lineHeight: 16,
  },
  trackButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: 'rgba(255, 255, 255, 0.08)',
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 8,
    marginTop: 'auto',
  },
  trackText: {
    color: '#fff',
    fontSize: 13,
    fontFamily: 'title_font',
  },
});

export default DimensionCard; 