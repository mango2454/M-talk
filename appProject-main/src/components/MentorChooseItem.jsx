import React, { useState, useEffect } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Alert } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import apiClient from '../api/apiClient';

const MentorChooseItem = ({ jobValue }) => {
  const navigation = useNavigation();
  const [mentors, setMentors] = useState([]);

  useEffect(() => {
    console.log('✅ jobValue 전달 확인:', jobValue);

    const fetchMentors = async () => {
      try {
        const response = await apiClient.get('/mentors');

        // 전체 멘토 데이터에서 value 포함되어야 함
        const mentorData = response.data.map(m => ({
          ...m,
          value: m.value || '', // 혹시 서버에서 value 누락 시 대비
        }));

        // jobValue가 있으면 필터링, 없으면 전체
        const filteredMentors = jobValue
          ? mentorData.filter(
              mentor => mentor.value?.trim() === jobValue?.trim(),
            )
          : mentorData;

        setMentors(filteredMentors);
      } catch (error) {
        console.error('멘토 목록 로드 실패:', error);
      }
    };

    fetchMentors();
  }, [jobValue]);

  const handleSendMessage = async mentor => {
    try {
      const myId = await AsyncStorage.getItem('myId');

      if (!myId) {
        Alert.alert('오류', '로그인 정보가 없습니다. 다시 로그인해주세요.');
        return;
      }

      console.log(`[채팅 요청] 나(ID:${myId}) -> 멘토(ID:${mentor.id})`);

      const response = await apiClient.post('/chats', {
        myId: Number(myId),
        partnerId: mentor.id,
      });

      const { roomId } = response.data;

      if (!roomId) {
        Alert.alert('오류', '채팅방 번호를 받아오지 못했습니다.');
        return;
      }

      navigation.navigate('Chat', {
        roomId,
        mentorName: mentor.name,
      });
    } catch (error) {
      console.error('채팅방 생성 실패:', error);
      Alert.alert('오류', '채팅방을 열 수 없습니다.');
    }
  };

  if (mentors.length === 0) {
    return (
      <View style={{ padding: 20 }}>
        <Text>선택한 분야의 멘토가 없습니다.</Text>
      </View>
    );
  }

  return (
    <View>
      {mentors.map(item => (
        <View style={styles.mentorContainer} key={item.id}>
          <View style={styles.Top}>
            <View style={styles.profile} />
            <View style={{ flex: 1, marginLeft: 10 }}>
              <Text style={styles.nameText}>{item.name}</Text>
              <Text style={styles.jobText}>{item.job}</Text>
            </View>
            <TouchableOpacity
              style={styles.TopBtn}
              onPress={() => navigation.navigate('Mentor', { id: item.id })}
            >
              <Text style={styles.TopBtnText}>프로필 보기</Text>
            </TouchableOpacity>
          </View>

          <View style={styles.Bottom}>
            <Text style={{ fontWeight: 'bold' }}>{item.status}</Text>

            <TouchableOpacity
              style={styles.BottomBtn}
              onPress={() => handleSendMessage(item)}
            >
              <Text style={{ color: '#fff', lineHeight: 40 }}>
                메시지 보내기
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      ))}
    </View>
  );
};

const styles = StyleSheet.create({
  mentorContainer: {
    borderWidth: 1,
    borderColor: 'black',
    width: 400,
    height: 190,
    borderRadius: 30,
    marginBottom: 40,
    backgroundColor: 'white',
    paddingLeft: 10,
    paddingRight: 10
  },
  profile: { width: 40, height: 40, backgroundColor: 'blue', borderRadius: 50 },
  Top: {
    height: 90,
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    borderBottomWidth: 1,
    borderBottomColor: 'black',
  },
  TopBtn: {
    width: 100,
    height: 40,
    backgroundColor: '#2A76DA',
    borderRadius: 10,
    justifyContent: 'center',
  },
  TopBtnText: { color: 'white', textAlign: 'center', lineHeight: 40 },
  Bottom: {
    height: 90,
    flexDirection: 'column',
    justifyContent: 'space-around',
    marginLeft: 40,
  },
  BottomBtn: {
    flexDirection: 'row',
    width: 300,
    height: 40,
    backgroundColor: '#2A76DA',
    borderRadius: 10,
    justifyContent: 'center',
  },
});

export default MentorChooseItem;
