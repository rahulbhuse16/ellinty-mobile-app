// components/SearchBar.tsx
import React from 'react';
import {
  View,
  TextInput,
  StyleSheet,
  ViewStyle,
  TextInputProps,
} from 'react-native';

interface SearchBarProps extends TextInputProps {
  containerStyle?: ViewStyle;
}

const SearchBar: React.FC<SearchBarProps> = ({ containerStyle, ...props }) => {
  return (
    <View style={[styles.searchContainer, containerStyle]}>
      <TextInput
        style={styles.searchInput}
        placeholder="Search by theme or keyword..."
        placeholderTextColor="#9B9B9B"
        {...props}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  searchContainer: {
    flex: 1,
    marginHorizontal: 12,
  },
  searchInput: {
    backgroundColor: 'rgba(51, 36, 65, 0.8)',
    borderRadius: 10,
    paddingHorizontal: 16,
    paddingVertical: 8,
    color: '#fff',
    fontSize: 16,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.1)',
    backdropFilter: 'blur(10px)',
  },
});

export default SearchBar;