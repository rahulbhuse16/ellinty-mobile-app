import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, Image, ScrollView, TouchableOpacity, ActivityIndicator } from 'react-native';
import { Ionicons, Feather, MaterialCommunityIcons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';

// Mock API function
const fetchCanvasData = async () => {
  return new Promise(resolve => setTimeout(() => resolve({
    canvasItems: [
      {
        id: 1,
        type: 'image',
        image: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb',
        note: 'The way you look at me still gives me butterflies in my stomach.',
        song: 'Our song (Perfect)\nby Ed Sheeran',
        audio: true,
      },
      {
        id: 2,
        type: 'image',
        image: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb',
        note: '',
        song: '',
        audio: true,
      },
    ],
    pages: [
      { id: 1, label: 'Page1' },
      { id: 2, label: 'Page2' },
    ],
    sharedWith: [
      { id: 1, name: 'Alex', avatar: 'https://randomuser.me/api/portraits/men/32.jpg' },
      { id: 2, name: 'Sam', avatar: 'https://randomuser.me/api/portraits/women/44.jpg' },
    ],
  }), 900));
};

const RelationShipCanvas = () => {
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchCanvasData().then((d: any) => {
      setData(d);
      setLoading(false);
    });
  }, []);

  if (loading || !data) {
    return (
      <View style={[styles.container, { justifyContent: 'center', alignItems: 'center' }]}> 
        <ActivityIndicator color="#A084E8" size="large" />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Header */}
        <Text style={styles.headerTitle}>Relationship Canvas</Text>
        {/* Canvas Items */}
        <View style={styles.canvasCard}>
          <View style={styles.canvasItemsRow}>
            {data.canvasItems.map((item: any, idx: number) => (
              <View key={item.id} style={styles.canvasItemWrap}>
                <Image source={{ uri: item.image }} style={styles.canvasImg} />
                {item.note ? (
                  <View style={styles.canvasNoteBox}>
                    <Text style={styles.canvasNoteText}>{item.note}</Text>
                  </View>
                ) : null}
                {item.song ? (
                  <View style={styles.canvasSongBox}>
                    <Text style={styles.canvasSongText}>{item.song}</Text>
                  </View>
                ) : null}
                {item.audio && (
                  <Ionicons name="musical-notes" size={18} color="#fff" style={styles.canvasAudioIcon} />
                )}
              </View>
            ))}
          </View>
          <View style={styles.canvasActionsRow}>
            <TouchableOpacity style={styles.canvasActionBtn}><Feather name="edit-2" size={18} color="#B0A9C7" /></TouchableOpacity>
            <TouchableOpacity style={styles.canvasActionBtn}><Feather name="more-horizontal" size={18} color="#B0A9C7" /></TouchableOpacity>
          </View>
        </View>
        {/* Add to Canvas */}
        <Text style={styles.sectionTitle}>Add to Canvas</Text>
        <View style={styles.addToCanvasRow}>
          <TouchableOpacity style={styles.addToCanvasBtn}><Ionicons name="image" size={22} color="#A084E8" /><Text style={styles.addToCanvasBtnText}>Photo</Text></TouchableOpacity>
          <TouchableOpacity style={styles.addToCanvasBtn}><Ionicons name="videocam" size={22} color="#A084E8" /><Text style={styles.addToCanvasBtnText}>Video</Text></TouchableOpacity>
          <TouchableOpacity style={styles.addToCanvasBtn}><Ionicons name="musical-notes" size={22} color="#A084E8" /><Text style={styles.addToCanvasBtnText}>Audio</Text></TouchableOpacity>
        </View>
        {/* Canvas Pages */}
        <Text style={styles.sectionTitle}>Canvas Pages</Text>
        <View style={styles.pagesRow}>
          {data.pages.map((p: any) => (
            <TouchableOpacity key={p.id} style={styles.pageBtn}><Text style={styles.pageBtnText}>{p.label}</Text></TouchableOpacity>
          ))}
          <TouchableOpacity style={styles.pageBtnAdd}><Ionicons name="add" size={20} color="#A084E8" /><Text style={styles.pageBtnAddText}>Add more</Text></TouchableOpacity>
        </View>
        {/* Share Canvas */}
        <Text style={styles.sectionTitle}>Share Canvas</Text>
        <View style={styles.shareRow}>
          <TouchableOpacity style={styles.shareBtn}><MaterialCommunityIcons name="file-export-outline" size={20} color="#fff" /><Text style={styles.shareBtnText}>Export Pdf</Text></TouchableOpacity>
          <TouchableOpacity style={styles.shareBtn}><Feather name="link" size={20} color="#fff" /><Text style={styles.shareBtnText}>Share Link</Text></TouchableOpacity>
        </View>
        <View style={styles.sharedWithRow}>
          <View style={styles.sharedAvatarsRow}>
            {data.sharedWith.map((p: any) => (
              <Image key={p.id} source={{ uri: p.avatar }} style={styles.sharedAvatar} />
            ))}
            <TouchableOpacity style={styles.addPeopleBtn}><Ionicons name="add" size={18} color="#A084E8" /></TouchableOpacity>
          </View>
          <Text style={styles.sharedWithText}>Shared with {data.sharedWith.length} people</Text>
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
  headerTitle: {
    color: '#fff',
    fontSize: 20,
    fontFamily: 'Comfortaa-Bold',
    marginTop: 18,
    marginBottom: 10,
    marginLeft: 18,
  },
  canvasCard: {
    backgroundColor: '#393053',
    borderRadius: 18,
    marginHorizontal: 16,
    marginBottom: 16,
    padding: 18,
  },
  canvasItemsRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 10,
    gap: 18,
  },
  canvasItemWrap: {
    position: 'relative',
    marginRight: 8,
  },
  canvasImg: {
    width: 110,
    height: 90,
    borderRadius: 12,
    marginBottom: 4,
  },
  canvasNoteBox: {
    position: 'absolute',
    top: 8,
    right: 8,
    backgroundColor: '#2D264B',
    borderRadius: 8,
    padding: 8,
    maxWidth: 110,
    zIndex: 2,
  },
  canvasNoteText: {
    color: '#fff',
    fontSize: 13,
    fontFamily: 'Comfortaa-Regular',
  },
  canvasSongBox: {
    position: 'absolute',
    bottom: 8,
    left: 8,
    backgroundColor: '#2D264B',
    borderRadius: 8,
    padding: 6,
    maxWidth: 110,
    zIndex: 2,
  },
  canvasSongText: {
    color: '#fff',
    fontSize: 12,
    fontFamily: 'Comfortaa-Regular',
  },
  canvasAudioIcon: {
    position: 'absolute',
    bottom: 8,
    right: 8,
    backgroundColor: '#A084E8',
    borderRadius: 10,
    padding: 2,
    zIndex: 2,
  },
  canvasActionsRow: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    gap: 10,
  },
  canvasActionBtn: {
    backgroundColor: '#2D264B',
    borderRadius: 8,
    padding: 8,
    marginLeft: 8,
  },
  sectionTitle: {
    color: '#A084E8',
    fontSize: 15,
    fontFamily: 'Comfortaa-Bold',
    marginLeft: 22,
    marginBottom: 8,
    marginTop: 8,
  },
  addToCanvasRow: {
    flexDirection: 'row',
    marginHorizontal: 16,
    marginBottom: 10,
    gap: 12,
  },
  addToCanvasBtn: {
    flex: 1,
    backgroundColor: '#2D264B',
    borderRadius: 10,
    alignItems: 'center',
    paddingVertical: 14,
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 6,
  },
  addToCanvasBtnText: {
    color: '#A084E8',
    fontSize: 15,
    fontFamily: 'Comfortaa-Bold',
    marginLeft: 6,
  },
  pagesRow: {
    flexDirection: 'row',
    marginHorizontal: 16,
    marginBottom: 10,
    gap: 10,
  },
  pageBtn: {
    backgroundColor: '#2D264B',
    borderRadius: 10,
    paddingVertical: 12,
    paddingHorizontal: 18,
    marginRight: 8,
  },
  pageBtnText: {
    color: '#fff',
    fontSize: 15,
    fontFamily: 'Comfortaa-Bold',
  },
  pageBtnAdd: {
    backgroundColor: '#18122B',
    borderRadius: 10,
    paddingVertical: 12,
    paddingHorizontal: 18,
    borderWidth: 1.5,
    borderColor: '#A084E8',
    flexDirection: 'row',
    alignItems: 'center',
    marginRight: 8,
  },
  pageBtnAddText: {
    color: '#A084E8',
    fontSize: 15,
    fontFamily: 'Comfortaa-Bold',
    marginLeft: 4,
  },
  shareRow: {
    flexDirection: 'row',
    marginHorizontal: 16,
    marginBottom: 10,
    gap: 12,
  },
  shareBtn: {
    flex: 1,
    backgroundColor: '#A084E8',
    borderRadius: 10,
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'center',
    paddingVertical: 14,
    gap: 6,
    marginRight: 8,
  },
  shareBtnText: {
    color: '#fff',
    fontSize: 15,
    fontFamily: 'Comfortaa-Bold',
    marginLeft: 6,
  },
  sharedWithRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginHorizontal: 16,
    marginBottom: 24,
    marginTop: 2,
    justifyContent: 'space-between',
  },
  sharedAvatarsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 0,
  },
  sharedAvatar: {
    width: 32,
    height: 32,
    borderRadius: 16,
    borderWidth: 2,
    borderColor: '#A084E8',
    marginRight: -8,
    backgroundColor: '#2D264B',
  },
  addPeopleBtn: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: '#2D264B',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: '#A084E8',
    marginLeft: 2,
  },
  sharedWithText: {
    color: '#B0A9C7',
    fontSize: 13,
    fontFamily: 'Comfortaa-Regular',
    marginLeft: 8,
  },
});

export default RelationShipCanvas;


