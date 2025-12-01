import React from 'react';
import { View, Text, Image, TouchableOpacity, StyleSheet } from 'react-native';

const ChatListItem = ({ roomInfo, onPress }) => {
  const { otherParticipant, lastMessage, updatedAt } = roomInfo;

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    const hours = date.getHours().toString().padStart(2, '0');
    const minutes = date.getMinutes().toString().padStart(2, '0');
    return `${hours}:${minutes}`;
  };

  return (
    <TouchableOpacity style={styles.container} onPress={onPress}>
      <Image
        style={styles.profileImage}
        source={ otherParticipant.profileImageUrl 
            ? { uri: otherParticipant.profileImageUrl } 
            : require('../../assets/images/default_profile.png') // 기본 프로필 이미지
        }
      />
      <View style={styles.textContainer}>
        <Text style={styles.nickname}>{otherParticipant.nickname}</Text>
        <Text style={styles.lastMessage} numberOfLines={1}>
          {lastMessage}
        </Text>
      </View>
      <Text style={styles.timestamp}>{formatDate(updatedAt)}</Text>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
    backgroundColor: '#fff',
    borderRadius: 10,
    marginBottom: 10,
  },
  profileImage: {
    width: 60,
    height: 60,
    borderRadius: 30,
    marginRight: 15,
    backgroundColor: '#e0e0e0',
  },
  textContainer: {
    flex: 1,
    justifyContent: 'center',
  },
  nickname: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 5,
  },
  lastMessage: {
    fontSize: 16,
    color: '#666',
  },
  timestamp: {
    fontSize: 14,
    color: '#999',
    alignSelf: 'flex-start',
    marginTop: 5,
  },
});

export default ChatListItem;