import React, { useState } from 'react';
import {
  TouchableOpacity,
  StyleSheet,
  Modal,               
  View,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import BusBiChat from './chat/BusBiChat';

export default function FloatingChatButton() {
  const [modalVisible, setModalVisible] = useState(false);

  return (
    <>
      {/* Bouton flottant */}
      <TouchableOpacity
        style={styles.floating}
        onPress={() => setModalVisible(true)}
      >
        <Ionicons name="chatbubble-ellipses" size={32} color="white" />
      </TouchableOpacity>
      
      {/* Modal du chat */}
      <Modal
        animationType="slide"
        transparent={false}
        visible={modalVisible}
        onRequestClose={() => setModalVisible(false)}
      >
        <BusBiChat onClose={() => setModalVisible(false)} />
      </Modal>
    </>
  );
}

const styles = StyleSheet.create({
  floating: {
    position: 'absolute',
    bottom: 100,
    right: 20,
    backgroundColor: '#FF9F00',
    width: 64,
    height: 64,
    borderRadius: 32,
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 10,
    shadowColor: '#000',
    shadowOpacity: 0.3,
    shadowRadius: 8,
    zIndex: 1000,
  },
});