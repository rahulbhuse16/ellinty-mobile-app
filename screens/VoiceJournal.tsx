import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, TextInput, ActivityIndicator } from 'react-native';
import { Ionicons, Feather } from '@expo/vector-icons';
import { CircleFade } from 'react-native-animated-spinkit';

// Replace with your real API endpoint
const API_URL = 'https://your-api.com/voice-journal';

const fetchVoiceJournalData = async () => {
  const response = await fetch(API_URL);
  if (!response.ok) throw new Error('Failed to fetch');
  return await response.json();
};

const VoiceJournal = () => {
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [search, setSearch] = useState('');

  useEffect(() => {
    setLoading(true);
    fetchVoiceJournalData()
      .then((d) => {
        setData(d);
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message || 'Error');
        setLoading(false);
      });
  }, []);

  if (loading) {
    return (
      <View style={[styles.container, { justifyContent: 'center', alignItems: 'center' }]}> 
        <CircleFade color="#A084E8" size={40} />
      </View>
    );
  }
  
  

  // Filter entries by search
  const filterEntries = (entries: any[]) =>
    entries?.filter(e => e.title.toLowerCase().includes(search.toLowerCase()));

  return (
    <View style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Search */}
        <View style={styles.searchRow}>
          <Ionicons name="search" size={18} color="#B0A9C7" style={{ marginLeft: 8, marginRight: 4 }} />
          <TextInput
            style={styles.searchInput}
            placeholder="Search.."
            placeholderTextColor="#B0A9C7"
            value={search}
            onChangeText={setSearch}
          />
        </View>
        {/* Voice Journal Card */}
        <View style={styles.journalCard}>
          <View style={styles.journalCardHeader}>
            <Ionicons name="mic" size={22} color="#A084E8" style={{ marginRight: 10 }} />
            <View style={{ flex: 1 }}>
              <Text style={styles.journalTitle}>Voice Journal</Text>
              <Text style={styles.journalDesc}>{data?.journalDesc || "No Description"}</Text>
            </View>
            <TouchableOpacity style={styles.journalSendBtn}><Text style={styles.journalSendBtnText}>Send</Text></TouchableOpacity>
            <TouchableOpacity style={styles.journalNewBtn}><Text style={styles.journalNewBtnText}>New Entry</Text></TouchableOpacity>
          </View>
          <View style={styles.journalTabsRow}>
            <TouchableOpacity style={styles.journalTabActive}><Text style={styles.journalTabTextActive}>Write</Text></TouchableOpacity>
            <TouchableOpacity style={styles.journalTab}><Text style={styles.journalTabText}>Assess</Text></TouchableOpacity>
            <TouchableOpacity style={styles.journalTab}><Text style={styles.journalTabText}>Tags</Text></TouchableOpacity>
          </View>
        </View>
        {/* Today's Entries */}
        <Text style={styles.sectionTitle}>Today's Entries</Text>
        {filterEntries(data?.todaysEntries)?.map((entry: any, idx: number) => (
          <View key={idx} style={styles.entryRow}>
            <Ionicons name="heart" size={18} color="#A084E8" style={{ marginRight: 8 }} />
            <Text style={styles.entryTitle}>{entry.title}</Text>
            <Text style={styles.entryTime}>{entry.time}</Text>
            <TouchableOpacity style={styles.entryIconBtn}><Feather name="more-horizontal" size={18} color="#B0A9C7" /></TouchableOpacity>
          </View>
        ))}
        {/* Yesterday's Entries */}
        <Text style={styles.sectionTitle}>Yesterday</Text>
        {filterEntries(data?.yesterdayEntries)?.map((entry: any, idx: number) => (
          <View key={idx} style={styles.entryRow}>
            <Ionicons name="heart" size={18} color="#A084E8" style={{ marginRight: 8 }} />
            <Text style={styles.entryTitle}>{entry.title}</Text>
            <Text style={styles.entryTime}>{entry.time}</Text>
            <TouchableOpacity style={styles.entryIconBtn}><Feather name="more-horizontal" size={18} color="#B0A9C7" /></TouchableOpacity>
          </View>
        ))}
        {/* All Insights */}
        <Text style={styles.sectionTitle}>All Insights</Text>
        <View style={styles.insightCard}>
          <Ionicons name="analytics" size={18} color="#A084E8" style={{ marginRight: 8 }} />
          <View style={{ flex: 1 }}>
            <Text style={styles.insightTitle}>{data?.insight?.title}</Text>
            <Text style={styles.insightDesc}>{data?.insight?.desc}</Text>
          </View>
          <TouchableOpacity style={styles.insightBtn}><Text style={styles.insightBtnText}>View Details</Text></TouchableOpacity>
        </View>
        {/* Meta Notes */}
        <Text style={styles.sectionTitle}>Meta Notes</Text>
        <View style={styles.metaCard}>
          <Ionicons name="document-text" size={18} color="#A084E8" style={{ marginRight: 8 }} />
          <View style={{ flex: 1 }}>
            <Text style={styles.metaTitle}>{data?.meta?.title}</Text>
            <Text style={styles.metaDesc}>{data?.meta?.desc}</Text>
          </View>
          <TouchableOpacity style={styles.metaBtn}><Text style={styles.metaBtnText}>View Notes</Text></TouchableOpacity>
        </View>
        {/* Couple Journal */}
        <Text style={styles.sectionTitle}>Couple Journal</Text>
        <View style={styles.coupleCard}>
          <Ionicons name="people" size={18} color="#A084E8" style={{ marginRight: 8 }} />
          <View style={{ flex: 1 }}>
            <Text style={styles.coupleTitle}>{data?.couple?.title}</Text>
            <Text style={styles.coupleDesc}>{data?.couple?.desc}</Text>
          </View>
          <TouchableOpacity style={styles.coupleBtn}><Text style={styles.coupleBtnText}>View Journal</Text></TouchableOpacity>
        </View>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#18122B',
  },
  searchRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#2D264B',
    borderRadius: 14,
    marginHorizontal: 16,
    marginTop: 18,
    marginBottom: 10,
    paddingVertical: 6,
    paddingRight: 8,
  },
  searchInput: {
    flex: 1,
    color: '#fff',
    fontSize: 15,
    fontFamily: 'Comfortaa-Regular',
    paddingVertical: 6,
    paddingHorizontal: 8,
  },
  journalCard: {
    backgroundColor: '#393053',
    borderRadius: 18,
    marginHorizontal: 16,
    marginBottom: 16,
    padding: 18,
  },
  journalCardHeader: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 8,
  },
  journalTitle: {
    color: '#A084E8',
    fontSize: 16,
    fontFamily: 'Comfortaa-Bold',
    marginBottom: 2,
  },
  journalDesc: {
    color: '#fff',
    fontSize: 13,
    fontFamily: 'Comfortaa-Regular',
    marginBottom: 2,
  },
  journalSendBtn: {
    backgroundColor: '#2D264B',
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 6,
    alignSelf: 'flex-start',
    marginLeft: 8,
  },
  journalSendBtnText: {
    color: '#A084E8',
    fontSize: 13,
    fontFamily: 'Comfortaa-Bold',
  },
  journalNewBtn: {
    backgroundColor: '#A084E8',
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 6,
    alignSelf: 'flex-start',
    marginLeft: 8,
  },
  journalNewBtnText: {
    color: '#fff',
    fontSize: 13,
    fontFamily: 'Comfortaa-Bold',
  },
  journalTabsRow: {
    flexDirection: 'row',
    marginTop: 8,
    marginBottom: 2,
  },
  journalTab: {
    backgroundColor: '#2D264B',
    borderRadius: 8,
    paddingHorizontal: 16,
    paddingVertical: 8,
    marginRight: 8,
  },
  journalTabActive: {
    backgroundColor: '#A084E8',
    borderRadius: 8,
    paddingHorizontal: 16,
    paddingVertical: 8,
    marginRight: 8,
  },
  journalTabText: {
    color: '#A084E8',
    fontSize: 14,
    fontFamily: 'Comfortaa-Bold',
  },
  journalTabTextActive: {
    color: '#fff',
    fontSize: 14,
    fontFamily: 'Comfortaa-Bold',
  },
  sectionTitle: {
    color: '#A084E8',
    fontSize: 15,
    fontFamily: 'Comfortaa-Bold',
    marginLeft: 22,
    marginBottom: 8,
    marginTop: 8,
  },
  entryRow: {
    backgroundColor: '#393053',
    borderRadius: 14,
    marginHorizontal: 16,
    marginBottom: 10,
    padding: 14,
    flexDirection: 'row',
    alignItems: 'center',
  },
  entryTitle: {
    color: '#fff',
    fontSize: 15,
    fontFamily: 'Comfortaa-Bold',
    flex: 1,
  },
  entryTime: {
    color: '#B0A9C7',
    fontSize: 13,
    fontFamily: 'Comfortaa-Regular',
    marginLeft: 8,
    marginRight: 8,
  },
  entryIconBtn: {
    padding: 4,
    borderRadius: 8,
  },
  insightCard: {
    backgroundColor: '#393053',
    borderRadius: 14,
    marginHorizontal: 16,
    marginBottom: 10,
    padding: 14,
    flexDirection: 'row',
    alignItems: 'center',
  },
  insightTitle: {
    color: '#A084E8',
    fontSize: 15,
    fontFamily: 'Comfortaa-Bold',
    marginBottom: 2,
  },
  insightDesc: {
    color: '#fff',
    fontSize: 13,
    fontFamily: 'Comfortaa-Regular',
    marginBottom: 2,
  },
  insightBtn: {
    backgroundColor: '#2D264B',
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 6,
    alignSelf: 'flex-start',
    marginLeft: 8,
  },
  insightBtnText: {
    color: '#A084E8',
    fontSize: 13,
    fontFamily: 'Comfortaa-Bold',
  },
  metaCard: {
    backgroundColor: '#393053',
    borderRadius: 14,
    marginHorizontal: 16,
    marginBottom: 10,
    padding: 14,
    flexDirection: 'row',
    alignItems: 'center',
  },
  metaTitle: {
    color: '#A084E8',
    fontSize: 15,
    fontFamily: 'Comfortaa-Bold',
    marginBottom: 2,
  },
  metaDesc: {
    color: '#fff',
    fontSize: 13,
    fontFamily: 'Comfortaa-Regular',
    marginBottom: 2,
  },
  metaBtn: {
    backgroundColor: '#2D264B',
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 6,
    alignSelf: 'flex-start',
    marginLeft: 8,
  },
  metaBtnText: {
    color: '#A084E8',
    fontSize: 13,
    fontFamily: 'Comfortaa-Bold',
  },
  coupleCard: {
    backgroundColor: '#393053',
    borderRadius: 14,
    marginHorizontal: 16,
    marginBottom: 24,
    padding: 14,
    flexDirection: 'row',
    alignItems: 'center',
  },
  coupleTitle: {
    color: '#A084E8',
    fontSize: 15,
    fontFamily: 'Comfortaa-Bold',
    marginBottom: 2,
  },
  coupleDesc: {
    color: '#fff',
    fontSize: 13,
    fontFamily: 'Comfortaa-Regular',
    marginBottom: 2,
  },
  coupleBtn: {
    backgroundColor: '#A084E8',
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 6,
    alignSelf: 'flex-start',
    marginLeft: 8,
  },
  coupleBtnText: {
    color: '#fff',
    fontSize: 13,
    fontFamily: 'Comfortaa-Bold',
  },
});

export default VoiceJournal;


