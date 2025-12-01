import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
} from 'react-native';
import { useRoute } from '@react-navigation/native';

const ProfileWrite = () => {
  const route = useRoute();
  const selectedField = route.params?.field || '';

  const [school, setSchool] = useState('');
  const [major, setMajor] = useState('');
  const [company, setCompany] = useState('');
  const [jobTitle, setJobTitle] = useState('');
  const [bio, setBio] = useState('');
  const [keywords, setKeywords] = useState('');

  const handleSubmit = () => {
    // UI 전용: 버튼 클릭 시 동작 없음
    console.log({
      school,
      major,
      company,
      jobTitle,
      bio,
      selectedField,
      keywords,
    });
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>프로필 작성</Text>
        <Text style={styles.subHeader}>선택한 분야: {selectedField}</Text>
      </View>

      <View style={styles.card}>
        <View style={styles.inputGroup}>
          <Text style={styles.label}>학교 *</Text>
          <TextInput
            style={styles.input}
            placeholder="ex) 서울대학교"
            value={school}
            onChangeText={setSchool}
          />
        </View>

        <View style={styles.inputGroup}>
          <Text style={styles.label}>전공 *</Text>
          <TextInput
            style={styles.input}
            placeholder="ex) 컴퓨터공학"
            value={major}
            onChangeText={setMajor}
          />
        </View>

        <View style={styles.inputGroup}>
          <Text style={styles.label}>회사</Text>
          <TextInput
            style={styles.input}
            placeholder="ex) 카카오"
            value={company}
            onChangeText={setCompany}
          />
        </View>

        <View style={styles.inputGroup}>
          <Text style={styles.label}>직책</Text>
          <TextInput
            style={styles.input}
            placeholder="ex) 프론트엔드 개발자"
            value={jobTitle}
            onChangeText={setJobTitle}
          />
        </View>

        <View style={styles.inputGroup}>
          <Text style={styles.label}>소개</Text>
          <TextInput
            style={[styles.input, { height: 80 }]}
            placeholder="자기소개"
            multiline
            value={bio}
            onChangeText={setBio}
          />
        </View>

        <View style={styles.inputGroup}>
          <Text style={styles.label}>키워드 (쉼표로 구분) *</Text>
          <TextInput
            style={styles.input}
            placeholder="ex) React, Node, JavaScript"
            value={keywords}
            onChangeText={setKeywords}
          />
        </View>

        <TouchableOpacity style={styles.button} onPress={handleSubmit}>
          <Text style={styles.buttonText}>작성 완료</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
};

export default ProfileWrite;

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#E6F0FA' },
  header: { paddingVertical: 20, alignItems: 'center' },
  headerTitle: { fontSize: 22, fontWeight: '700', color: '#334E9E' },
  subHeader: { fontSize: 16, marginTop: 4, color: '#1F4E8B' },
  card: {
    backgroundColor: 'white',
    borderRadius: 20,
    margin: 20,
    padding: 20,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowOffset: { width: 0, height: 3 },
    shadowRadius: 5,
    elevation: 3,
  },
  inputGroup: { marginBottom: 15 },
  label: { fontWeight: '600', fontSize: 15, marginBottom: 6 },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 10,
    padding: 10,
    backgroundColor: '#FAFAFA',
  },
  button: {
    backgroundColor: '#4472C4',
    paddingVertical: 14,
    borderRadius: 10,
    alignItems: 'center',
    marginTop: 10,
  },
  buttonText: { color: 'white', fontWeight: 'bold', fontSize: 16 },
});
