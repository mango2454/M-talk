/**
 * Sample React Native App
 * https://github.com/facebook/react-native
 *
 * @format
 */
import React, { useState } from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";


import FirstPage from "./src/pages/FirstPage";
import LoginAndSignUp from "./src/pages/LoginAndSignUp";
import AuthPage from "./src/pages/AuthPage";
import ChooseValue from "./src/pages/ChooseValue";
import LoginForm from "./src/components/LoginForm";
import MentorChoose from "./src/pages/MentorChoose";
import Mentor from "./src/pages/Mentor";
import { userContext } from "./src/Context/userContext";
import AiChat from "./src/pages/AiChat";
import Chat from "./src/pages/Chat";
import ChatList from "./src/pages/ChatList";
import MentorAuth from "./src/pages/MentorPage/MentorAuth";
import MentorList from "./src/pages/MentorPage/MentorList";
import MentorImpormation from "./src/pages/MentorPage/MentorImportmation";
import MentorChooseValue from "./src/pages/MentorPage/MentorChooseValue";
import ProfileWrite from "./src/pages/MentorPage/ProfileWrite";


const Stack = createNativeStackNavigator();




function App() {  

  const [job, setJob] = useState(null);

  return (
    <userContext.Provider
      value={{
        job,
        setJob
      }}
    >
      <NavigationContainer>
        <Stack.Navigator
          initialRouteName="FirstPage"
          screenOptions={{ headerShown: false }}
        >
          <Stack.Screen name="FirstPage" component={FirstPage} />
          <Stack.Screen name="LoginAndSignUp" component={LoginAndSignUp} />
          <Stack.Screen name="LoginForm" component={LoginForm} />
          <Stack.Screen name="AuthPage" component={AuthPage} />
          <Stack.Screen name="ChooseValue" component={ChooseValue} />
          <Stack.Screen name="MentorChoose" component={MentorChoose} />
          <Stack.Screen name="Mentor" component={Mentor} />
          <Stack.Screen name="AiChat" component={AiChat} />
          <Stack.Screen name="Chat" component={Chat} />
          <Stack.Screen name="ChatList" component={ChatList} />
          <Stack.Screen name="MentorAuth" component={MentorAuth} />
          <Stack.Screen name="MentorList" component={MentorList} />
          <Stack.Screen
            name="MentorImpormation"
            component={MentorImpormation}
          />
          <Stack.Screen
            name="MentorChooseValue"
            component={MentorChooseValue}
          />
          <Stack.Screen name="ProfileWrite" component={ProfileWrite} />
        </Stack.Navigator>
      </NavigationContainer>
    </userContext.Provider>
  );
}


export default App;
