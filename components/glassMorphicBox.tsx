import React from 'react';
import { View, Text, StyleSheet, ViewStyle, TextStyle } from 'react-native';
import { BlurView } from "expo-blur";
import { Ionicons } from '@expo/vector-icons';

interface GlassmorphicBoxProps {
  title?: string;
  description?: string;
  icon?: string;
  containerStyle?: ViewStyle;
  titleStyle?: TextStyle;
  descriptionStyle?: TextStyle;
  iconSize?: number;
  iconColor?: string;
}

const GlassmorphicBox: React.FC<GlassmorphicBoxProps> = ({
  title,
  description,
  icon,
  containerStyle,
  titleStyle,
  descriptionStyle,
  iconSize = 32,
  iconColor = '#fff'
}) => (
  <View style={[styles.glassBox, containerStyle]}>
    <BlurView
      style={StyleSheet.absoluteFillObject}
      intensity={20}
      tint="dark"
    />
    <View style={styles.glassContent}>
      {icon && (
        <View style={styles.iconContainer}>
          <Ionicons name={icon} size={iconSize} color={iconColor} />
        </View>
      )}
      {title && <Text style={[styles.glassTitle, titleStyle]}>{title}</Text>}
      {description && (
        <Text style={[styles.glassDescription, descriptionStyle]}>{description}</Text>
      )}
    </View>
  </View>
);

const styles = StyleSheet.create({
  glassBox: {
    flex: 1,
    borderRadius: 16,
    overflow: 'hidden',
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.2)',
  },
  glassContent: {
    padding: 20,
    height: '100%',
    justifyContent: 'flex-start',
    alignItems: 'center',
  },
  iconContainer: {
    marginBottom: 12,
    alignItems: 'center',
    marginTop: 4,
  },
  glassTitle: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 8,
    fontFamily: 'title_font',
    textAlign: 'center',
    paddingHorizontal: 8,
  },
  glassDescription: {
    color: '#9B9B9B',
    fontSize: 12,
    lineHeight: 16,
    fontFamily: 'title_font',
    textAlign: 'center',
    paddingHorizontal: 8,
    maxWidth: '100%',
  },
});

export default GlassmorphicBox;