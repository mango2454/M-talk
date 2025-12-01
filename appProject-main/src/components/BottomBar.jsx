import React from 'react';
import { View, TouchableOpacity, Text, StyleSheet } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { Alert } from 'react-native';



const BottomBar = () => {

  const navigation = useNavigation();

  const Logout = () => {
    navigation.navigate('LoginAndSignUp');
    Alert.alert('로그아웃 되었습니다');
  };

  return (
    <View style={styles.container}>
      <TouchableOpacity style={styles.button} onPress={() => Logout()}>
        <Text style={styles.buttonText}>로그아웃</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.button}
        onPress={() => navigation.navigate('MentorList')}
      >
        <Text style={styles.buttonText}>홈</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.button}
        onPress={() => navigation.navigate('ChatList', { role: 'mentor' })}
      >
        <Text style={styles.buttonText}>채팅</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    height:100,
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    backgroundColor: '#1A60BC',
  },
  button: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  buttonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold',
  },
});

export default BottomBar;