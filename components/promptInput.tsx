import { StyleSheet, TextInput } from 'react-native';
import React from 'react';
import { BlurView } from 'expo-blur';

const PromptInputField = ({ placeholder, customStyles = {}, ...props }) => {
  return (
    <BlurView intensity={20} tint="dark" style={styles.blurContainer}>
      <TextInput
        placeholder={placeholder}
        placeholderTextColor="#847C8D"
        scrollEnabled={true}
        style={[styles.textInput, customStyles]}
        {...props}
      />
    </BlurView>
  );
};

export default PromptInputField;

const styles = StyleSheet.create({
  blurContainer: {
    width: '80%',
    alignSelf: 'center',
    borderRadius: 12,
    overflow: 'hidden',
    marginVertical: 10,
    backgroundColor: 'rgba(52, 37, 68, 0.4)', // your color with opacity
    borderColor: 'rgba(255, 255, 255, 0.1)',
    borderWidth: 1,
  },
  textInput: {
    color: 'lightgray',
    padding: 20,
    height: 100,
    fontFamily: 'secondary_font',
    textAlign: 'left',
  },
});
