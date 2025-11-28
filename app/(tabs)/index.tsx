import React from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
  StatusBar,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import FloatingChatButton from '../components/FloatingChatButton';

export default function Accueil() {
  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#fff" />

      {/* HEADER */}
      <View style={styles.header}>
        <TouchableOpacity>
          <Ionicons name="menu" size={28} color="#0066CC" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Accueil</Text>
        <TouchableOpacity>
          <Ionicons name="notifications-outline" size={28} color="#0066CC" />
        </TouchableOpacity>
      </View>

      {/* MAIN CONTENT */}
      <View style={styles.content}>
        <Text style={styles.welcomeText}>Où veux-tu aller aujourd'hui ?</Text>

        {/* CHAMP DÉPART */}
        <View style={styles.inputContainer}>
          <Ionicons name="location-outline" size={24} color="#0066CC" style={styles.inputIcon} />
          <TextInput
            placeholder="Départ"
            placeholderTextColor="#999"
            style={styles.textInput}
          />
        </View>

        {/* CHAMP DESTINATION */}
        <View style={styles.inputContainer}>
          <Ionicons name="flag-outline" size={24} color="#0066CC" style={styles.inputIcon} />
          <TextInput
            placeholder="Destination"
            placeholderTextColor="#999"
            style={styles.textInput}
          />
        </View>

        {/* BOUTON RECHERCHER */}
        <TouchableOpacity style={styles.searchButton}>
          <Text style={styles.searchButtonText}>RECHERCHER</Text>
        </TouchableOpacity>
      </View>

      {/* BOUTON FLOTTANT BIBI */}
      <FloatingChatButton />

    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingTop: 10,
    paddingBottom: 15,
    borderBottomWidth: 1,
    borderColor: '#0066CC',
  },
  headerTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#0066CC',
  },
  content: {
    flex: 1,
    paddingHorizontal: 30,
    paddingTop: 40,
  },
  welcomeText: {
    fontSize: 18,
    color: '#333',
    marginBottom: 40,
    textAlign: 'center',
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    borderWidth: 2,
    borderColor: '#0066CC',
    borderRadius: 30,
    paddingHorizontal: 20,
    marginBottom: 20,
    height: 60,
    elevation: 3,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 5,
  },
  inputIcon: {
    marginRight: 15,
  },
  textInput: {
    flex: 1,
    fontSize: 17,
    color: '#333',
  },
  searchButton: {
    backgroundColor: '#FFB800',
    height: 60,
    borderRadius: 30,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 20,
    elevation: 6,
    shadowColor: '#000',
    shadowOpacity: 0.2,
    shadowRadius: 8,
  },
  searchButtonText: {
    color: '#fff',
    fontSize: 19,
    fontWeight: 'bold',
  },
});