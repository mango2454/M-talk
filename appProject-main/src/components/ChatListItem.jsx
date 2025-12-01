import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

const ChatListItem = ({ roomInfo }) => {
  if (!roomInfo || !roomInfo.otherParticipant) {
    return null;
  }

  const { otherParticipant, lastMessage, updatedAt } = roomInfo;

  const formatDate = (dateString) => {
    if (!dateString) return '';
    const date = new Date(dateString);
    const hours = date.getHours().toString().padStart(2, '0');
    const minutes = date.getMinutes().toString().padStart(2, '0');
    return `${hours}:${minutes}`;
  };

  return (
    <View style={styles.container}>
      <View style={styles.profileImage} />
      <View style={styles.textContainer}>
        <Text style={styles.nickname}>{otherParticipant.nickname}</Text>
        <Text style={styles.lastMessage} numberOfLines={1}>
          {lastMessage}
        </Text>
      </View>
      <Text style={styles.timestamp}>{formatDate(updatedAt)}</Text>
    </View>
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
  profileImage: { width: 60, height: 60, borderRadius: 30, marginRight: 15, backgroundColor: '#2A76DA' },
  textContainer: { flex: 1, justifyContent: 'center' },
  nickname: { fontSize: 18, fontWeight: 'bold', marginBottom: 5 },
  lastMessage: { fontSize: 16, color: '#666' },
  timestamp: { fontSize: 14, color: '#999', alignSelf: 'flex-start', marginTop: 5 },
});

export default ChatListItem;