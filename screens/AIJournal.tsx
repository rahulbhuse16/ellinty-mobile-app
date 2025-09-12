import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, TextInput, ActivityIndicator, FlatList } from 'react-native';
import { Ionicons, Feather } from '@expo/vector-icons';
import { CircleFade } from 'react-native-animated-spinkit';

// Replace with your real API endpoint
const API_URL = 'https://your-api.com/ai-journal';

const fetchAIJournaldata = async () => {
  const response = await fetch(API_URL);
  if (!response.ok) throw new Error('Failed to fetch');
  return await response.json();
};

const TABS = [
  { key: 'journal', label: 'AI Journal' },
  { key: 'entry', label: 'Entry' },
  { key: 'archive', label: 'Archive' },
  { key: 'tags', label: 'Tags' },
];

const AIJournal = () => {
  const [data, setdata] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [tab, setTab] = useState('journal');
  const [search, setSearch] = useState('');

  useEffect(() => {
    setLoading(true);
    fetchAIJournaldata?.()
      .then((d) => {
        setdata?.(d);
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
        <CircleFade color="#A084E8" style={{
          alignSelf:"center"
        }} />
      </View>
    );
  }
  

  // Tab: AI Journal Home
  const renderJournalTab = () => (
    <ScrollView showsVerticalScrollIndicator={false}>
      {/* Search & Header */}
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
      {/* AI Journal Card */}
      <View style={styles.journalCard}>
        <View style={styles.journalCardHeader}>
          <Ionicons name="mic" size={22} color="#A084E8" style={{ marginRight: 10 }} />
          <View style={{ flex: 1 }}>
            <Text style={styles.journalTitle}>AI Journal</Text>
            <Text style={styles.journalDesc}>{data?.journalDesc}</Text>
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
      {/* Recent Entries */}
      <Text style={styles.sectionTitle}>Recent Entries</Text>
      <FlatList
        data={data?.recentEntries}
        keyExtractor={item => item.id.toString()}
        renderItem={({ item }) => (
          <View style={styles.entryRow}>
            <Ionicons name="heart" size={18} color="#A084E8" style={{ marginRight: 8 }} />
            <Text style={styles.entryTitle}>{item.title}</Text>
            <Text style={styles.entryTime}>{item.time}</Text>
            <TouchableOpacity style={styles.entryIconBtn}><Feather name="more-horizontal" size={18} color="#B0A9C7" /></TouchableOpacity>
          </View>
        )}
        style={{ marginBottom: 10 }}
      />
      {/* AI Insights */}
      <View style={styles.aiInsightsCard}>
        <Text style={styles.aiInsightsTitle}>AI Insights</Text>
        <Text style={styles.aiInsightsDesc}>{data?.aiInsights.desc}</Text>
        <View style={styles.aiInsightsGraph} />
      </View>
      {/* Mood Graph */}
      <View style={styles.moodCard}>
        <Text style={styles.moodTitle}>Mood Graph</Text>
        <View style={styles.moodGraph} />
      </View>
    </ScrollView>
  );

  // Tab: Entry/Transcript
  const renderEntryTab = () => (
    <ScrollView showsVerticalScrollIndicator={false}>
      <View style={styles.entryDetailCard}>
        <Text style={styles.entryDetailTitle}>{data?.entryDetail.title}</Text>
        <Text style={styles.entryDetailDate}>{data?.entryDetail.date}</Text>
        <Text style={styles.entryDetailText}>{data?.entryDetail.text}</Text>
        <TouchableOpacity style={styles.entryDetailAudioBtn}><Ionicons name="play" size={18} color="#fff" /><Text style={styles.entryDetailAudioBtnText}>Play Audio</Text></TouchableOpacity>
      </View>
      {/* Meta Notes */}
      <View style={styles.metaCard}>
        <Ionicons name="document-text" size={18} color="#A084E8" style={{ marginRight: 8 }} />
        <View style={{ flex: 1 }}>
          <Text style={styles.metaTitle}>{data?.meta.title}</Text>
          <Text style={styles.metaDesc}>{data?.meta.desc}</Text>
        </View>
        <TouchableOpacity style={styles.metaBtn}><Text style={styles.metaBtnText}>View Notes</Text></TouchableOpacity>
      </View>
      {/* Smart Tags */}
      <View style={styles.smartTagsCard}>
        <Text style={styles.smartTagsTitle}>Smart Tags</Text>
        <View style={styles.smartTagsRow}>
          {data?.smartTags.map((tag: any) => (
            <TouchableOpacity key={tag} style={styles.smartTagBtn}><Text style={styles.smartTagBtnText}>{tag}</Text></TouchableOpacity>
          ))}
        </View>
      </View>
    </ScrollView>
  );

  // Tab: Archive/History
  const renderArchiveTab = () => (
    <ScrollView showsVerticalScrollIndicator={false}>
      <Text style={styles.sectionTitle}>Recently Archived</Text>
      <FlatList
        data={data?.recentlyArchived}
        keyExtractor={item => item.id.toString()}
        renderItem={({ item }) => (
          <View style={styles.entryRow}>
            <Ionicons name="archive" size={18} color="#A084E8" style={{ marginRight: 8 }} />
            <Text style={styles.entryTitle}>{item.title}</Text>
            <Text style={styles.entryTime}>{item.time}</Text>
            <TouchableOpacity style={styles.entryIconBtn}><Feather name="more-horizontal" size={18} color="#B0A9C7" /></TouchableOpacity>
          </View>
        )}
        style={{ marginBottom: 10 }}
      />
      <Text style={styles.sectionTitle}>Therapy & Coaching</Text>
      <FlatList
        data={data?.therapyCoaching}
        keyExtractor={item => item.id.toString()}
        renderItem={({ item }) => (
          <View style={styles.entryRow}>
            <Ionicons name="medkit" size={18} color="#A084E8" style={{ marginRight: 8 }} />
            <Text style={styles.entryTitle}>{item.title}</Text>
            <Text style={styles.entryTime}>{item.time}</Text>
            <TouchableOpacity style={styles.entryIconBtn}><Feather name="more-horizontal" size={18} color="#B0A9C7" /></TouchableOpacity>
          </View>
        )}
        style={{ marginBottom: 10 }}
      />
      <Text style={styles.sectionTitle}>Older Archives</Text>
      <FlatList
        data={data?.olderArchives}
        keyExtractor={item => item.id.toString()}
        renderItem={({ item }) => (
          <View style={styles.entryRow}>
            <Ionicons name="archive-outline" size={18} color="#A084E8" style={{ marginRight: 8 }} />
            <Text style={styles.entryTitle}>{item.title}</Text>
            <Text style={styles.entryTime}>{item.time}</Text>
            <TouchableOpacity style={styles.entryIconBtn}><Feather name="more-horizontal" size={18} color="#B0A9C7" /></TouchableOpacity>
          </View>
        )}
        style={{ marginBottom: 10 }}
      />
      <View style={styles.archiveMgmtCard}>
        <Text style={styles.archiveMgmtTitle}>Archive Management</Text>
        <TouchableOpacity style={styles.archiveMgmtBtn}><Text style={styles.archiveMgmtBtnText}>Manage</Text></TouchableOpacity>
      </View>
    </ScrollView>
  );

  // Tab: Tags/Emotions
  const renderTagsTab = () => (
    <ScrollView showsVerticalScrollIndicator={false}>
      <Text style={styles.sectionTitle}>Emotions</Text>
      <View style={styles.tagsRow}>
        {data?.emotions.map((em: any) => (
          <TouchableOpacity key={em} style={styles.tagBtn}><Text style={styles.tagBtnText}>{em}</Text></TouchableOpacity>
        ))}
      </View>
      <Text style={styles.sectionTitle}>Activities</Text>
      <View style={styles.tagsRow}>
        {data?.activities.map((act: any) => (
          <TouchableOpacity key={act} style={styles.tagBtn}><Text style={styles.tagBtnText}>{act}</Text></TouchableOpacity>
        ))}
      </View>
      <Text style={styles.sectionTitle}>AI Governance Insights</Text>
      <View style={styles.tagsRow}>
        {data?.aiGovernance.map((ins: any) => (
          <TouchableOpacity key={ins} style={styles.tagBtn}><Text style={styles.tagBtnText}>{ins}</Text></TouchableOpacity>
        ))}
      </View>
      <Text style={styles.sectionTitle}>Smart Tag Suggestions</Text>
      <View style={styles.tagsRow}>
        {data?.smartTagSuggestions.map((tag: any) => (
          <TouchableOpacity key={tag} style={styles.tagBtn}><Text style={styles.tagBtnText}>{tag}</Text></TouchableOpacity>
        ))}
      </View>
    </ScrollView>
  );

  return (
    <View style={styles.container}>
      {/* Top Tabs */}
      <View style={styles.tabsRow}>
        {TABS.map(t => (
          <TouchableOpacity
            key={t.key}
            style={[styles.tabBtn, tab === t.key && styles.tabBtnActive]}
            onPress={() => setTab(t.key)}
          >
            <Text style={[styles.tabBtnText, tab === t.key && styles.tabBtnTextActive]}>{t.label}</Text>
          </TouchableOpacity>
        ))}
      </View>
      {/* Tab Content */}
      {tab === 'journal' && renderJournalTab()}
      {tab === 'entry' && renderEntryTab()}
      {tab === 'archive' && renderArchiveTab()}
      {tab === 'tags' && renderTagsTab()}
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#18122B' },
  tabsRow: {
    flexDirection: 'row',
    backgroundColor: '#2D264B',
    borderRadius: 14,
    marginHorizontal: 16,
    marginTop: 18,
    marginBottom: 10,
    padding: 4,
  },
  tabBtn: {
    flex: 1,
    borderRadius: 10,
    paddingVertical: 10,
    alignItems: 'center',
    backgroundColor: 'transparent',
  },
  tabBtnActive: {
    backgroundColor: '#A084E8',
  },
  tabBtnText: {
    color: '#B0A9C7',
    fontSize: 15,
    fontFamily: 'Comfortaa-Bold',
  },
  tabBtnTextActive: {
    color: '#fff',
  },
  searchRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#2D264B',
    borderRadius: 14,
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
  aiInsightsCard: {
    backgroundColor: '#393053',
    borderRadius: 14,
    marginHorizontal: 16,
    marginBottom: 10,
    padding: 14,
  },
  aiInsightsTitle: {
    color: '#A084E8',
    fontSize: 15,
    fontFamily: 'Comfortaa-Bold',
    marginBottom: 2,
  },
  aiInsightsDesc: {
    color: '#fff',
    fontSize: 13,
    fontFamily: 'Comfortaa-Regular',
    marginBottom: 2,
  },
  aiInsightsGraph: {
    height: 40,
    backgroundColor: '#2D264B',
    borderRadius: 8,
    marginTop: 8,
  },
  moodCard: {
    backgroundColor: '#393053',
    borderRadius: 14,
    marginHorizontal: 16,
    marginBottom: 24,
    padding: 14,
  },
  moodTitle: {
    color: '#A084E8',
    fontSize: 15,
    fontFamily: 'Comfortaa-Bold',
    marginBottom: 2,
  },
  moodGraph: {
    height: 40,
    backgroundColor: '#2D264B',
    borderRadius: 8,
    marginTop: 8,
  },
  entryDetailCard: {
    backgroundColor: '#393053',
    borderRadius: 18,
    marginHorizontal: 16,
    marginBottom: 16,
    padding: 18,
  },
  entryDetailTitle: {
    color: '#A084E8',
    fontSize: 16,
    fontFamily: 'Comfortaa-Bold',
    marginBottom: 2,
  },
  entryDetailDate: {
    color: '#B0A9C7',
    fontSize: 13,
    fontFamily: 'Comfortaa-Regular',
    marginBottom: 8,
  },
  entryDetailText: {
    color: '#fff',
    fontSize: 14,
    fontFamily: 'Comfortaa-Regular',
    marginBottom: 12,
  },
  entryDetailAudioBtn: {
    backgroundColor: '#A084E8',
    borderRadius: 8,
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    paddingVertical: 8,
    paddingHorizontal: 16,
  },
  entryDetailAudioBtnText: {
    color: '#fff',
    fontSize: 14,
    fontFamily: 'Comfortaa-Bold',
    marginLeft: 8,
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
  smartTagsCard: {
    backgroundColor: '#393053',
    borderRadius: 14,
    marginHorizontal: 16,
    marginBottom: 10,
    padding: 14,
  },
  smartTagsTitle: {
    color: '#A084E8',
    fontSize: 15,
    fontFamily: 'Comfortaa-Bold',
    marginBottom: 2,
  },
  smartTagsRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginTop: 8,
  },
  smartTagBtn: {
    backgroundColor: '#2D264B',
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 6,
    marginRight: 8,
    marginBottom: 8,
  },
  smartTagBtnText: {
    color: '#A084E8',
    fontSize: 13,
    fontFamily: 'Comfortaa-Bold',
  },
  archiveMgmtCard: {
    backgroundColor: '#393053',
    borderRadius: 14,
    marginHorizontal: 16,
    marginBottom: 24,
    padding: 14,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  archiveMgmtTitle: {
    color: '#A084E8',
    fontSize: 15,
    fontFamily: 'Comfortaa-Bold',
  },
  archiveMgmtBtn: {
    backgroundColor: '#A084E8',
    borderRadius: 8,
    paddingHorizontal: 16,
    paddingVertical: 8,
  },
  archiveMgmtBtnText: {
    color: '#fff',
    fontSize: 14,
    fontFamily: 'Comfortaa-Bold',
  },
  tagsRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginHorizontal: 16,
    marginBottom: 10,
  },
  tagBtn: {
    backgroundColor: '#2D264B',
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 6,
    marginRight: 8,
    marginBottom: 8,
  },
  tagBtnText: {
    color: '#A084E8',
    fontSize: 13,
    fontFamily: 'Comfortaa-Bold',
  },
});

export default AIJournal;


