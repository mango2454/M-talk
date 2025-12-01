import React, { useState, useEffect } from 'react';
import {
  View,
  StyleSheet,
  ActivityIndicator,
  Text,
  Alert,
  ScrollView,
} from 'react-native';
import { useRoute } from '@react-navigation/native';
import apiClient from '../api/apiClient';
import MentorItem from '../components/MentorItem'; // 👈 방금 보여주신 MentorItem을 여기서 import해서 사용합니다.

const Mentor = () => {
  const route = useRoute();
  const { id } = route.params;

  const [mentor, setMentor] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchMentorDetail = async () => {
      if (!id) return;

      try {
        const response = await apiClient.get(`/mentors/${id}`);
        setMentor(response.data);
      } catch (error) {
        console.error('멘토 상세 정보를 불러오는데 실패했습니다:', error);
        Alert.alert('오류', '멘토 정보를 불러올 수 없습니다.');
      } finally {
        setIsLoading(false);
      }
    };

    fetchMentorDetail();
  }, [id]);

  if (isLoading) {
    return (
      <View style={styles.container}>
        <ActivityIndicator size="large" color="#2A76DA" />
      </View>
    );
  }

  if (!mentor) {
    return (
      <View style={styles.container}>
        <Text>멘토 정보를 찾을 수 없습니다.</Text>
      </View>
    );
  }

  return (
    <ScrollView style={styles.scrollView}>
        <View style={styles.container}>
            <MentorItem mentor={mentor} />
        </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  scrollView: {
    flex: 1,
    backgroundColor: '#e9f4ff',
    // backgroundColor: '#f0f0f0',
  },
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
    bottom: 0,
  },
});

export default Mentor;