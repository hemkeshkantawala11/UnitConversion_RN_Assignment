// src/screens/Home.js
import React from "react";
import { View, Text, StyleSheet } from "react-native";
import ConverterForm from "../components/ConverterForm";

export default function Home() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Unit Converter</Text>
      <Text style={styles.subtitle}>
        Convert between meters ⇄ feet and Celsius ⇄ Fahrenheit
      </Text>
      <ConverterForm />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 20,
    paddingTop: 60,
    backgroundColor: "#f5f5f5",
  },
  title: {
    fontSize: 28,
    fontWeight: "700",
    marginBottom: 8,
    textAlign: "center",
  },
  subtitle: {
    fontSize: 14,
    color: "#555",
    textAlign: "center",
    marginBottom: 24,
  },
});
