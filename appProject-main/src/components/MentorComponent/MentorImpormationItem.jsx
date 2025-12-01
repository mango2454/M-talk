import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  ActivityIndicator,
  Alert,
} from 'react-native';
import apiClient from '../../api/apiClient';

const MentorImpormationItem = ({ id }) => {
  const [mentor, setMentor] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchMentorDetail = async () => {
      try {
        const response = await apiClient.get(`/mentors/${id}`);
        setMentor(response.data);
      } catch (error) {
        console.error('멘토 상세 정보 불러오기 실패:', error);
        Alert.alert('오류', '멘토 상세 정보를 불러오지 못했습니다.');
      } finally {
        setLoading(false);
      }
    };

    fetchMentorDetail();
  }, [id]);

  if (loading)
    return (
      <ActivityIndicator
        size="large"
        color="#1A60Bc"
        style={{ marginTop: 50 }}
      />
    );
  if (!mentor) return <Text>멘토 정보를 찾을 수 없습니다.</Text>;

  return (
    <ScrollView
      contentContainerStyle={{ alignItems: 'center', paddingBottom: 50 }}
    >
      <View style={MentorItemStyle.MentorItem}>
        <View style={MentorItemStyle.MentorItemTop}>
          <View style={MentorItemStyle.MentorProfile}></View>
          <View>
            <Text style={MentorItemStyle.name}>{mentor.name || '익명'}</Text>
            <Text style={MentorItemStyle.job}>{mentor.job || '-'}</Text>
          </View>
        </View>

        <View style={MentorItemStyle.status}>
          <Text style={MentorItemStyle.Title}>학력 정보</Text>
          <Text style={MentorItemStyle.subTitle}>{mentor.status || '-'}</Text>
        </View>

        <View style={MentorItemStyle.field}>
          <Text style={MentorItemStyle.Title}>전문분야</Text>
          <View style={MentorItemStyle.list}>
            {mentor.skills?.map((skill, idx) => (
              <View key={idx} style={MentorItemStyle.listItem}>
                <Text style={MentorItemStyle.ItemListTxt}>{skill}</Text>
              </View>
            )) || <Text>등록된 전문분야가 없습니다.</Text>}
          </View>
        </View>

        <View style={MentorItemStyle.introduce}>
          <Text style={MentorItemStyle.Title}>소개</Text>
          <Text style={MentorItemStyle.subTitle}>
            {mentor.introduction || '-'}
          </Text>
        </View>

        <View style={MentorItemStyle.career}>
          <Text style={MentorItemStyle.Title}>경력</Text>
          <Text style={MentorItemStyle.subTitle}>{mentor.career || '-'}</Text>
        </View>
      </View>
    </ScrollView>
  );
};

const MentorItemStyle = StyleSheet.create({
  MentorItem: {
    width: 400,
    borderWidth: 1,
    borderColor: 'black',
    borderRadius: 30,
    backgroundColor: 'white',
    alignItems: 'center',
    paddingBottom: 20,
    marginTop: 20,
  },
  MentorItemTop: {
    width: '85%',
    height: 100,
    flexDirection: 'row',
    borderBottomColor: 'black',
    borderBottomWidth: 1,
    gap: 20,
    alignItems: 'center',
    paddingVertical: 10,
  },
  MentorProfile: {
    width: 50,
    height: 50,
    borderRadius: 50,
    backgroundColor: 'blue',
  },
  name: { fontSize: 20, fontWeight: 'bold' },
  job: { fontSize: 15, marginTop: 4 },
  status: {
    width: '85%',
    borderBottomColor: 'black',
    borderBottomWidth: 1,
    justifyContent: 'center',
    gap: 10,
    paddingVertical: 10,
  },
  field: {
    width: '85%',
    borderBottomColor: 'black',
    borderBottomWidth: 1,
    justifyContent: 'center',
    gap: 10,
    paddingVertical: 10,
  },
  list: { flexDirection: 'row', flexWrap: 'wrap', gap: 10 },
  listItem: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    backgroundColor: '#DCE2EA',
    borderRadius: 30,
  },
  ItemListTxt: { fontWeight: 'bold' },
  introduce: {
    width: '85%',
    borderBottomColor: 'black',
    borderBottomWidth: 1,
    justifyContent: 'center',
    gap: 10,
    paddingVertical: 10,
  },
  career: { width: '85%', marginTop: 20, gap: 10, paddingVertical: 10 },
  Title: { fontSize: 18, fontWeight: 'bold' },
  subTitle: { fontSize: 15, textAlign: 'left' },
});

export default MentorImpormationItem;
