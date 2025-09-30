import React, { useState } from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";

export default function Counter() {
  // Sử dụng useState để lưu trữ giá trị của bộ đếm
  const [count, setCount] = useState(0);

  // Hàm tăng giá trị lên 1
  const increase = () => {
    setCount(count + 1);
  };

  // Hàm giảm giá trị đi 1
  const decrease = () => {
    setCount(count - 1);
  };

  return (
    <View style={styles.container}>
      {/* Hiển thị số đếm */}
      <View style={styles.counterBox}>
        <Text style={styles.counterText}>{count}</Text>
      </View>

      {/* Hai nút Tăng và Giảm */}
      <View style={styles.buttonContainer}>
        <TouchableOpacity style={styles.decreaseButton} onPress={decrease}>
          <Text style={styles.buttonText}>GIẢM (-)</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.increaseButton} onPress={increase}>
          <Text style={styles.buttonText}>TĂNG (+)</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#f5f5f5",
    padding: 20,
  },
  counterBox: {
    backgroundColor: "#e3f2fd",
    borderRadius: 12,
    padding: 40,
    marginBottom: 30,
    borderWidth: 2,
    borderColor: "#2196f3",
    minWidth: 120,
    alignItems: "center",
  },
  counterText: {
    fontSize: 48,
    fontWeight: "bold",
    color: "#000",
  },
  buttonContainer: {
    flexDirection: "row",
    gap: 15,
  },
  decreaseButton: {
    backgroundColor: "#2196f3",
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 8,
    minWidth: 100,
    alignItems: "center",
  },
  increaseButton: {
    backgroundColor: "#e3f2fd",
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 8,
    borderWidth: 2,
    borderColor: "#2196f3",
    minWidth: 100,
    alignItems: "center",
  },
  buttonText: {
    fontSize: 16,
    fontWeight: "bold",
    color: "black",
  },
});
