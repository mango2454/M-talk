import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { useNavigation } from '@react-navigation/native';

const MentorChooseValueData = [
  { id: 1, name: '프론트', value: 'frontend' },
  { id: 2, name: '백엔드', value: 'backend' },
  { id: 3, name: '기획자', value: 'planner' },
  { id: 4, name: '디자인', value: 'designer' },
  { id: 5, name: '진학', value: 'career' },
];

const MentorChooseValueItem = () => {
  const navigation = useNavigation();

  const goProfileWrite = fieldValue => {
    navigation.navigate('ProfileWrite', { field: fieldValue });
  };

  return (
    <View style={styles.container}>
      {MentorChooseValueData.map(item => (
        <TouchableOpacity
          key={item.id}
          style={styles.itemButton}
          onPress={() => goProfileWrite(item.value)}
        >
          <View style={styles.box} />
          <Text style={styles.itemText}>{item.name}</Text>
        </TouchableOpacity>
      ))}
    </View>
  );
};

const styles = StyleSheet.create({
  container: { marginTop: 30 },
  itemButton: {
    width: 350,
    height: 70,
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 30,
    borderWidth: 1,
    borderColor: 'black',
    borderRadius: 8,
    gap: 30,
  },
  box: { width: 40, height: 40, backgroundColor: 'blue', marginLeft: 20 },
  itemText: { fontSize: 20, fontWeight: 'bold' },
});

export default MentorChooseValueItem;
