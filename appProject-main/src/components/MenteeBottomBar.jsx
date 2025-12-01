import React, { useContext } from "react";
import { View, Text, TouchableOpacity } from "react-native";
import { useNavigation } from "@react-navigation/native";
import { StyleSheet } from "react-native";
import { userContext } from "../Context/userContext";


const MenteeBottomBar = () => {
    const navigation = useNavigation();

    const {job} = useContext(userContext)


    return(
              <View style={styles.container}>
                <TouchableOpacity
                  style={styles.button}
                  onPress={() => navigation.navigate('ChooseValue')}
                >
                  <Text style={styles.buttonText}>분야</Text>
                </TouchableOpacity>
        
                <TouchableOpacity
                  style={styles.button}
                  onPress={() => navigation.navigate('MentorChoose' )}
                >
                  <Text style={styles.buttonText}>홈</Text>
                </TouchableOpacity>
        
                <TouchableOpacity
                  style={styles.button}
                  onPress={() => navigation.navigate('ChatList', {role: "mentee"})}
                >
                  <Text style={styles.buttonText}>채팅</Text>
                </TouchableOpacity>
              </View>
    )
}

export default MenteeBottomBar


const styles = StyleSheet.create({
  container: {
    height: 100,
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