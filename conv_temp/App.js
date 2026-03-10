import { StatusBar } from "expo-status-bar";
import { useState } from "react";
import { StyleSheet, Text, View, TextInput, Button } from "react-native";

export default function App() {
  const [celsius, setCelsius] = useState("");
  const [fahrenheit, setFahrenheit] = useState("");

  function converter() {
    const c = parseFloat(celsius.replace(",", "."));
    const temperatura_convertida = c * 1.8 + 32;
    setFahrenheit(temperatura_convertida.toFixed(1));
  }

  return (
    <View style={styles.container}>
      <Text>Conversor de Temperatura</Text>

      <Text>Digite a temperatura atual:</Text>
      <TextInput
        placeholder="Temperatura em Celsius"
        value={celsius}
        onChangeText={setCelsius}
        keyboardType="numeric"
      />
      <Button
        title="CONVERTER"
        onPress={() => {
          converter();
          setCelsius("");
        }}
        color="#fc0000"
      />
      <Text>Temperatura convertida: {fahrenheit}</Text>
      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    alignItems: "center",
    justifyContent: "center",
  },
});