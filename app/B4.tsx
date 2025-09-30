import React from "react";
import { View, Text, StyleSheet } from "react-native";
import { useNetInfo } from "@react-native-community/netinfo";

export default function B4() {
  // Sử dụng useNetInfo để lấy thông tin mạng
  const netInfo = useNetInfo();

  // Kiểm tra trạng thái kết nối
  const isConnected = netInfo.isConnected;
  const connectionType = netInfo.type;

  // Chuyển đổi loại kết nối sang tiếng Việt
  const getConnectionTypeText = (type: string | null) => {
    switch (type) {
      case "wifi":
        return "wifi";
      case "cellular":
        return "cellular";
      case "ethernet":
        return "ethernet";
      default:
        return "unknown";
    }
  };

  return (
    <View style={styles.container}>
      {/* Thanh thông báo đỏ khi mất kết nối */}
      {!isConnected && (
        <View style={styles.noConnectionBanner}>
          <Text style={styles.bannerText}>Không có kết nối mạng</Text>
        </View>
      )}

      <Text style={styles.pageTitle}>Trang chủ</Text>

      {/* Ô hiển thị trạng thái mạng */}
      <View style={styles.statusBox}>
        <Text style={styles.statusTitle}>Trạng thái kết nối mạng</Text>

        <Text style={styles.statusText}>
          Có kết nối không? {isConnected ? "Có" : "Không"}
        </Text>

        {isConnected && (
          <Text style={styles.statusText}>
            Loại kết nối: {getConnectionTypeText(connectionType)}
          </Text>
        )}
      </View>

      {/* Mô tả trạng thái */}
      <Text style={styles.description}>
        {!isConnected
          ? "Giao diện mất kết nối mạng"
          : connectionType === "wifi"
          ? "Giao diện có kết nối mạng với wifi"
          : "Giao diện có kết nối mạng 5G trên thiết bị"}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    padding: 20,
  },
  noConnectionBanner: {
    backgroundColor: "#ff4444",
    paddingVertical: 12,
    paddingHorizontal: 20,
    marginBottom: 20,
    borderRadius: 0,
  },
  bannerText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "bold",
    textAlign: "center",
  },
  pageTitle: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#333",
    marginBottom: 30,
    textAlign: "center",
  },
  statusBox: {
    backgroundColor: "#fff",
    borderRadius: 12,
    padding: 20,
    marginBottom: 20,
    borderWidth: 2,
    borderColor: "#ddd",
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 5,
  },
  statusTitle: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#333",
    marginBottom: 15,
    textAlign: "center",
  },
  statusText: {
    fontSize: 16,
    color: "#555",
    marginBottom: 8,
    lineHeight: 24,
  },
  description: {
    fontSize: 14,
    color: "#666",
    textAlign: "center",
    fontStyle: "italic",
  },
});
