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
                     <Text style={styles.mainTitle}>Understand medical</Text>
                          <Text style={styles.mainTitle}>conditions with</Text>
                                 <Text style={styles.mainTitleBlue}>doctor-approved audio</Text>
                        </View>

                  <TouchableOpacity style={styles.browseButton}>
                    <Text style={styles.browseButtonText}>Browse Library</Text>
                    </TouchableOpacity>

                  <View style={styles.searchBar}>
                    <Ionicons name="search" size={18} color="#999" />
                     <TextInput 
                       style={styles.searchInput}
                        placeholder="Search for symptom or condition..."
                         placeholderTextColor="#999"
                     />
                    </View>

                  <View style={styles.tagsContainer}>
                      <View style={styles.tag}>
                      <View style={styles.tagDot} />
                       <Text style={styles.tagText}>Asthma</Text>
                        </View>
                   <View style={styles.tag}>
                  <View style={styles.tagDotGreen} />
                      <Text style={styles.tagText}>Chest pain</Text>
             </View>
                  <View style={styles.tag}>
                   <View style={styles.tagDotRed} />
                   <Text style={styles.tagText}>Heart diseases</Text>
                     </View>
                   </View>

                  <Text style={styles.sectionTitle}>Browse by category</Text>
                <View style={styles.categoryContainer}>
          <TouchableOpacity style={styles.categoryCard}>
                     <View style={styles.categoryIconBody}>
                    <MaterialCommunityIcons name="lungs" size={40} color="#4ECDC4" />
                     </View>
                    <Text style={styles.categoryText}>Body</Text>
                     </TouchableOpacity>

                    <TouchableOpacity style={styles.categoryCard}>
                     <View style={styles.categoryIconSymptoms}>
                     <Ionicons name="heart-outline" size={40} color="#FF6B6B" />
                       </View>
                         <Text style={styles.categoryText}>Symptoms</Text>
                        </TouchableOpacity>

                    <TouchableOpacity style={styles.categoryCard}>
                       <View style={styles.categoryIconTreatment}>
                       <Ionicons name="bandage-outline" size={40} color="#9B59B6" />
                        </View>
                              <Text style={styles.categoryText}>Treatment</Text>
                     </TouchableOpacity>
                    </View>

                  <View style={styles.playlistHeader}>
                   <Text style={styles.sectionTitle}>Doctor-curated playlists</Text>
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
                              <Text style={styles.playlistEpisodes}>6 episodes</Text>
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
       backgroundColor: '#fff',
        },
        titleSection: {
        paddingHorizontal: 20,
           paddingTop: 25,
           paddingBottom: 20,
         },
        mainTitle: {
         fontSize: 28,
         fontWeight: '700',
          color: '#000',
   },
        mainTitleBlue: {
         fontSize: 28,
        fontWeight: '700',
             color: '#0A84FF',
           },
           browseButton: {
            backgroundColor: '#0A84FF',
                  marginHorizontal: 20,
                paddingVertical: 15,
                 borderRadius: 12,
               alignItems: 'center',
     },
          browseButtonText: {
             color: '#fff',
             fontSize: 16,
              fontWeight: '600',
           },
          searchBar: {
            flexDirection: 'row',
              alignItems: 'center',
               backgroundColor: '#F5F5F5',
             marginHorizontal: 20,
                    marginTop: 20,
               paddingHorizontal: 15,
                    paddingVertical: 12,
               borderRadius: 10,
          },
           searchInput: {
               flex: 1,
             marginLeft: 10,
            fontSize: 15,
              color: '#000',
            },
          tagsContainer: {
         flexDirection: 'row',
              paddingHorizontal: 20,
               marginTop: 15,
               flexWrap: 'wrap',
           },
         tag: {
            flexDirection: 'row',
            alignItems: 'center',
            marginRight: 15,
          marginBottom: 10,
          },
        tagDot: {
             width: 8,
            height: 8,
            borderRadius: 4,
           backgroundColor: '#FFA500',
            marginRight: 6,
              },
       tagDotGreen: {
           width: 8,
       height: 8,
       borderRadius: 4,
           backgroundColor: '#4CD964',
           marginRight: 6,
       },
        tagDotRed: {
            width: 8,
            height: 8,
         borderRadius: 4,
           backgroundColor: '#FF3B30',
           marginRight: 6,
          },
         tagText: {
         fontSize: 14,
          color: '#666',
        },
        sectionTitle: {
           fontSize: 18,
       fontWeight: '600',
        color: '#000',
        paddingHorizontal: 20,
         marginTop: 25,
       marginBottom: 15,
     },
      categoryContainer: {
       flexDirection: 'row',
        paddingHorizontal: 20,
      justifyContent: 'space-between',
     },
      categoryCard: {
       alignItems: 'center',
      width: '30%',
  },
      categoryIconBody: {
      width: 70,
      height: 70,
      borderRadius: 12,
        backgroundColor: '#E0F7F7',
        justifyContent: 'center',
         alignItems: 'center',
  },
     categoryIconSymptoms: {
       width: 70,
     height: 70,
     borderRadius: 12,
    backgroundColor: '#FFE8E8',
    justifyContent: 'center',
    alignItems: 'center',
  },
    categoryIconTreatment: {
     width: 70,
     height: 70,
     borderRadius: 12,
     backgroundColor: '#F0E8FF',
     justifyContent: 'center',
     alignItems: 'center',
  },
    categoryText: {
     marginTop: 8,
     fontSize: 14,
    color: '#000',
    fontWeight: '500',
  },
     playlistHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    marginTop: 25,
    marginBottom: 15,
  },
    seeAll: {
    fontSize: 14,
    color: '#0A84FF',
  },
    playlistItem: {
      flexDirection: 'row',
      alignItems: 'center',
      paddingHorizontal: 20,
       paddingVertical: 15,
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