import React, { useState, useRef } from 'react';
import {
  View,
  TextInput,
  TouchableOpacity,
  Image,
  StyleSheet,
  ScrollView,
  Keyboard,
  Platform,
} from 'react-native';
import RightTalkContent from './RightTalkContent';
import LeftTalkContent from './LeftTalkContent';

const ChatItem = () => {
  const [chat, setChat] = useState('');
  const [messages, setMessages] = useState([
    { id: 1, text: '안녕하세요! 상대방 메시지입니다.', sender: 'other' },
    { id: 2, text: '반갑습니다. 제가 보낸 메시지입니다.', sender: 'self' },
  ]);

  const scrollViewRef = useRef(null);

  // 메시지 전송
  const onSendMessage = () => {
    if (!chat.trim()) return;
    const newMessage = { id: Date.now(), text: chat.trim(), sender: 'self' };
    setMessages(prev => [...prev, newMessage]);
    setChat('');
  };

  // 스크롤 자동 이동
  const scrollToBottom = () => {
    if (scrollViewRef.current)
      scrollViewRef.current.scrollToEnd({ animated: true });
  };

  return (
    <View style={styles.container}>
      {/* 메시지 영역 */}
      <ScrollView
        style={styles.messageContainer}
        ref={scrollViewRef}
        onContentSizeChange={scrollToBottom}
        contentContainerStyle={{ paddingBottom: 100 }}
        keyboardShouldPersistTaps="handled"
      >
        {messages.map(item =>
          item.sender === 'self' ? (
            <RightTalkContent key={item.id} message={item.text} />
          ) : (
            <LeftTalkContent key={item.id} message={item.text} />
          ),
        )}
      </ScrollView>

      {/* 입력창 고정 영역 */}
      <View style={styles.inputContainer}>
        <TextInput
          placeholder="채팅을 입력하세요"
          style={styles.input}
          value={chat}
          onChangeText={setChat}
          onSubmitEditing={onSendMessage}
        />
        <TouchableOpacity style={styles.sendButton} onPress={onSendMessage}>
          <Image
            source={require('../../assets/images/Send.png')}
            style={styles.sendIcon}
          />
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F5F5F5' },
  messageContainer: {
    flex: 1,
    backgroundColor: '#E9F4FF',
    padding: 10,
  },
  inputContainer: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0, // 항상 바닥 고정
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 15,
    paddingVertical: 10,
    backgroundColor: '#fff',
    borderTopLeftRadius: 30,
    borderTopRightRadius: 30,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: -2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 5,
  },
  input: {
    flex: 1,
    fontSize: 16,
    paddingVertical: 8,
    paddingHorizontal: 12,
    backgroundColor: 'transparent',
  },
  sendButton: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: '#4C8ADB',
    justifyContent: 'center',
    alignItems: 'center',
    marginLeft: 10,
  },
  sendIcon: { width: 24, height: 24, tintColor: '#fff' },
});

export default ChatItem;
