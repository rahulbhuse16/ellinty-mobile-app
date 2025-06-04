import { StyleSheet, Text, View,Image, TouchableOpacity } from 'react-native'
import React from 'react'
import Feather from '@expo/vector-icons/Feather';
const ConnectionCard = ({ title, descriptionText, customStyles }) => {
    return (
      <TouchableOpacity style={[styles.cardContainer, customStyles]}>
        <Image style={styles.connectionImage} source={require('../assets/art.avif')} />
        <Feather name="play" size={24} color="white" />
        <Text style={styles.title}>{title}</Text>
        <Text style={styles.description}>{descriptionText}</Text>
      </TouchableOpacity>
    );
  };

export default ConnectionCard

const styles = StyleSheet.create({
    connectionImage:{
        height:100,
        width:80,
        borderRadius:10,
    
        marginBottom:10
    },
    title:{
        color:'white',
        fontWeight:'bold',
        fontSize:20,
        margin:5,
        textAlign:'center'
    },
    description:{
        color:'lightgray',
        textAlign:'center'
    },
    cardContainer: {
        borderWidth: 2,
        padding: 10,
        borderRadius: 15,
        width: '100%',
        alignItems: 'center',
        marginBottom: 16,
        elevation: 4,
  
        opacity: 0.9,
        backgroundColor: 'transparent',
        height: 340, // uniform height
      }
      
})