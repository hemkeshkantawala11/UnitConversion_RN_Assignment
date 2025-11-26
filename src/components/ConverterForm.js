// src/components/ConverterForm.js
import React, { useState, useMemo } from "react";
import { View, Text, TextInput, StyleSheet } from "react-native";
import { Picker } from "@react-native-picker/picker";

const conversionOptions = [
  { label: "Meters → Feet", value: "mToFt" },
  { label: "Feet → Meters", value: "ftToM" },
  { label: "Celsius → Fahrenheit", value: "cToF" },
  { label: "Fahrenheit → Celsius", value: "fToC" },
];

function convertValue(value, type) {
  const num = parseFloat(value);
  if (isNaN(num)) return "";

  switch (type) {
    case "mToFt":
      return (num * 3.28084).toFixed(2);
    case "ftToM":
      return (num / 3.28084).toFixed(2);
    case "cToF":
      return ((num * 9) / 5 + 32).toFixed(2);
    case "fToC":
      return (((num - 32) * 5) / 9).toFixed(2);
    default:
      return "";
  }
}

export default function ConverterForm() {
  const [inputValue, setInputValue] = useState("");
  const [conversionType, setConversionType] = useState("mToFt");

  const safeInput = (text) => {
    // allow digits and one decimal point
    let cleaned = text.replace(/[^0-9.]/g, "");
    const parts = cleaned.split(".");
    if (parts.length > 2) {
      cleaned = parts[0] + "." + parts.slice(1).join("");
    }
    setInputValue(cleaned);
  };

  const result = useMemo(
    () => convertValue(inputValue, conversionType),
    [inputValue, conversionType]
  );

  return (
    <View style={styles.card}>
      <Text style={styles.label}>Enter value</Text>
      <TextInput
        style={styles.input}
        placeholder="e.g. 10"
        value={inputValue}
        onChangeText={safeInput}
        keyboardType="numeric"
      />

      <Text style={styles.label}>Conversion type</Text>
      <View style={styles.pickerWrapper}>
        <Picker
          selectedValue={conversionType}
          onValueChange={(itemValue) => setConversionType(itemValue)}
        >
          {conversionOptions.map((option) => (
            <Picker.Item
              key={option.value}
              label={option.label}
              value={option.value}
            />
          ))}
        </Picker>
      </View>

      <View style={styles.resultBox}>
        <Text style={styles.resultLabel}>Result</Text>
        <Text style={styles.resultValue}>
          {inputValue === "" ? "-" : result || "Invalid input"}
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#fff",
    borderRadius: 12,
    padding: 16,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
  },
  label: {
    fontSize: 14,
    fontWeight: "500",
    marginBottom: 6,
  },
  input: {
    borderWidth: 1,
    borderColor: "#ddd",
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 16,
    marginBottom: 16,
    backgroundColor: "#fafafa",
  },
  pickerWrapper: {
    borderWidth: 1,
    borderColor: "#ddd",
    borderRadius: 8,
    marginBottom: 16,
    overflow: "hidden",
    backgroundColor: "#fafafa",
  },
  resultBox: {
    marginTop: 8,
    paddingVertical: 12,
    paddingHorizontal: 10,
    borderRadius: 8,
    backgroundColor: "#f0f3ff",
  },
  resultLabel: {
    fontSize: 14,
    color: "#555",
    marginBottom: 4,
  },
  resultValue: {
    fontSize: 20,
    fontWeight: "700",
  },
});
