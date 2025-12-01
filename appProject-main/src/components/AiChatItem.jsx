import React, { useState, useEffect, useRef } from 'react';
import {
  View,
  TextInput,
  TouchableOpacity,
  Image,
  StyleSheet,
  Text,
  ScrollView,
  Animated,
} from 'react-native';

const AiChatItem = () => {
  const [ai, setAi] = useState('');
  const [loading, setLoading] = useState(false);
  const [messages, setMessages] = useState([]);
  const scrollRef = useRef();

  /** =====================================================
   *  🔵 파도타기(...) 3점 애니메이션
   ===================================================== */
  const dot1 = useRef(new Animated.Value(0)).current;
  const dot2 = useRef(new Animated.Value(0)).current;
  const dot3 = useRef(new Animated.Value(0)).current;

  const createWave = anim =>
    Animated.sequence([
      Animated.timing(anim, {
        toValue: -6,
        duration: 250,
        useNativeDriver: true,
      }),
      Animated.timing(anim, {
        toValue: 0,
        duration: 250,
        useNativeDriver: true,
      }),
    ]);

  const startWaveAnimation = () => {
    Animated.loop(
      Animated.stagger(150, [
        createWave(dot1),
        createWave(dot2),
        createWave(dot3),
      ]),
    ).start();
  };

  useEffect(() => {
    if (loading) startWaveAnimation();
  }, [loading]);

  /** =====================================================
   * 🔤 AI 타이핑 효과
   ===================================================== */
  const typingTextRef = useRef('');
  const [typingText, setTypingText] = useState('');

  const startTypingEffect = fullText => {
    typingTextRef.current = '';
    setTypingText('');

    let i = 0;
    const interval = setInterval(() => {
      typingTextRef.current += fullText[i];
      setTypingText(typingTextRef.current);

      i++;
      if (i >= fullText.length) {
        clearInterval(interval);
      }

      scrollRef.current?.scrollToEnd({ animated: true });
    }, 20);
  };

  /** =====================================================
   * 📩 메시지 전송
   ===================================================== */
  const sendMessage = async () => {
    if (!ai.trim()) return;

    const userMessage = {
      id: Date.now(),
      type: 'user',
      text: ai,
    };

    setMessages(prev => [...prev, userMessage]);
    setAi('');
    setLoading(true);

    setTimeout(() => scrollRef.current?.scrollToEnd({ animated: true }), 50);

    try {
      const res = await fetch('http://10.0.2.2:3000/gemini', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: userMessage.text }),
      });

      const data = await res.json();

      const aiMessage = {
        id: Date.now() + 1,
        type: 'ai',
        text: 'typing',
      };

      setMessages(prev => [...prev, aiMessage]);
      setLoading(false);

      startTypingEffect(data.answer);

      setTimeout(() => {
        setMessages(prev =>
          prev.map(m =>
            m.id === aiMessage.id ? { ...m, text: data.answer } : m,
          ),
        );
      }, data.answer.length * 20 + 10);
    } catch (err) {
      console.log('AI 응답 오류:', err);
      setLoading(false);
    }

    setTimeout(() => scrollRef.current?.scrollToEnd({ animated: true }), 50);
  };

  /** =====================================================
   *  🎨 UI 렌더링
   ===================================================== */
  return (
    <View style={AiChatItemStyle.container}>
      <ScrollView
        ref={scrollRef}
        style={{ flex: 1 }}
        contentContainerStyle={{ paddingBottom: 60, paddingTop: 10 }}
      >
        {messages.map(msg => (
          <View
            key={msg.id}
            style={[
              msg.type === 'user'
                ? AiChatItemStyle.userBubble
                : AiChatItemStyle.aiBubble,
            ]}
          >
            <Text
              style={
                msg.type === 'user'
                  ? AiChatItemStyle.userText
                  : AiChatItemStyle.aiText
              }
            >
              {msg.text === 'typing' ? typingText : msg.text}
            </Text>
          </View>
        ))}

        {loading && (
          <View style={AiChatItemStyle.aiBubble}>
            <View style={{ flexDirection: 'row' }}>
              <Animated.Text
                style={[
                  AiChatItemStyle.aiText,
                  { transform: [{ translateY: dot1 }] },
                ]}
              >
                .
              </Animated.Text>
              <Animated.Text
                style={[
                  AiChatItemStyle.aiText,
                  { transform: [{ translateY: dot2 }] },
                ]}
              >
                .
              </Animated.Text>
              <Animated.Text
                style={[
                  AiChatItemStyle.aiText,
                  { transform: [{ translateY: dot3 }] },
                ]}
              >
                .
              </Animated.Text>
            </View>
          </View>
        )}
      </ScrollView>

      <View style={AiChatItemStyle.SendChat}>
        <TextInput
          placeholder="채팅을 입력하세요"
          style={AiChatItemStyle.input}
          onChangeText={setAi}
          value={ai}
        />
        <TouchableOpacity
          style={AiChatItemStyle.sendButton}
          onPress={sendMessage}
        >
          <Image
            source={require('../../assets/images/Send.png')}
            style={AiChatItemStyle.sendIcon}
          />
        </TouchableOpacity>
      </View>
    </View>
  );
};

const AiChatItemStyle = StyleSheet.create({
  container: { flex: 1, paddingHorizontal: 10, paddingBottom: 30 },

  userBubble: {
    alignSelf: 'flex-end',
    backgroundColor: '#4C8ADB',
    padding: 12,
    borderRadius: 15,
    marginVertical: 5,
    maxWidth: '75%',
  },
  userText: { color: '#fff', fontSize: 16 },

  aiBubble: {
    alignSelf: 'flex-start',
    backgroundColor: '#E7EBEF',
    padding: 12,
    borderRadius: 15,
    marginVertical: 5,
    maxWidth: '75%',
  },
  aiText: { color: '#333', fontSize: 16 },

  SendChat: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 15,
    paddingVertical: 10,
    backgroundColor: '#E7EBEF',
    borderRadius: 30,
    height: 60,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },

  input: { flex: 1, fontSize: 16, paddingVertical: 8, paddingHorizontal: 12 },

  sendButton: {
    width: 45,
    height: 45,
    borderRadius: 22.5,
    backgroundColor: '#4C8ADB',
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 3,
    elevation: 4,
  },

  sendIcon: { width: 20, height: 20, tintColor: '#fff' },
});

export default AiChatItem;
