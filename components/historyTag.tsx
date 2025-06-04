import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';
import HistoryCard from './historyCard';
import FontAwesome5 from '@expo/vector-icons/FontAwesome5';
import Ionicons from '@expo/vector-icons/Ionicons';
import FontAwesome6 from '@expo/vector-icons/FontAwesome6';
import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import HistoryTab from './historyTabs';
import Octicons from '@expo/vector-icons/Octicons';
import SimpleLineIcons from '@expo/vector-icons/SimpleLineIcons';
import CustomButton from './button';
import BottomTab from './bottomTab';
const Tags = () => {
  return (
    <View>
    <Text style={styles.title}>Emotions</Text>    
        <View style={styles.emotions}>
    <HistoryCard title='Happiness' logo={<FontAwesome5 name="smile" size={30} color="white" />} entries={42} customStyles={{width:'48%'}}/>
    <HistoryCard title='Anxiety' logo={<MaterialCommunityIcons name="emoticon-confused-outline" size={30} color="white"/>} customStyles={{width:'48%'}} entries={28}/>
    </View>
    <Text style={styles.title}>Relationship</Text>
    <View style={styles.emotions}>
    <HistoryCard title='Partner' logo={<MaterialCommunityIcons name="mother-heart" size={30} color="white" />} entries={36} customStyles={{width:'48%'}}/>
    <HistoryCard title='Family' logo={<MaterialIcons name="family-restroom" size={30} color="white" />} customStyles={{width:'48%'}} entries={24}/>
    
    </View>
    <Text style={styles.title}>Activities</Text>
    <HistoryTab title='Meditation' entries={15} logo={<FontAwesome6 name="heart" size={24} color="white" />}/>
    <HistoryTab title='Travel' entries={22} logo={<SimpleLineIcons name="plane" size={24} color="white" />}/>
    <HistoryTab title='Couple Moodboard: Wedding' entries={31} logo={<MaterialCommunityIcons name="google-circles" size={24} color="white" />}/>

<View style={{marginVertical:10}}></View>
    <Text style={styles.title}>AI Generated Insights</Text>
    <HistoryTab title='Personal Growth' entries={15} logo={<FontAwesome6 name="sun-plant-wilt" size={24} color="white" />}/>
    <HistoryTab title='Recurring Themes' entries={22} logo={<Ionicons name="contrast" size={24} color="white" />}/>
    <HistoryTab title='Couple Moodboard: Wedding' entries={31} logo={<Octicons name="sun" size={24} color="white" />}/>

<View style={styles.suggestionBox}>
    <Text style={styles.titleSuggestion}>Smart Tag Suggestions</Text>
    <Text style={styles.description}>AI has analyzed your recent entries and suggests creating tags for 'Career Goals','Morning Routing', and 'Creative Project'.
    </Text>
    <View style={styles.suggestionButtons}>
    <CustomButton title='Create Tags' customStyles={{width:'30%',borderRadius:15}} customTextStyles={{color:'gray'}}/>
    <CustomButton title='Dismiss'  customStyles={{width:'30%',borderRadius:15}} customTextStyles={{color:'gray'}}/>
    </View>
</View>


    </View>
  )
}

export default Tags

const styles = StyleSheet.create({
    title:{
        color:'white',
        fontFamily:'sans-serif',
        fontWeight:'bold',
        fontSize:20,
        marginBottom:5
    },
    emotions:{
        flexDirection:'row',
        margin:10,
        justifyContent:'space-between',
        flexWrap:'wrap'
    },
    suggestionBox:{
        backgroundColor:'#3B1C57',
        borderRadius:10,
        elevation:10,
        marginTop:15,
        marginBottom:25
    },

    titleSuggestion:{
        color:'white',
        fontWeight:'bold',
        fontSize:17,
        padding:10
    },
    description:{
        color:'gray',
   
        paddingHorizontal:10,

    },
    suggestionButtons:{
        flexDirection:'row',
        justifyContent:'flex-end'
    }
})