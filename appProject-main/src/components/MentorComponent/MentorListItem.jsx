import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  ActivityIndicator,
  Alert,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import apiClient from '../../api/apiClient'; // axios 세팅된 클라이언트

const MentorListItem = () => {
  const navigation = useNavigation();
  const [mentors, setMentors] = useState([]);
  const [loading, setLoading] = useState(true);
  const [myId, setMyId] = useState(null);

  // 백엔드에서 멘토 목록 가져오기
  const fetchMentors = async () => {
    try {
      const storedId = await AsyncStorage.getItem('myId'); // 로그인한 사용자 id
      setMyId(storedId);

      const response = await apiClient.get('/mentors'); // GET /mentors
      const filtered = response.data.filter(m => m.id.toString() !== storedId); // 자기 자신 제외
      setMentors(filtered);
    } catch (error) {
      console.error('멘토 목록 불러오기 실패:', error);
      Alert.alert('오류', '멘토 목록을 불러오지 못했습니다.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchMentors();
  }, []);

  if (loading) {
    return (
      <ActivityIndicator
        size="large"
        color="#1A60Bc"
        style={{ marginTop: 50 }}
      />
    );
  }

  if (mentors.length === 0) {
    return (
      <View style={styles.centerContainer}>
        <Text style={styles.emptyText}>등록된 멘토가 없습니다.</Text>
      </View>
    );
  }

  return (
    <ScrollView
      contentContainerStyle={{ paddingBottom: 50, alignItems: 'center' }}
    >
      {mentors.map(mentor => (
        <View style={MentorItemStyle.mentorContainer} key={mentor.id}>
          <View style={MentorItemStyle.Top}>
            <View style={MentorItemStyle.profile}></View>
            <View>
              <Text style={styles.mentorName}>{mentor.name || '익명'}</Text>
              <Text style={styles.mentorJob}>{mentor.job || mentor.value}</Text>
              <Text style={styles.mentorSchool}>{mentor.status}</Text>
            </View>
          </View>

          <View>
            <View style={MentorItemStyle.Bottom}>
              <View style={styles.keywordsContainer}>
                {mentor.skills &&
                  mentor.skills.slice(0, 3).map((skill, index) => (
                    <View key={index} style={styles.keywordBadge}>
                      <Text style={styles.keywordText}>{skill}</Text>
                    </View>
                  ))}
              </View>
              <TouchableOpacity
                style={MentorItemStyle.BottomBtn}
                onPress={() =>
                  navigation.navigate('MentorImpormation', { id: mentor.id })
                }
              >
                <Text style={styles.buttonText}>프로필 보기</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      ))}
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  centerContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingTop: 100,
  },
  emptyText: { fontSize: 18, color: '#666', fontWeight: '500' },
  mentorName: { fontSize: 18, fontWeight: 'bold', color: '#333' },
  mentorJob: { fontSize: 14, color: '#666', marginTop: 4 },
  mentorSchool: { fontSize: 12, color: '#999', marginTop: 2 },
  keywordsContainer: { flexDirection: 'row', gap: 8, flexWrap: 'wrap' },
  keywordBadge: {
    backgroundColor: '#E6F0FA',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 15,
  },
  keywordText: { fontSize: 12, color: '#2A76DA', fontWeight: '600' },
  buttonText: { color: '#ffffff', lineHeight: 40, fontWeight: '600' },
});

const MentorItemStyle = StyleSheet.create({
  mentorContainer: {
    borderWidth: 1,
    borderColor: '#ddd',
    width: 350,
    minHeight: 190,
    borderRadius: 30,
    marginBottom: 40,
    backgroundColor: 'white',
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 5,
    elevation: 3,
  },
  profile: {
    width: 50,
    height: 50,
    backgroundColor: '#2A76DA',
    borderRadius: 25,
  },
  Top: {
    width: '80%',
    height: 90,
    flexDirection: 'row',
    left: 30,
    gap: 20,
    alignItems: 'center',
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  Bottom: {
    minHeight: 90,
    flexDirection: 'column',
    justifyContent: 'space-around',
    marginLeft: 40,
    paddingVertical: 15,
    gap: 10,
  },
  BottomBtn: {
    flexDirection: 'row',
    width: 280,
    height: 40,
    backgroundColor: '#2A76DA',
    borderRadius: 10,
    justifyContent: 'center',
  },
});

export default MentorListItem;
