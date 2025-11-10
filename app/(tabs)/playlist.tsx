import React from 'react';
import { View, Text, TextInput, TouchableOpacity, ScrollView, StyleSheet, StatusBar } from 'react-native';
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';

export default function App() {
  return (
    <ScrollView style={styles.container}>
      <StatusBar barStyle="dark-content" />

      <View style={styles.header}>
        <View style={styles.headerLeft}>
          <MaterialCommunityIcons name="waveform" size={24} color="#0A84FF" />
          <Text style={styles.headerTitle}>HealthCast</Text>
        </View>
        <View style={styles.profilePic}>
          <Ionicons name="person" size={20} color="#fff" />
        </View>
      </View>   

      <ScrollView style={styles.content}>
        <View style={styles.titleSection}>
          <Text style={styles.mainTitle}>Playlists</Text>
          <Text style={styles.subtitle}>Personalized audio-care plans, curated by you</Text>
        </View>

        <View style={styles.searchBar}>
          <Ionicons name="search" size={18} color="#999" />
          <TextInput 
            style={styles.searchInput}
            placeholder="Search for name, symptom or condition..."
            placeholderTextColor="#999"
          />
        </View>

        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>My Playlists (10)</Text>
          <Text style={styles.seeAll}>See all</Text>
        </View>

        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.cardsScroll}>
          <View style={styles.cardContainer}>
            <TouchableOpacity style={styles.card}>
              <View style={styles.cardIconOrange}>
                <Text style={styles.cardEmoji}>🧡</Text>
              </View>
              <Text style={styles.cardTitle}>My Hypertension Daily Plan</Text>
              <View style={styles.cardInfo}>
                <Ionicons name="headset-outline" size={14} color="#999" />
                <Text style={styles.cardEpisodes}>6 Episodes</Text>
              </View>
              <Text style={styles.cardDate}>Updated: 03.06.2025</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.card}>
              <View style={styles.cardIconBlue}>
                <Text style={styles.cardEmoji}>✅</Text>
              </View>
              <Text style={styles.cardTitle}>My Post-Surgery Recovery</Text>
              <View style={styles.cardInfo}>
                <Ionicons name="headset-outline" size={14} color="#999" />
                <Text style={styles.cardEpisodes}>3 Episodes</Text>
              </View>
              <Text style={styles.cardDate}>Updated: 03.06.2025</Text>
            </TouchableOpacity>
          </View>
        </ScrollView>

        <TouchableOpacity style={styles.createButton}>
          <Ionicons name="add-circle-outline" size={20} color="#0A84FF" />
          <Text style={styles.createButtonText}>Create new custom playlist</Text>
        </TouchableOpacity>

        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Doctor-Curated Playlists (12)</Text>
          <Text style={styles.seeAll}>See all</Text>
        </View>

        <TouchableOpacity style={styles.playlistItem}>
          <View style={styles.playlistIconBlue}>
            <MaterialCommunityIcons name="music-note" size={24} color="#5E81F4" />
          </View>
          <View style={styles.playlistInfo}>
            <Text style={styles.playlistTitle}>Chronic Pain</Text>
            <Text style={styles.playlistEpisodes}>8 episodes</Text>
          </View>
          <Ionicons name="chevron-forward" size={20} color="#999" />
        </TouchableOpacity>

        <TouchableOpacity style={styles.playlistItem}>
          <View style={styles.playlistIconPurple}>
            <MaterialCommunityIcons name="music-note" size={24} color="#9B59B6" />
          </View>
          <View style={styles.playlistInfo}>
            <Text style={styles.playlistTitle}>Mindfulness for Sleep</Text>
            <Text style={styles.playlistEpisodes}>8 episodes</Text>
          </View>
          <Ionicons name="chevron-forward" size={20} color="#999" />
        </TouchableOpacity>

        <TouchableOpacity style={styles.playlistItem}>
          <View style={styles.playlistIconRed}>
            <MaterialCommunityIcons name="music-note" size={24} color="#FF6B6B" />
          </View>
          <View style={styles.playlistInfo}>
            <Text style={styles.playlistTitle}>Health Heart Basics</Text>
            <Text style={styles.playlistEpisodes}>12 episodes</Text>
          </View>
          <Ionicons name="chevron-forward" size={20} color="#999" />
        </TouchableOpacity>

        <View style={styles.bottomPadding} />
      </ScrollView>

      
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F5F5',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 15,
    backgroundColor: '#fff',
  },
  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '600',
    marginLeft: 8,
    color: '#000',
  },
  profilePic: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: '#D4A574',
    justifyContent: 'center',
    alignItems: 'center',
  },
  content: {
    flex: 1,
    backgroundColor: '#F8F9FA',
  },
  titleSection: {
    paddingHorizontal: 20,
    paddingTop: 25,
    paddingBottom: 15,
    backgroundColor: '#fff',
  },
  mainTitle: {
    fontSize: 32,
    fontWeight: '700',
    color: '#000',
  },
  subtitle: {
    fontSize: 14,
    color: '#5E6C84',
    marginTop: 5,
  },
  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    marginHorizontal: 20,
    marginTop: 15,
    marginBottom: 20,
    paddingHorizontal: 15,
    paddingVertical: 12,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#E5E5E5',
  },
  searchInput: {
    flex: 1,
    marginLeft: 10,
    fontSize: 15,
    color: '#000',
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    marginBottom: 15,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#000',
  },
  seeAll: {
    fontSize: 14,
    color: '#0A84FF',
  },
  cardsScroll: {
    paddingLeft: 20,
  },
  cardContainer: {
    flexDirection: 'row',
    paddingRight: 20,
  },
  card: {
    width: 150,
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 15,
    marginRight: 12,
  },
  cardIconOrange: {
    width: 60,
    height: 60,
    borderRadius: 12,
    backgroundColor: '#FFF3E0',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 12,
  },
  cardIconBlue: {
    width: 60,
    height: 60,
    borderRadius: 12,
    backgroundColor: '#E3F2FD',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 12,
  },
  cardEmoji: {
    fontSize: 30,
  },
  cardTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#000',
    marginBottom: 8,
  },
  cardInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 6,
  },
  cardEpisodes: {
    fontSize: 12,
    color: '#999',
    marginLeft: 5,
  },
  cardDate: {
    fontSize: 11,
    color: '#999',
  },
  createButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#fff',
    marginHorizontal: 20,
    marginTop: 15,
    marginBottom: 25,
    paddingVertical: 15,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#0A84FF',
    borderStyle: 'dashed',
  },
  createButtonText: {
    fontSize: 15,
    color: '#0A84FF',
    marginLeft: 8,
    fontWeight: '500',
  },
  playlistItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 15,
    backgroundColor: '#fff',
    borderBottomWidth: 1,
    borderBottomColor: '#F0F0F0',
  },
  playlistIconBlue: {
    width: 50,
    height: 50,
    borderRadius: 8,
    backgroundColor: '#E8EEFF',
    justifyContent: 'center',
    alignItems: 'center',
  },
  playlistIconPurple: {
    width: 50,
    height: 50,
    borderRadius: 8,
    backgroundColor: '#F0E8FF',
    justifyContent: 'center',
    alignItems: 'center',
  },
  playlistIconRed: {
    width: 50,
    height: 50,
    borderRadius: 8,
    backgroundColor: '#FFE8E8',
    justifyContent: 'center',
    alignItems: 'center',
  },
  playlistInfo: {
    flex: 1,
    marginLeft: 15,
  },
  playlistTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#000',
  },
  playlistEpisodes: {
    fontSize: 13,
    color: '#999',
    marginTop: 4,
  },
  bottomPadding: {
    height: 30,
  },
  bottomNav: {
    flexDirection: 'row',
    backgroundColor: '#fff',
    paddingVertical: 10,
    borderTopWidth: 1,
    borderTopColor: '#E5E5E5',
  },
  navItem: {
    flex: 1,
    alignItems: 'center',
  },
  navTextActive: {
    fontSize: 11,
    color: '#0A84FF',
    marginTop: 4,
  },
  navText: {
    fontSize: 11,
    color: '#999',
    marginTop: 4,
  },
});