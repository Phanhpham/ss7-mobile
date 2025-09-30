import React, { useState, useEffect } from "react";
import { View, Text, StyleSheet } from "react-native";

export default function Clock() {
  // Sử dụng useState để lưu trữ thời gian
  const [currentTime, setCurrentTime] = useState(new Date());

  // Sử dụng useEffect để thiết lập setInterval
  useEffect(() => {
    // Tạo interval cập nhật thời gian mỗi giây
    const interval = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);

    // Cleanup function - quan trọng để tránh rò rỉ bộ nhớ
    return () => {
      clearInterval(interval);
    };
  }, []); // Dependency array rỗng - chỉ chạy một lần khi component mount

  // Format thời gian thành chuỗi dễ đọc
  const formatTime = (date: Date) => {
    return date.toLocaleTimeString("vi-VN", {
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
    });
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>ĐỒNG HỒ</Text>
      <View style={styles.clockBox}>
        <Text style={styles.timeText}>{formatTime(currentTime)}</Text>
      </View>
      <Text style={styles.subtitle}>Tự động cập nhật mỗi giây</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#f0f8ff",
    padding: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#2c3e50",
    marginBottom: 30,
  },
  clockBox: {
    backgroundColor: "#ffffff",
    borderRadius: 20,
    padding: 40,
    marginBottom: 20,
    borderWidth: 3,
    borderColor: "#3498db",
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.3,
    shadowRadius: 4.65,
    elevation: 8,
  },
  timeText: {
    fontSize: 48,
    fontWeight: "bold",
    color: "#2c3e50",
    textAlign: "center",
  },
  subtitle: {
    fontSize: 16,
    color: "#7f8c8d",
    fontStyle: "italic",
  },
});
