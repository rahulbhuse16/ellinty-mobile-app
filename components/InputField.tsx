import { StyleSheet, TextInput } from 'react-native';
import React from 'react';

const InputField = ({ placeholder, customStyles = {
  
}, ...props }) => {
  return (
    <TextInput
      placeholder={placeholder}
      placeholderTextColor="#847C8D"
    
      scrollEnabled={true}

      
      style={[styles.textInput, customStyles]}
      {...props} // forward other props like value, onChangeText, etc.
    />
  );
};

export default InputField;

const styles = StyleSheet.create({
  textInput: {
    backgroundColor: '#342544',
    borderColor: '#5E556C',
    color: 'lightgray',
    borderWidth: 0.5,
    alignSelf: 'center',
    width: '80%',
    height: 100,
    padding: 10,
    elevation: 5,
    borderRadius: 8,
    padding:20,
    fontFamily: 'secondary_font',
    textAlign: 'left', // changed from 'center'
  },
});
