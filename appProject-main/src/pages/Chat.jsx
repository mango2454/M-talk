import React, { useState, useEffect, useRef } from 'react';
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  StyleSheet,
  TextInput,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
  ActivityIndicator,
  Alert
} from 'react-native';
import { useRoute, useNavigation } from '@react-navigation/native';
import AsyncStorage from '@react-native-async-storage/async-storage'; // ⭐️ 추가
import io from 'socket.io-client';
import apiClient from '../api/apiClient';

const Chat = () => {
  const route = useRoute();
  const navigation = useNavigation();
  
  const params = route.params || {};
  const { roomId, mentorName } = params;

  const [messages, setMessages] = useState([]);
  const [newMessage, setNewMessage] = useState('');
  const [myId, setMyId] = useState(null); // ⭐️ 내 ID 저장할 상태
  const [isLoading, setIsLoading] = useState(true);
  
  const socketRef = useRef(null);
  const scrollViewRef = useRef(null);

  // 1. 로그인한 내 정보 가져오기 (AsyncStorage)
  useEffect(() => {
    const getMyInfo = async () => {
      try {
        const id = await AsyncStorage.getItem('myId');
        if (id) {
          setMyId(Number(id)); // 문자열을 숫자로 변환
          console.log("🔑 현재 로그인한 사용자 ID:", id);
        }
      } catch (e) {
        console.error("ID 로드 실패:", e);
      }
    };
    getMyInfo();
  }, []);

  // 2. 방 ID 체크 및 초기화
  useEffect(() => {
    if (!roomId) {
      Alert.alert("오류", "잘못된 접근입니다.");
      navigation.goBack();
      return;
    }
  }, [roomId]);

  // 3. API 데이터 로드 + 소켓 연결
  useEffect(() => {
    if (!roomId || !myId) return; // 내 ID가 로드될 때까지 대기

    // (1) 이전 대화 내용 불러오기
    const fetchMessages = async () => {
      try {
        const response = await apiClient.get(`/chats/${roomId}/messages`);
        setMessages(response.data || []);
      } catch (error) {
        console.log("메시지 로드 실패:", error);
      } finally {
        setIsLoading(false);
      }
    };
    fetchMessages();

    // (2) 소켓 연결
    socketRef.current = io('http://10.0.2.2:3000');
    const socket = socketRef.current;

    socket.on('connect', () => {
      console.log(`✅ 소켓 연결됨. Room: ${roomId}`);
      socket.emit('joinRoom', roomId);
    });

    socket.on('receiveMessage', (msg) => {
      console.log("📩 메시지 수신:", msg);
      setMessages(prev => [...prev, msg]);
    });

    return () => {
      socket.disconnect();
    };
  }, [roomId, myId]); // myId가 로드된 후에 실행

  // 스크롤 자동 내리기
  useEffect(() => {
    if (scrollViewRef.current) {
        setTimeout(() => {
            scrollViewRef.current.scrollToEnd({ animated: true });
        }, 100);
    }
  }, [messages]);

  const handleSendMessage = () => {
    if (!newMessage.trim() || !roomId || !myId) return;

    const messageData = {
      roomId: Number(roomId),
      senderId: myId, // ⭐️ 고정값(1) 대신 실제 내 ID 사용
      text: newMessage,
    };

    if (socketRef.current) {
        socketRef.current.emit('sendMessage', messageData);
    }
    setNewMessage('');
  };

  if (isLoading || !myId) {
    return (
        <View style={styles.center}>
            <ActivityIndicator size="large" color="#2A76DA" />
        </View>
    );
  }

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === "ios" ? "padding" : "height"}
      keyboardVerticalOffset={Platform.OS === "ios" ? 100 : 0}
    >
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.arrowButton}>
          <Image source={require('../../assets/images/arrow.png')} style={styles.arrowImage} />
        </TouchableOpacity>
        <View style={styles.profileBox}></View>
        <Text style={styles.mentorName}>{mentorName || '채팅방'}</Text>
      </View>

      <ScrollView 
        ref={scrollViewRef}
        style={styles.chatContainer}
        contentContainerStyle={styles.chatContentContainer}
      >
        {messages.length === 0 ? (
            <Text style={styles.emptyText}>대화 내용이 없습니다.</Text>
        ) : (
            messages.map((msg, index) => (
            <View
                key={index}
                style={[
                  styles.messageBubble,
                  // ⭐️ 내 ID와 보낸 사람 ID 비교
                  msg.senderId === myId ? styles.myMessage : styles.otherMessage
                ]}
            >
                <Text style={msg.senderId === myId ? styles.myMessageText : styles.otherMessageText}>
                  {msg.text}
                </Text>
            </View>
            ))
        )}
      </ScrollView>

      <View style={styles.inputContainer}>
        <TextInput
          style={styles.input}
          value={newMessage}
          onChangeText={setNewMessage}
          placeholder="메시지를 입력하세요..."
        />
        <TouchableOpacity style={styles.sendButton} onPress={handleSendMessage}>
          <Text style={styles.sendButtonText}>전송</Text>
        </TouchableOpacity>
      </View>
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  center: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  header: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#fff', borderBottomWidth: 1, borderBottomColor: '#ddd', paddingVertical: 10, paddingHorizontal: 15, paddingTop: Platform.OS === 'ios' ? 50 : 20, height: 100 },
  arrowButton: { marginRight: 10 },
  arrowImage: { width: 40, height: 40 },
  profileBox: { width: 40, height: 40, borderRadius: 20, backgroundColor: '#2A76DA', marginRight: 10 },
  mentorName: { fontSize: 20, fontWeight: 'bold' },
  chatContainer: { flex: 1, backgroundColor: '#F5F5F5' },
  chatContentContainer: { padding: 10, paddingBottom: 20 },
  emptyText: { textAlign: 'center', marginTop: 50, color: '#999' },
  messageBubble: { padding: 10, borderRadius: 20, marginBottom: 10, maxWidth: '80%' },
  myMessage: { backgroundColor: '#2A76DA', alignSelf: 'flex-end' },
  otherMessage: { backgroundColor: '#fff', alignSelf: 'flex-start', borderWidth: 1, borderColor: '#e0e0e0' },
  myMessageText: { color: 'white' },
  otherMessageText: { color: 'black' },
  inputContainer: { flexDirection: 'row', padding: 10, borderTopWidth: 1, borderTopColor: '#ddd', backgroundColor: '#fff' },
  input: { flex: 1, height: 40, borderColor: '#ccc', borderWidth: 1, borderRadius: 20, paddingHorizontal: 15, marginRight: 10 },
  sendButton: { justifyContent: 'center', alignItems: 'center', backgroundColor: '#2A76DA', paddingHorizontal: 20, borderRadius: 20 },
  sendButtonText: { color: 'white', fontWeight: 'bold' },
});

export default Chat;