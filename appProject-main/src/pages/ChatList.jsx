import React, { useState, useEffect, useContext } from 'react';
import {
  View,
  TouchableOpacity,
  Image,
  Text,
  StyleSheet,
  ScrollView,
  ActivityIndicator,
  Alert
} from 'react-native';
import { useNavigation, useIsFocused } from '@react-navigation/native';
import AsyncStorage from '@react-native-async-storage/async-storage'; // ⭐️ 추가
import BottomBar from '../components/BottomBar';
import ChatListItem from '../components/ChatListItem';
import apiClient from '../api/apiClient';
import { userContext } from '../Context/userContext';
import MenteeBottomBar from '../components/MenteeBottomBar';
import { useRoute } from '@react-navigation/native';

const ChatList = () => {
  const navigation = useNavigation();
  const isFocused = useIsFocused(); 
  const [chatRooms, setChatRooms] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  const {jobValue} = useContext(userContext)


  const fetchChatRooms = async () => {
    try {
      // 1. 내 ID 가져오기
      const myId = await AsyncStorage.getItem('myId');
      if (!myId) {
        Alert.alert("오류", "로그인 정보가 없습니다.");
        return;
      }

      // 2. 서버에 내 ID를 달아서 요청 (GET /chats?userId=101)
      const response = await apiClient.get(`/chats?userId=${myId}`);
      setChatRooms(response.data);

    } catch (error) {
      console.error("목록 로드 실패:", error);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    if (isFocused) {
      fetchChatRooms();
    }
  }, [isFocused]);

  const renderContent = () => {
    if (isLoading) return <ActivityIndicator size="large" color="#1A60Bc" style={{marginTop: 50}} />;
    
    if (!chatRooms || chatRooms.length === 0) {
        return <Text style={{textAlign: 'center', marginTop: 50}}>참여중인 대화가 없습니다.</Text>;
    }

    return chatRooms.map((room, index) => (
        <TouchableOpacity
          key={room.id || index}
          onPress={() => {
            navigation.navigate('Chat', {
              roomId: room.id,
              mentorName: room.otherParticipant?.nickname || '상대방',
            });
          }}
        >
          <ChatListItem roomInfo={room} />
        </TouchableOpacity>
    ));
  };

  const route = useRoute();
  const role = route.params?.role;

  return (
    <View style={styles.containers}>
      <View style={styles.header}>
        <TouchableOpacity
          onPress={() => navigation.goBack()}
          style={styles.arrowButton}
        >
          <Image
            source={require('../../assets/images/arrow.png')}
            style={styles.arrowImage}
          />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Message</Text>
      </View>

      <ScrollView
        style={styles.content}
        contentContainerStyle={{ padding: 20 }}
      >
        {renderContent()}
      </ScrollView>

      {/* 하단바 */}
      {role === 'mentor' ? (
        <BottomBar/>
      ) : (
        <MenteeBottomBar />
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  containers: { flex: 1, backgroundColor: '#83b8e9ff' },
  header: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    backgroundColor: '#83b8e9ff',
    paddingHorizontal: 15,
    position: 'relative',
    height: 130,
    paddingBottom: 15,
  },
  arrowButton: { position: 'absolute', left: 15, bottom: 20 },
  arrowImage: { width: 40, height: 40 },
  headerTitle: {
    flex: 1,
    textAlign: 'center',
    fontSize: 30,
    fontWeight: 'bold',
    color: '#1A60Bc',
    marginBottom: 15,
  },
  content: {
    flex: 1,
    backgroundColor: '#F5F5F5',
    borderTopLeftRadius: 60,
    borderTopRightRadius: 60,
  },
  bottomBar: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: 100,
    backgroundColor: '#1A60BC',
    alignItems: 'center',
    borderTopWidth: 1,
    borderTopColor: '#ccc',
  },
  
});

export default ChatList;