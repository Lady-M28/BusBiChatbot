import React, { useState, useCallback, useEffect } from 'react';
import {
  GiftedChat,
  IMessage,
  Bubble,
  BubbleProps,
} from 'react-native-gifted-chat';
import {
  View,
  StyleSheet,
  TouchableOpacity,
  Text,
  Platform,
  KeyboardAvoidingView,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { OPENAI_KEY } from '../../constants/openai';
import { tataData } from '../../constants/tataData';

// Types clairs pour éviter les "any"
interface Props {
  onClose: () => void;
}

export default function BusBiChat({ onClose }: Props) {
  const [messages, setMessages] = useState<IMessage[]>([]);

  // Message d'accueil de Bibi
  useEffect(() => {
    setMessages([
      {
        _id: 'welcome-bibi-001',
        text: "Salam aleikum waaleykum ! Je suis Bibi, ton assistante Bus Bi !\nTu veux savoir quelle ligne TATA prendre ? L’arrêt le plus proche ? Le prix ? Je connais TOUT par cœur wallahi !\nParle-moi en français ou en wolof, je te réponds direct !",
        createdAt: new Date(),
        user: {
          _id: 2,
          name: 'Bibi',
          avatar: 'https://i.imgur.com/7k12Lo2.png', // petit avatar sénégalais
        },
      },
    ]);
  }, []);

  // Recherche intelligente dans les vraies données TATA
  const findLineInfo = (userText: string): string | null => {
    const lower = userText.toLowerCase();
    const found = tataData.filter((line) => {
      const stops = line.roades.map((s) => s.toLowerCase());
      return (
        stops.some((stop) => lower.includes(stop)) ||
        lower.includes(line.ligneNumber.toLowerCase()) ||
        lower.includes(line.startingPoint.toLowerCase()) ||
        lower.includes(line.endpoint.toLowerCase())
      );
    });

    if (found.length === 0) return null;

    return found
      .map(
        (l) => `Ligne ${l.ligneNumber} → ${l.startingPoint} ↔ ${l.endpoint}
Arrêts clés : ${l.roades.slice(0, 8).join(' → ')}${l.roades.length > 8 ? ' → ...' : ''}`
      )
      .join('\n\n');
  };

  // Réponse du bot
  const getBotResponse = async (userText: string) => {
    const lineInfo = findLineInfo(userText);

    try {
      const response = await fetch('https://api.openai.com/v1/chat/completions', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${OPENAI_KEY}`,
        },
        body: JSON.stringify({
          model: 'gpt-4o-mini',
          temperature: 0.85,
          max_tokens: 500,
          messages: [
            {
              role: 'system',
              content: `Tu t’appelles Bibi, assistante 100 % dakaroise, chaleureuse, drôle et ultra positive.
Tu parles français sénégalais + wolof dès que l'utilisateur parle wolof.
Tu tutoies, tu mets plein d'émojis, tu dis "wallahi", "na nga def", "sama way", etc.
Tu DOIS utiliser ces données TATA à 100 % quand l'utilisateur cite un arrêt :
${JSON.stringify(
  tataData.map((l) => ({
    ligne: l.ligneNumber,
    départ: l.startingPoint,
    arrivée: l.endpoint,
    arrêts: l.roades,
  }))
)}
Réponds en MAX 4 phrases, super naturel.
Si tu ne sais pas → dis "Humm je vérifie avec l’équipe, mais appelle le 78 586 58 84!"`,
            },
            {
              role: 'user',
              content: userText + (lineInfo ? `\n\n[INFO TATA TROUVÉE]\n${lineInfo}` : ''),
            },
          ],
        }),
      });

      const data = await response.json();
      const botText = data.choices?.[0]?.message?.content || "Ayy Bibi dafa métit...";

      const botMessage: IMessage = {
        _id: Math.random().toString(36),
        text: botText,
        createdAt: new Date(),
        user: {
          _id: 2,
          name: 'Bibi',
          avatar: 'https://i.imgur.com/7k12Lo2.png',
        },
      };

      setMessages((prev) => GiftedChat.append(prev, [botMessage]));
    } catch (error) {
      const errorMsg: IMessage = {
        _id: Math.random().toString(36),
        text: "Ayy réseau bi dafa métit na ! Réessaie dans 2 secondes, je bouge pas d’ici na !",
        createdAt: new Date(),
        user: { _id: 2, name: 'Bibi' },
      };
      setMessages((prev) => GiftedChat.append(prev, [errorMsg]));
    }
  };

  const onSend = useCallback((newMessages: IMessage[] = []) => {
    setMessages((prev) => GiftedChat.append(prev, newMessages));
    const userText = newMessages[0].text;
    getBotResponse(userText);
  }, []);

  // Bubble personnalisée
  const renderBubble = (props: BubbleProps<IMessage>) => (
    <Bubble
      {...props}
      wrapperStyle={{
        right: { backgroundColor: '#0978e7ff' },
        left: { backgroundColor: '#f5f5f5' },
      }}
      textStyle={{
        right: { color: '#fff' },
        left: { color: '#333' },
      }}
    />
  );

  return (
    <KeyboardAvoidingView
      style={{ flex: 1 }}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      keyboardVerticalOffset={90}
    >
      <View style={styles.header}>
        <TouchableOpacity onPress={onClose}>
          <Ionicons name="close" size={32} color="#FF9F00" />
        </TouchableOpacity>
        <Ionicons name="bus-outline" size={36} color="#FF9F00" style={{ marginLeft: 12 }} />
        <Text style={styles.headerText}>Bibi – Bus Bi</Text>
      </View>

      <GiftedChat
        messages={messages}
        onSend={(messages) => onSend(messages)}
        user={{ _id: 1 }}
        placeholder="Foo beug dem sama kharit ?"
        renderBubble={renderBubble}
        alwaysShowSend
        scrollToBottom
        locale="fr"
      />
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 15,
    backgroundColor: '#fff',
    borderBottomWidth: 1,
    borderColor: '#eee',
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
  },
  headerText: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333',
    marginLeft: 10,
  },
});