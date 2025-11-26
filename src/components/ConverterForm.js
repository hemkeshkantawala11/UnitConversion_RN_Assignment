import React, { useState, useMemo, useEffect } from "react";
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  TouchableOpacity,
} from "react-native";
import { Picker } from "@react-native-picker/picker";

const CATEGORIES = {
  length: {
    label: "Length",
    units: [
      { id: "m", symbol: "m", factor: 1 },
      { id: "km", symbol: "km", factor: 1000 },
      { id: "cm", symbol: "cm", factor: 0.01 },
      { id: "mm", symbol: "mm", factor: 0.001 },
      { id: "in", symbol: "in", factor: 0.0254 },
      { id: "ft", symbol: "ft", factor: 0.3048 },
      { id: "yd", symbol: "yd", factor: 0.9144 },
      { id: "mi", symbol: "mi", factor: 1609.34 },
    ],
  },
  temperature: {
    label: "Temperature",
    units: [
      { id: "c", symbol: "°C" },
      { id: "f", symbol: "°F" },
      { id: "k", symbol: "K" },
    ],
  },
  area: {
    label: "Area",
    units: [
      { id: "sqm", symbol: "m²", factor: 1 },
      { id: "sqkm", symbol: "km²", factor: 1_000_000 },
      { id: "sqft", symbol: "ft²", factor: 0.092903 },
      { id: "sqin", symbol: "in²", factor: 0.00064516 },
      { id: "acre", symbol: "acre", factor: 4046.86 },
      { id: "hectare", symbol: "ha", factor: 10_000 },
    ],
  },
  volume: {
    label: "Volume",
    units: [
      { id: "l", symbol: "L", factor: 0.001 },
      { id: "ml", symbol: "mL", factor: 0.000001 },
      { id: "cbm", symbol: "m³", factor: 1 },
      { id: "gal", symbol: "gal", factor: 0.00378541 },
      { id: "pt", symbol: "pt", factor: 0.000473176 },
    ],
  },
  weight: {
    label: "Weight & Mass",
    units: [
      { id: "kg", symbol: "kg", factor: 1 },
      { id: "g", symbol: "g", factor: 0.001 },
      { id: "mg", symbol: "mg", factor: 0.000001 },
      { id: "lb", symbol: "lb", factor: 0.453592 },
      { id: "oz", symbol: "oz", factor: 0.0283495 },
      { id: "tonne", symbol: "t", factor: 1000 },
    ],
  },
};

function getUnits(categoryKey) {
  return CATEGORIES[categoryKey].units;
}

function convertTemperature(value, fromId, toId) {
  const num = parseFloat(value);
  if (isNaN(num)) return "";

  let c;
  if (fromId === "c") c = num;
  else if (fromId === "f") c = ((num - 32) * 5) / 9;
  else if (fromId === "k") c = num - 273.15;
  else return "";

  if (toId === "c") return c.toFixed(2);
  if (toId === "f") return ((c * 9) / 5 + 32).toFixed(2);
  if (toId === "k") return (c + 273.15).toFixed(2);
  return "";
}

function convertGeneric(value, categoryKey, fromId, toId) {
  const num = parseFloat(value);
  if (isNaN(num)) return "";

  if (categoryKey === "temperature") {
    return convertTemperature(num, fromId, toId);
  }

  const units = getUnits(categoryKey);
  const fromUnit = units.find((u) => u.id === fromId);
  const toUnit = units.find((u) => u.id === toId);
  if (!fromUnit || !toUnit) return "";

  const base = num * fromUnit.factor;
  const target = base / toUnit.factor;
  return target.toFixed(4).replace(/\.?0+$/, "");
}

