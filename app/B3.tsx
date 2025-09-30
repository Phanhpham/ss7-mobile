import React, { useRef } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
} from "react-native";

export default function B3() {
  // Sử dụng useRef để tạo tham chiếu đến TextInput
  const inputRef = useRef<TextInput>(null);

  // Hàm focus vào ô nhập liệu
  const focusInput = () => {
    inputRef.current?.focus();
  };

  return (
    <View style={styles.container}>
      <Text style={styles.label}>Ô nhập liệu:</Text>

      <TextInput
        ref={inputRef}
        style={styles.textInput}
        placeholder="Nhập nội dung..."
        placeholderTextColor="#999"
      />

      <TouchableOpacity style={styles.focusButton} onPress={focusInput}>
        <Text style={styles.buttonText}>FOCUS VÀO Ô NHẬP LIỆU</Text>
      </TouchableOpacity>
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
  label: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#333",
    marginBottom: 15,
  },
  textInput: {
    width: "100%",
    height: 50,
    borderWidth: 2,
    borderColor: "#ddd",
    borderRadius: 8,
    paddingHorizontal: 15,
    fontSize: 16,
    backgroundColor: "#fff",
    marginBottom: 20,
  },
  focusButton: {
    backgroundColor: "#2196f3",
    paddingHorizontal: 20,
    paddingVertical: 15,
    borderRadius: 8,
    minWidth: 200,
    alignItems: "center",
  },
  buttonText: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#fff",
  },
});
