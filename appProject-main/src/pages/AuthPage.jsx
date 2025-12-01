import React, { useState } from 'react';
import {
  View,
  Image,
  StyleSheet,
  TouchableOpacity,
  Text,
  Alert,
} from 'react-native';
import SignUpForm from '../components/SignUpForm';
import LoginForm from '../components/LoginForm';

const AuthPage = () => {
  const [auth, setAuth] = useState('signup');

  const handleSignUpSuccess = () => {
    Alert.alert(
      '회원가입 성공',
      '이제 로그인 해주세요.',
      [
        {
          text: '확인',
          onPress: () => setAuth('login'),
        },
      ]
    );
  };

  return (
    <View style={styles.AuthBack}>
      <Image
        style={styles.clouds}
        source={require('../../assets/images/clouds.png')}
      />

      <View style={styles.Bar}>
        {auth === 'signup' ? (
          <SignUpForm onSignUpSuccess={handleSignUpSuccess} />
        ) : (
          <LoginForm />
        )}

        <View style={styles.switchContainer}>
          <TouchableOpacity
            onPress={() => setAuth('login')}
            style={[
              styles.switchButton,
              auth === 'login' ? styles.activeButton : styles.inactiveButton,
            ]}
          >
            <Text style={styles.switchText}>로그인</Text>
          </TouchableOpacity>

          <TouchableOpacity
            onPress={() => setAuth('signup')}
            style={[
              styles.switchButton,
              auth === 'signup' ? styles.activeButton : styles.inactiveButton,
            ]}
          >
            <Text style={styles.switchText}>회원가입</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  AuthBack: {
    flex: 1,
    backgroundColor: '#449CEF',
  },
  clouds: {
    width: '100%',
    height: 230,
    resizeMode: 'cover',
  },
  Bar: {
    flex: 1,
    backgroundColor: '#fff',
    borderTopLeftRadius: 50,
    borderTopRightRadius: 50,
    // alignItems: 'center',
    justifyContent: 'space-between',
    paddingTop: 30,
  },
  switchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    width: 350,
    height: 50,
    backgroundColor: '#D0D8E0',
    borderRadius: 30,
    justifyContent: 'space-around',
    marginTop: 20,
    marginBottom: 50,
    alignSelf: 'center', // ← 이거 한 줄 추가하면 어떤 부모에서도 가운데로 감
  },

  switchButton: {
    alignItems: 'center',
    justifyContent: 'center',
    width: 140,
    height: 40,
    borderRadius: 20,
  },
  activeButton: {
    backgroundColor: '#ffffff',
  },
  inactiveButton: {
    backgroundColor: '#b3b5b8ff',
  },
  switchText: {
    color: 'black',
    fontWeight: 'bold',
  },
});

export default AuthPage;