export default function ConverterForm() {
  const [category, setCategory] = useState("length");
  const [inputValue, setInputValue] = useState("");
  const [fromUnit, setFromUnit] = useState("m");
  const [toUnit, setToUnit] = useState("ft");

  useEffect(() => {
    const units = getUnits(category);
    setFromUnit(units[0].id);
    setToUnit(units[1] ? units[1].id : units[0].id);
  }, [category]);

  const safeInput = (text) => {
    let cleaned = text.replace(/[^0-9.]/g, "");
    const parts = cleaned.split(".");
    if (parts.length > 2) {
      cleaned = parts[0] + "." + parts.slice(1).join("");
    }
    setInputValue(cleaned);
  };

  const result = useMemo(
    () => convertGeneric(inputValue, category, fromUnit, toUnit),
    [inputValue, category, fromUnit, toUnit]
  );

  const currentUnits = getUnits(category);
  const fromUnitObj = currentUnits.find((u) => u.id === fromUnit);
  const toUnitObj = currentUnits.find((u) => u.id === toUnit);
  const fromSymbol = fromUnitObj?.symbol || "";
  const toSymbol = toUnitObj?.symbol || "";

  const handleSwap = () => {
    setFromUnit((prevFrom) => {
      const newFrom = toUnit;
      setToUnit(prevFrom);
      return newFrom;
    });
  };

  return (
    <View style={styles.card}>
      <Text style={styles.sectionTitle}>Select category</Text>
      <View style={styles.chipRow}>
        {Object.entries(CATEGORIES).map(([key, cfg]) => (
          <TouchableOpacity
            key={key}
            style={[styles.chip, category === key && styles.chipActive]}
            onPress={() => setCategory(key)}
          >
            <Text
              style={[
                styles.chipText,
                category === key && styles.chipTextActive,
              ]}
            >
              {cfg.label}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      <Text style={styles.sectionTitle}>Enter value</Text>
      <TextInput
        style={styles.input}
        placeholder="e.g. 10"
        placeholderTextColor="#6b7280"
        value={inputValue}
        onChangeText={safeInput}
        keyboardType="numeric"
      />

      <View style={styles.unitsRow}>
        <View style={styles.unitColumn}>
          <Text style={styles.sectionTitle}>From</Text>
          <View style={styles.pickerWrapper}>
            <Picker
              selectedValue={fromUnit}
              onValueChange={(value) => setFromUnit(value)}
              dropdownIconColor="#000000"
              style={styles.picker}
            >
              {currentUnits.map((u) => (
                <Picker.Item
                  key={u.id}
                  label={u.symbol}
                  value={u.id}
                  color="#000000"
                />
              ))}
            </Picker>
          </View>
        </View>

        <View style={styles.swapColumn}>
          <TouchableOpacity onPress={handleSwap} style={styles.swapButton}>
            <Text style={styles.swapText}>⇅</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.unitColumn}>
          <Text style={styles.sectionTitle}>To</Text>
          <View style={styles.pickerWrapper}>
            <Picker
              selectedValue={toUnit}
              onValueChange={(value) => setToUnit(value)}
              dropdownIconColor="#000000"
              style={styles.picker}
            >
              {currentUnits.map((u) => (
                <Picker.Item
                  key={u.id}
                  label={u.symbol}
                  value={u.id}
                  color="#000000"
                />
              ))}
            </Picker>
          </View>
        </View>
      </View>

      <View style={styles.resultBox}>
        <Text style={styles.resultLabel}>Result</Text>
        <Text style={styles.resultValue}>
          {inputValue === ""
            ? "-"
            : result === ""
            ? "Invalid input"
            : `${inputValue} ${fromSymbol} = ${result} ${toSymbol}`}
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#020617",
    borderRadius: 18,
    padding: 16,
    shadowColor: "#000",
    shadowOpacity: 0.3,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 8 },
    elevation: 6,
    borderWidth: 1,
    borderColor: "#1f2937",
  },
  sectionTitle: {
    fontSize: 14,
    fontWeight: "600",
    color: "#e5e7eb",
    marginBottom: 8,
  },
  chipRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    marginBottom: 16,
  },
  chip: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 999,
    borderWidth: 1,
    borderColor: "#4b5563",
    marginRight: 8,
    marginBottom: 8,
    backgroundColor: "#020617",
  },
  chipActive: {
    backgroundColor: "#4f46e5",
    borderColor: "#6366f1",
  },
  chipText: {
    fontSize: 12,
    color: "#e5e7eb",
  },
  chipTextActive: {
    color: "#f9fafb",
    fontWeight: "700",
  },
  input: {
    borderWidth: 1,
    borderColor: "#4b5563",
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 16,
    marginBottom: 16,
    backgroundColor: "#020617",
    color: "#f9fafb",
  },
  unitsRow: {
    flexDirection: "row",
    alignItems: "flex-end",
    justifyContent: "space-between",
    marginBottom: 16,
  },
  unitColumn: {
    flex: 1,
  },
  swapColumn: {
    width: 52,
    alignItems: "center",
    justifyContent: "center",
    marginHorizontal: 8,
  },
  pickerWrapper: {
    borderWidth: 1,
    borderColor: "#d1d5db",
    borderRadius: 10,
    overflow: "hidden",
    backgroundColor: "#e5e7eb",
    height: 48,
    justifyContent: "center",
  },
  picker: {
    height: 48,
    color: "#000000",
  },
  swapButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 1,
    borderColor: "#4b5563",
    backgroundColor: "#020617",
  },
  swapText: {
    fontSize: 20,
    color: "#e5e7eb",
  },
  resultBox: {
    marginTop: 4,
    paddingVertical: 14,
    paddingHorizontal: 12,
    borderRadius: 12,
    backgroundColor: "#111827",
    borderWidth: 1,
    borderColor: "#1f2937",
  },
  resultLabel: {
    fontSize: 13,
    color: "#9ca3af",
    marginBottom: 4,
  },
  resultValue: {
    fontSize: 18,
    fontWeight: "700",
    color: "#f9fafb",
  },
});
