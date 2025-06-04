import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

interface RitualItemProps {
  title: string;
  subtitle: string;
  icon: string;
  iconType?: 'heart' | 'time' | 'calendar';
}

const RitualItem: React.FC<RitualItemProps> = ({
  title,
  subtitle,
  icon,
  iconType = 'heart',
}) => {
  const getIconColor = () => {
    switch (iconType) {
      case 'heart':
        return '#FF69B4';
      case 'time':
        return '#4169E1';
      case 'calendar':
        return '#32CD32';
      default:
        return '#fff';
    }
  };

  return (
    <View style={styles.container}>
      <View style={[styles.iconContainer, { backgroundColor: `${getIconColor()}20` }]}>
        <Ionicons name={icon as any} size={20} color={getIconColor()} />
      </View>
      <View style={styles.textContainer}>
        <Text style={styles.title} numberOfLines={1}>{title}</Text>
        <Text style={styles.subtitle} numberOfLines={1}>{subtitle}</Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
  },
  iconContainer: {
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  textContainer: {
    flex: 1,
  },
  title: {
    color: '#fff',
    fontSize: 16,
    fontFamily: 'title_font',
    marginBottom: 2,
  },
  subtitle: {
    color: 'rgba(255, 255, 255, 0.7)',
    fontSize: 12,
    fontFamily: 'secondary_font',
  },
});

export default RitualItem; 