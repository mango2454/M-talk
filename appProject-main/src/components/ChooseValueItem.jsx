import React, { useContext } from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { userContext } from '../Context/userContext';

const ChooseValueData = [
   { id: 1, name: '프론트 분야 맨토찾기', value: 'front' },
   { id: 2, name: '백엔드 분야 맨토찾기', value: 'backend' },
   { id: 3, name: '기획자 분야 맨토찾기', value: 'planner' },
   { id: 4, name: '디자인 분야 맨토찾기', value: 'design' },
   { id: 5, name: '진학 분야 맨토찾기', value: 'college' },
 ];

const ChooseValueItem = () => {

    const navigation = useNavigation();
    const {job, setJob} = useContext(userContext)

    const GoChooseMentor = (jobValue) => {

        setJob(jobValue)
        navigation.navigate('MentorChoose');
    }
  return (
    <View style={styles.container}>
      {ChooseValueData.map(item => (
        <TouchableOpacity
          onPress={() => GoChooseMentor(item.value)}
          key={item.id}
          style={styles.itemButton}
        >
          <View style={styles.box} />
          <Text style={styles.itemText}>{item.name}</Text>
        </TouchableOpacity>
      ))}
    </View>
  );
};

const styles = StyleSheet.create({
  container: { marginTop: 30},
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
  box: { width: 40, height: 40, backgroundColor: 'blue', marginLeft: 20},
  itemText: { fontSize: 20, fontWeight: 'bold' },
});

export default ChooseValueItem;
