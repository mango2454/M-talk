import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Image,
  Alert,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import apiClient from '../api/apiClient';

const MentorItem = ({ mentor }) => {
  const navigation = useNavigation();

  const handleGoBack = () => {
    navigation.goBack();
  };

  const handleSendMessage = async () => {
    try {
      const myId = await AsyncStorage.getItem('myId');

      if (!myId) {
        Alert.alert('오류', '로그인 정보가 없습니다. 다시 로그인해주세요.');
        return;
      }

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

  return (
    <View style={MentorItemStyle.container}>
      {/* 상단 뒤로가기 */}
      <View style={MentorItemStyle.header}>
        <TouchableOpacity
          onPress={handleGoBack}
          style={MentorItemStyle.backBtn}
        >
          <Image
            source={require('../../assets/images/arrow.png')}
            style={MentorItemStyle.backIcon}
          />
          <Text style={MentorItemStyle.backText}>목록으로 돌아가기</Text>
        </TouchableOpacity>
      </View>

      {/* MentorItem 내용 */}
      <View style={MentorItemStyle.MentorItem}>
        <View style={MentorItemStyle.MentorItemTop}>
          <View style={MentorItemStyle.MentorProfile}></View>

          <View>
            <Text style={MentorItemStyle.name}>{mentor.name}</Text>
            <Text style={MentorItemStyle.job}>{mentor.job}</Text>
          </View>

          <TouchableOpacity
            style={MentorItemStyle.MsgBtn}
            onPress={handleSendMessage}
          >
            <Text style={MentorItemStyle.BtnTxt}>메세지 보내기</Text>
          </TouchableOpacity>
        </View>

        {/* 학력 정보 */}
        <View style={MentorItemStyle.status}>
          <Text style={MentorItemStyle.Title}>학력 정보</Text>
          <Text style={MentorItemStyle.subTitle}>{mentor.status}</Text>
        </View>

        {/* 🔥 전문 분야 → skills 사용 */}
        <View style={MentorItemStyle.field}>
          <Text style={MentorItemStyle.Title}>전문분야</Text>
          <View style={MentorItemStyle.list}>
            {mentor.skills?.map((skill, index) => (
              <View key={index} style={MentorItemStyle.listItem}>
                <Text style={MentorItemStyle.ItemListTxt}>{skill}</Text>
              </View>
            ))}
          </View>
        </View>

        {/* 소개 */}
        <View style={MentorItemStyle.introduce}>
          <Text style={MentorItemStyle.Title}>소개</Text>
          <Text style={MentorItemStyle.subTitle}>{mentor.introduction}</Text>
        </View>

        {/* 경력 */}
        <View style={MentorItemStyle.career}>
          <Text style={MentorItemStyle.Title}>경력</Text>
          <Text style={MentorItemStyle.subTitle}>{mentor.career}</Text>
        </View>
      </View>
    </View>
  );
};

const MentorItemStyle = StyleSheet.create({
  container: { paddingTop: 50 },
  header: {
    width: '90%',
    flexDirection: 'row',
    alignSelf: 'flex-start',
    marginBottom: 10,
    marginLeft: 10,
  },
  backBtn: { flexDirection: 'row', alignItems: 'center' },
  backIcon: { width: 20, height: 20, resizeMode: 'contain', marginRight: 5 },
  backText: { fontSize: 16, fontWeight: 'bold' },
  MentorItem: {
    width: 400,
    height: 750,
    borderWidth: 1,
    borderColor: 'black',
    borderRadius: 30,
    backgroundColor: 'white',
    alignItems: 'center',
    marginTop: 10,
    paddingTop: 20,
  },
  MentorItemTop: {
    width: '85%',
    height: 100,
    flexDirection: 'row',
    borderBottomColor: 'black',
    borderBottomWidth: 1,
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  MentorProfile: {
    width: 50,
    height: 50,
    borderRadius: 50,
    backgroundColor: 'blue',
  },
  MsgBtn: {
    width: 140,
    height: 40,
    borderRadius: 10,
    backgroundColor: '#3884E8',
    justifyContent: 'center',
    alignItems: 'center',
  },
  BtnTxt: { color: 'white', fontWeight: 'bold', fontSize: 15 },
  name: { fontSize: 20, fontWeight: 'bold' },
  job: { fontSize: 15, marginTop: 4 },
  status: {
    width: '85%',
    height: 100,
    borderBottomColor: 'black',
    borderBottomWidth: 1,
    justifyContent: 'center',
    gap: 10,
  },
  field: {
    width: '85%', // 너비를 더 넓게
    minHeight: 140, // 최소 높이 확보
    borderBottomColor: 'black',
    borderBottomWidth: 1,
    justifyContent: 'flex-start', // 위에서부터 아이템 정렬
    gap: 10,
    paddingVertical: 10, // 위아래 여백 추가
  },
  list: { flexDirection: 'row', gap: 20, flexWrap: 'wrap' },
  listItem: {
    width: 90,
    height: 30,
    backgroundColor: '#DCE2EA',
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 30,
  },
  introduce: {
    width: '85%',
    height: 170,
    borderBottomColor: 'black',
    borderBottomWidth: 1,
    justifyContent: 'center',
    gap: 10,
  },
  career: { width: '85%', marginTop: 20, gap: 10 },
  Title: { fontSize: 18, fontWeight: 'bold' },
  subTitle: { fontSize: 15, textAlign: 'left' },
  ItemListTxt: { fontWeight: 'bold' },
});

export default MentorItem;
