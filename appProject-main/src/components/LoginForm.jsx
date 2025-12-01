import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import apiClient from '../api/apiClient';

const LoginForm = () => {
  const navigation = useNavigation();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleLogin = async () => {
    if (!email || !password) {
      Alert.alert('알림', '이메일과 비밀번호를 입력해주세요.');
      return;
    }

    try {
      const response = await apiClient.post('/users/login', {
        email,
        password,
      });

      if (response.data.success) {
        const userData = response.data.data;

        await AsyncStorage.setItem('myId', String(userData.id));
        await AsyncStorage.setItem(
          'myName',
          userData.nickname || userData.name,
        );
        await AsyncStorage.setItem('myRole', 'mentee');

        Alert.alert(
          '환영합니다',
          `${userData.nickname || userData.name}님 로그인 되었습니다.`,
        );

        navigation.navigate('ChooseValue');
      }
    } catch (error) {
      console.error('로그인 에러:', error);
      Alert.alert('로그인 실패', '이메일 또는 비밀번호를 확인해주세요.');
    }
  };

  return (
    <View style={styles.container}>
      {/* 회원가입 폼처럼 Title */}
      <View style={styles.titleBox}>
        <Text style={styles.title}>Get Start</Text>
        <Text style={styles.title2}>로그인</Text>
      </View>

      <View style={styles.formBox}>
        <View style={styles.inputGroup}>
          <Text style={styles.label}>Email</Text>
          <TextInput
            style={styles.input}
            placeholder="이메일을 입력하세요"
            value={email}
            onChangeText={setEmail}
            autoCapitalize="none"
          />
        </View>

        <View style={styles.inputGroup}>
          <Text style={styles.label}>Password</Text>
          <TextInput
            style={styles.input}
            placeholder="비밀번호를 입력하세요"
            value={password}
            onChangeText={setPassword}
            secureTextEntry
          />
        </View>

        <TouchableOpacity style={styles.button} onPress={handleLogin}>
          <Text style={styles.buttonText}>로그인</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 20,
    paddingTop: 40,
  },

  titleBox: {
    marginBottom: 30,
    alignItems: 'center', // ⬅⬅ 가운데 정렬
  },

  title: {
    fontSize: 50,
    color: '#1A60BC',
    fontWeight: 'bold',
  },

  title2: {
    fontSize: 25,
    color: '#1F4E8B',
    fontWeight: 'bold',
    marginTop: 10,
  },

  formBox: {
    width: '100%',
    gap: 25,
  },

  inputGroup: {
    gap: 8,
  },

  label: {
    fontSize: 18,
    fontWeight: '600',
    color: '#333',
  },

  input: {
    width: '100%',
    height: 55,
    backgroundColor: '#ECECEC',
    borderRadius: 10,
    paddingHorizontal: 15,
    fontSize: 16,
  },

  button: {
    width: '100%',
    height: 55,
    backgroundColor: '#2A76DA',
    borderRadius: 15,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 10,
  },

  buttonText: {
    color: 'white',
    fontSize: 20,
    fontWeight: 'bold',
  },
});

export default LoginForm;
