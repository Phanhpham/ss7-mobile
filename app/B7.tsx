import React from "react";
import { View, Text, StyleSheet, Dimensions } from "react-native";

export default function B7() {
  // Sử dụng useDimensions để lấy thông tin màn hình
  const { width, height } = Dimensions.get("window");

  // Xác định chế độ dựa vào width và height
  const isPortrait = height > width;
  const orientation = isPortrait ? "Dọc (Portrait)" : "Ngang (Landscape)";

  // Dữ liệu các item
  const items = [
    "Item 1",
    "Item 2",
    "Item 3",
    "Item 4",
    "Item 5",
    "Item 6",
    "Item 7",
  ];

  // Render item
  const renderItem = (item: string, index: number) => (
    <View key={index} style={styles.item}>
      <Text style={styles.itemText}>{item}</Text>
    </View>
  );

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Trang chủ</Text>
      <Text style={styles.subtitle}>Chế độ hiển thị: {orientation}</Text>

      {/* Layout thay đổi theo orientation */}
      <View
        style={[
          styles.itemsContainer,
          isPortrait ? styles.portraitLayout : styles.landscapeLayout,
        ]}
      >
        {isPortrait ? (
          // Portrait: 1 cột
          <View style={styles.portraitColumn}>
            {items.map((item, index) => renderItem(item, index))}
          </View>
        ) : (
          // Landscape: 2 cột
          <View style={styles.landscapeGrid}>
            <View style={styles.landscapeColumn}>
              {items
                .slice(0, Math.ceil(items.length / 2))
                .map((item, index) => renderItem(item, index))}
            </View>
            <View style={styles.landscapeColumn}>
              {items
                .slice(Math.ceil(items.length / 2))
                .map((item, index) =>
                  renderItem(item, index + Math.ceil(items.length / 2))
                )}
            </View>
          </View>
        )}
      </View>

      <Text style={styles.modeText}>
        {isPortrait ? "Giao diện màn hình dọc" : "Giao diện màn hình nằm ngang"}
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
  title: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#333",
    marginBottom: 10,
    textAlign: "center",
  },
  subtitle: {
    fontSize: 16,
    color: "#666",
    marginBottom: 20,
    textAlign: "center",
  },
  itemsContainer: {
    flex: 1,
    marginBottom: 20,
  },
  portraitLayout: {
    flexDirection: "column",
  },
  landscapeLayout: {
    flexDirection: "row",
  },
  portraitColumn: {
    flex: 1,
  },
  landscapeGrid: {
    flex: 1,
    flexDirection: "row",
    gap: 10,
  },
  landscapeColumn: {
    flex: 1,
  },
  item: {
    backgroundColor: "#f5f5f5",
    borderRadius: 8,
    padding: 15,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: "#ddd",
    alignItems: "center",
  },
  itemText: {
    fontSize: 16,
    color: "#333",
    fontWeight: "500",
  },
  modeText: {
    fontSize: 14,
    color: "#666",
    textAlign: "center",
    fontStyle: "italic",
  },
});
