import { createNativeStackNavigator } from "@react-navigation/native-stack";
import React from "react";
import { StatusBar } from "react-native";
import CounterApp from "../../components/screen/CounterApp";
import FetcherApp from "../../components/screen/FetchApp";
import GalleryApp from "../../components/screen/GalleryApp";
import Home from "../../components/screen/Home";
import MiniAPP from "../../components/screen/MiniAPP";
import TodoApp from "../../components/screen/TodoAPP";

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <>
      <StatusBar barStyle="light-content" />
      <Stack.Navigator
        screenOptions={{
          headerShown: false,
          animation: "slide_from_right",
        }}
      >
        <Stack.Screen name="Home" component={Home} />
        <Stack.Screen name="Counter" component={CounterApp} />
        <Stack.Screen name="Todo" component={TodoApp} />
        <Stack.Screen name="Fetcher" component={FetcherApp} />
        <Stack.Screen name="Gallery" component={GalleryApp} />
        <Stack.Screen name="Quiz" component={MiniAPP} />
      </Stack.Navigator>
    </>
  );
}
