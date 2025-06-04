import { StyleSheet, Text, View,Pressable } from 'react-native'
import React from 'react'
import AntDesign from '@expo/vector-icons/AntDesign';
import Ionicons from '@expo/vector-icons/Ionicons';

const IconButton = ({type,customFont,customStyles,colorStyle,customSize}) => {
  return (
    <View>
    <Pressable style={[styles.backButton,customStyles]}>
    {customFont? customFont:<AntDesign name={type} size={customSize?customSize:30} color={colorStyle ? colorStyle :"white"} />}
    </Pressable>

  </View>
  )
}

export default IconButton

const styles = StyleSheet.create({
    backButton:{
        borderWidth:1,
        width:40,
        shadowColor: 'black',
    shadowOpacity: 0.8,
    elevation: 6,
    backgroundColor : "#0000",
    shadowRadius: 15 ,
    shadowOffset : { width: 56, height: 13},
        height:40,
        alignItems:'center',
        justifyContent:'center',
        elevation:10,
        borderColor:'#5B5262',
        borderRightColor:'gray',
        backgroundColor:'#1C0D2A',
        borderRadius:10
      },
})