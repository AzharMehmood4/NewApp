import React, { useState } from "react";
import { Button, Text, View } from "react-native";

export default function App() {
  const [drink, setDrink] = useState("No juice yet...");

  const getJuice = async () => {
    try {
      const res = await fetch("http://10.0.2.2:3000/juice"); // Android Emulator
      const data = await res.json();
      setDrink(data.drink);
    } catch (err) {
      setDrink("Sorry, the juice machine is broken 🥲");
    }
  };

  return (
    <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
      <Text style={{ fontSize: 22, marginBottom: 20 }}>{drink}</Text>
      <Button title="Order Juice 🥤" onPress={getJuice} />
    </View>
  );
}