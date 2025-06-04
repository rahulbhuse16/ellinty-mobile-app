import { StyleSheet, TouchableHighlight, View } from 'react-native'
import React from 'react'
import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';
import IconButton from './iconButton';
import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import AntDesign from '@expo/vector-icons/AntDesign';

const BottomTab = ({ customStyles }) => {
  return (
    <View style={styles.wrapper}>
      <View style={[styles.bottomContainer, customStyles]}>
        <TouchableHighlight style={styles.icon} underlayColor="transparent">
          <MaterialCommunityIcons name="home-variant-outline" size={24} color="#463E4D" />
        </TouchableHighlight>
        <TouchableHighlight style={styles.icon} underlayColor="transparent">
          <MaterialCommunityIcons name="heart-outline" size={24} color="#463E4D" />
        </TouchableHighlight>
        <TouchableHighlight style={styles.icon} underlayColor="transparent">
          <IconButton type='plus' customStyles={{ margin: 0, padding: 0 }} colorStyle="#463E4D" />
        </TouchableHighlight>
        <TouchableHighlight style={styles.icon} underlayColor="transparent">
          <AntDesign name="search1" size={24} color="#463E4D" />
        </TouchableHighlight>
        <TouchableHighlight style={styles.icon} underlayColor="transparent">
          <MaterialIcons name="list-alt" size={24} color="#463E4D" />
        </TouchableHighlight>
      </View>
    </View>
  )
}

export default BottomTab

const styles = StyleSheet.create({
  wrapper: {
    position: 'absolute',
    bottom: 20,
    width: '100%',
    alignItems: 'center',
    // No backgroundColor here to preserve borderRadius look
  },
  bottomContainer: {
    width: '80%',
    backgroundColor: '#13051E',
    height: 60,
    borderRadius: 15,
    elevation: 8,
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    overflow: 'hidden', // clip inside if needed
  },
  icon: {
    paddingHorizontal: 20,
    paddingVertical: 10,
    alignItems: 'center',
    justifyContent: 'center',
  }
})
