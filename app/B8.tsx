import React, { useState, useEffect } from "react";
import { View, Text, TextInput, StyleSheet, Alert } from "react-native";

// Custom hook useDebounce
function useDebounce<T>(value: T, delay: number): T {
  const [debouncedValue, setDebouncedValue] = useState<T>(value);

  useEffect(() => {
    // Tạo timeout để cập nhật giá trị debounced
    const handler = setTimeout(() => {
      setDebouncedValue(value);
    }, delay);

    // Cleanup function - quan trọng để tránh rò rỉ bộ nhớ
    return () => {
      clearTimeout(handler);
    };
  }, [value, delay]); // Dependency array: value và delay

  return debouncedValue;
}

// Component tìm kiếm
export default function B8() {
  const [searchText, setSearchText] = useState("");
  const [isSearching, setIsSearching] = useState(false);
  const [searchResults, setSearchResults] = useState<string[]>([]);

  // Sử dụng useDebounce hook với delay 500ms
  const debouncedSearchText = useDebounce(searchText, 500);

  // Mô phỏng API call
  const searchAPI = async (query: string) => {
    if (!query.trim()) {
      setSearchResults([]);
      return;
    }

    setIsSearching(true);

    // Mô phỏng delay API
    await new Promise((resolve) => setTimeout(resolve, 1000));

    // Mô phỏng kết quả tìm kiếm
    const mockResults = [
      `Kết quả 1 cho "${query}"`,
      `Kết quả 2 cho "${query}"`,
      `Kết quả 3 cho "${query}"`,
    ];

    setSearchResults(mockResults);
    setIsSearching(false);
  };

  // Effect để gọi API khi debouncedSearchText thay đổi
  useEffect(() => {
    searchAPI(debouncedSearchText);
  }, [debouncedSearchText]);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Tìm kiếm với useDebounce</Text>

      <TextInput
        style={styles.searchInput}
        placeholder="Nhập từ khóa tìm kiếm..."
        value={searchText}
        onChangeText={setSearchText}
        placeholderTextColor="#999"
      />

      <View style={styles.infoContainer}>
        <Text style={styles.infoText}>Text hiện tại: "{searchText}"</Text>
        <Text style={styles.infoText}>
          Text debounced: "{debouncedSearchText}"
        </Text>
        <Text style={styles.infoText}>Delay: 500ms</Text>
      </View>

      {isSearching && (
        <Text style={styles.searchingText}>Đang tìm kiếm...</Text>
      )}

      {searchResults.length > 0 && (
        <View style={styles.resultsContainer}>
          <Text style={styles.resultsTitle}>Kết quả tìm kiếm:</Text>
          {searchResults.map((result, index) => (
            <Text key={index} style={styles.resultItem}>
              {result}
            </Text>
          ))}
        </View>
      )}

      <View style={styles.explanationContainer}>
        <Text style={styles.explanationTitle}>Giải thích:</Text>
        <Text style={styles.explanationText}>
          • Hook useDebounce giúp tránh gọi API liên tục
        </Text>
        <Text style={styles.explanationText}>
          • Chỉ gọi API sau khi người dùng ngừng gõ 500ms
        </Text>
        <Text style={styles.explanationText}>
          • Sử dụng setTimeout và clearTimeout
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f5f5f5",
    padding: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#333",
    marginBottom: 20,
    textAlign: "center",
  },
  searchInput: {
    height: 50,
    backgroundColor: "#fff",
    borderRadius: 8,
    paddingHorizontal: 15,
    fontSize: 16,
    borderWidth: 1,
    borderColor: "#ddd",
    marginBottom: 20,
  },
  infoContainer: {
    backgroundColor: "#e3f2fd",
    padding: 15,
    borderRadius: 8,
    marginBottom: 20,
  },
  infoText: {
    fontSize: 14,
    color: "#1976d2",
    marginBottom: 5,
  },
  searchingText: {
    fontSize: 16,
    color: "#ff9800",
    textAlign: "center",
    marginBottom: 20,
    fontStyle: "italic",
  },
  resultsContainer: {
    backgroundColor: "#fff",
    padding: 15,
    borderRadius: 8,
    marginBottom: 20,
    borderWidth: 1,
    borderColor: "#ddd",
  },
  resultsTitle: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#333",
    marginBottom: 10,
  },
  resultItem: {
    fontSize: 14,
    color: "#666",
    marginBottom: 5,
    paddingLeft: 10,
  },
  explanationContainer: {
    backgroundColor: "#f0f8ff",
    padding: 15,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: "#2196f3",
  },
  explanationTitle: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#1976d2",
    marginBottom: 10,
  },
  explanationText: {
    fontSize: 14,
    color: "#1976d2",
    marginBottom: 5,
  },
});
