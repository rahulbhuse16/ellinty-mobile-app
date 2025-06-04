import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import CustomButton from './button.js'

const HistoryCard = ({title,logo,entries,customStyles}) => {
  return (
    <View style={[styles.cardContainer,customStyles]}>
        <View style={styles.logo}>
     {logo}</View>
     <Text style={styles.title}>{title}</Text>
     <Text style={styles.entries}>{entries} Entries</Text>
    <CustomButton title='View Entries' customStyles={{width:'70%',height:40,elevation:0}}/>
    </View>
  )
}

export default HistoryCard

const styles = StyleSheet.create({
    cardContainer: {
        borderRadius: 8,
        overflow: 'hidden', // ✅ this is the key
        width: '100%',
        justifyContent: 'center',
        alignItems: 'center',
        height: 200,
        marginBottom: 16,
        backgroundColor: 'rgba(42, 27, 60, 0.7)', // instead of opacity
     
        
     
      },
    title:{
        color:'white',
        margin:8,
        fontFamily:'sans-serif'
    },
    entries:{
        color:'gray',
        fontFamily:'sans-serif'
    },
    logo:{
        margin:8
    }

})