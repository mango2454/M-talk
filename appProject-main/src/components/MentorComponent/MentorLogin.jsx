import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
  Alert,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import AsyncStorage from '@react-native-async-storage/async-storage'; // ⭐️ 저장소 추가
import apiClient from '../../api/apiClient'; // ⭐️ API 클라이언트 추가

const MentorLogin = () => {
  const navigation = useNavigation();
  
  // 테스트하기 편하게 초기값 넣어둠 (나중에 배포할 땐 비우세요)
  const [login, setLogin] = useState({ 
    email: '', 
    password: '' 
  });

  const handleChange = (name, value) =>
    setLogin(prev => ({ ...prev, [name]: value }));

  const handleLogin = async () => {
    // 1. 빈 값 체크
    if (!login.email || !login.password) {
        Alert.alert("알림", "이메일과 비밀번호를 입력해주세요.");
        return;
    }

    try {
        // 2. 백엔드에 로그인 요청
        const response = await apiClient.post('/mentors/login', {
            email: login.email,
            password: login.password
        });

        if (response.data.success) {
            const mentorData = response.data.data;
            console.log("멘토 로그인 성공:", mentorData);

            // 3. ⭐️ 핵심: 폰에 로그인 정보 저장
            // Chat.js에서 'myId'랑 'myRole'을 보고 내가 보낸 건지 남이 보낸 건지 판단함
            await AsyncStorage.setItem('myId', String(mentorData.id));
            await AsyncStorage.setItem('myName', mentorData.name);
            await AsyncStorage.setItem('myRole', 'mentor'); // 👈 역할: 멘토

            Alert.alert("환영합니다", `${mentorData.name} 멘토님 로그인 되었습니다.`);

            // 4. 로그인 성공 시 'ChatList'로 이동해야 대화 목록을 볼 수 있음
            // (MentorList는 멘토 고르는 화면이라 멘토 본인이 갈 필요 없음)
            navigation.navigate('MentorList'); 
        }

    } catch (error) {
        console.error("로그인 에러:", error);
        Alert.alert("로그인 실패", "이메일 또는 비밀번호가 일치하지 않습니다.");
    }
  };

  return (
    <ScrollView
      contentContainerStyle={{
        flexGrow: 1,
        alignItems: 'center',
        paddingTop: 50,
      }}
    >
      <Text
        style={{
          fontSize: 50,
          fontWeight: 'bold',
          color: '#1A60BC',
          textAlign: 'center',
        }}
      >
        Get Start
      </Text>
      <Text
        style={{
          fontSize: 25,
          fontWeight: 'bold',
          color: '#1F4E8B',
          textAlign: 'center',
          marginTop: 10,
        }}
      >
        멘토 계정으로 로그인하세요
      </Text>

      <View style={{ marginTop: 30, width: 350 }}>
        <Text>Email</Text>
        <TextInput
          style={styles.input}
          value={login.email}
          onChangeText={text => handleChange('email', text)}
          placeholder="mentor1@test.com"
          autoCapitalize="none"
        />

        <Text>Password</Text>
        <TextInput
          style={styles.input}
          secureTextEntry
          value={login.password}
          onChangeText={text => handleChange('password', text)}
          placeholder="1234"
        />

        <TouchableOpacity style={styles.button} onPress={handleLogin}>
          <Text style={{ color: 'white', fontSize: 20 }}>로그인</Text>
        </TouchableOpacity>
        
        {/* 테스트용 힌트 */}
        <Text style={{marginTop: 20, color: '#999', textAlign: 'center'}}>
          * 테스트 계정: mentor1@test.com / 1234
        </Text>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 10,
    padding: 10,
    marginVertical: 10,
    backgroundColor: '#FAFAFA',
  },
  button: {
    backgroundColor: '#4472C4',
    padding: 15,
    borderRadius: 10,
    alignItems: 'center',
    marginTop: 10,
  },
});

export default MentorLogin;