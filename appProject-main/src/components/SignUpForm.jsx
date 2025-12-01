import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert,
} from 'react-native';
import apiClient from '../api/apiClient';

const SignUpForm = ({ onSignUpSuccess }) => {
  const [signupInfo, setSignupInfo] = useState({
    email: '',
    nickname: '',
    password: '',
  });

  const handleChange = (name, value) => {
    setSignupInfo({
      ...signupInfo,
      [name]: value,
    });
  };

  const handleSignUp = async () => {
    const { email, nickname, password } = signupInfo;

    if (!email || !nickname || !password) {
      Alert.alert('입력 오류', '모든 필드를 입력해주세요.');
      return;
    }

    try {
      console.log('서버로 보낼 회원가입 정보:', { email, nickname, password });
      
      await apiClient.post('/users/signup', {
        email,
        nickname,
        password,
      });

      console.log('회원가입 성공!');
      
      if (onSignUpSuccess) {
        onSignUpSuccess();
      }

    } catch (error) {
      console.error('회원가입 요청 실패:', error.response?.data || error.message);
      Alert.alert(
        '회원가입 실패',
        error.response?.data?.error || '서버와 통신 중 문제가 발생했습니다.'
      );
    }
  };

  return (
    <View style={styles.container}>
      <View>
        <Text style={styles.title}>Get Start</Text>
        <Text style={styles.title2}>새 계정을 만드세요</Text>
      </View>

      <View style={styles.formBox}>
        <View style={styles.gap}>
          <Text style={styles.fontSize}>Nickname</Text>
          <TextInput
            style={styles.form}
            placeholder="닉네임을 입력하세요"
            onChangeText={text => handleChange('nickname', text)}
            value={signupInfo.nickname}
          />
        </View>

        <View style={styles.gap}>
          <Text style={styles.fontSize}>Email</Text>
          <TextInput
            style={styles.form}
            placeholder="이메일을 입력하세요"
            onChangeText={text => handleChange('email', text)}
            value={signupInfo.email}
            keyboardType="email-address"
            autoCapitalize="none"
          />
        </View>

        <View style={styles.gap}>
          <Text style={styles.fontSize}>Password</Text>
          <TextInput
            style={styles.form}
            placeholder="비밀번호를 입력하세요"
            onChangeText={text => handleChange('password', text)}
            value={signupInfo.password}
            secureTextEntry
          />
        </View>

        <TouchableOpacity onPress={handleSignUp} style={styles.loginBtn}>
          <Text style={styles.loginFont}>회원가입</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
  },

  title: {
    fontSize: 50,
    color: '#1A60BC',
    fontWeight: 'bold',
    textAlign: 'center',
  },
  title2: {
    fontSize: 25,
    color: '#1F4E8B',
    fontWeight: 'bold',
    textAlign: 'center',
    marginTop: 10,
  },
  formBox: {
    marginTop: 30,
    width: '90%',
    gap: 20,
  },
  form: {
    width: '100%',
    height: 60,
    borderRadius: 10,
    backgroundColor: '#f0f0f0',
    fontSize: 18,
    paddingLeft: 20,
  },
  loginBtn: {
    width: '300px',
    height: 50,
    backgroundColor: '#2A76DA',
    borderRadius: 20,
    marginTop: 30,
    justifyContent: 'center',
    alignItems: 'center',
  },
  loginFont: {
    fontSize: 25,
    color: 'white',
  },
  gap: {
    gap: 10,
    width: '100%',
  },
  fontSize: {
    fontSize: 20,
    fontWeight: 'bold',
  },
});

export default SignUpForm;