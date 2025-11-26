import React from "react";
import { View, Text, StyleSheet, ScrollView } from "react-native";
import ConverterForm from "../components/ConverterForm";

export default function Home() {
  return (
    <View style={styles.root}>
      <ScrollView contentContainerStyle={styles.container}>
        <Text style={styles.title}>Universal Unit Converter</Text>
        <Text style={styles.subtitle}>
          Convert between units of length, temperature, area, volume, and weight & mass.
        </Text>
        <ConverterForm />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: "#0f172a",
  },
  container: {
    paddingHorizontal: 20,
    paddingTop: 60,
    paddingBottom: 40,
  },
  title: {
    fontSize: 28,
    fontWeight: "700",
    color: "#e5e7eb",
    marginBottom: 8,
    textAlign: "center",
  },
  subtitle: {
    fontSize: 14,
    color: "#9ca3af",
    textAlign: "center",
    marginBottom: 24,
  },
});
