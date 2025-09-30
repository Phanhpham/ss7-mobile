import React, { createContext, useContext, useState } from "react";
import { View, Text, TouchableOpacity, StyleSheet, Switch } from "react-native";

// Định nghĩa ThemeContext
interface ThemeContextType {
  isDarkMode: boolean;
  toggleTheme: () => void;
  colors: {
    background: string;
    text: string;
    cardBackground: string;
    cardBorder: string;
  };
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

// Hook để sử dụng theme
const useTheme = () => {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error("useTheme must be used within a ThemeProvider");
  }
  return context;
};

// Component con
const ChildComponent = () => {
  const { colors } = useTheme();

  return (
    <View
      style={[
        styles.childComponent,
        {
          backgroundColor: colors.cardBackground,
          borderColor: colors.cardBorder,
        },
      ]}
    >
      <Text style={[styles.childText, { color: colors.text }]}>
        Đây là Component Con
      </Text>
      <GrandChildComponent />
    </View>
  );
};

// Component cháu
const GrandChildComponent = () => {
  const { colors } = useTheme();

  return (
    <Text style={[styles.grandChildText, { color: colors.text }]}>
      Tôi là Component Cháu
    </Text>
  );
};

// Component Theme Switcher
const ThemeSwitcher = () => {
  const { isDarkMode, toggleTheme, colors } = useTheme();

  return (
    <View
      style={[styles.themeSwitcher, { backgroundColor: colors.cardBackground }]}
    >
      <Text style={[styles.themeSwitcherText, { color: colors.text }]}>
        Theme Switcher
      </Text>
      <Switch
        value={isDarkMode}
        onValueChange={toggleTheme}
        trackColor={{ false: "#767577", true: "#81b0ff" }}
        thumbColor={isDarkMode ? "#f5dd4b" : "#f4f3f4"}
      />
    </View>
  );
};

// Component chính
export default function B6() {
  const [isDarkMode, setIsDarkMode] = useState(false);

  const toggleTheme = () => {
    setIsDarkMode(!isDarkMode);
  };

  // Định nghĩa màu sắc theo theme
  const colors = {
    background: isDarkMode ? "#1a1a1a" : "#ffffff",
    text: isDarkMode ? "#ffffff" : "#000000",
    cardBackground: isDarkMode ? "#2d2d2d" : "#f5f5f5",
    cardBorder: isDarkMode ? "#ffffff" : "#cccccc",
  };

  const themeValue = {
    isDarkMode,
    toggleTheme,
    colors,
  };

  return (
    <ThemeContext.Provider value={themeValue}>
      <View style={[styles.container, { backgroundColor: colors.background }]}>
        <Text style={[styles.title, { color: colors.text }]}>Trang chủ</Text>

        <ThemeSwitcher />

        <ChildComponent />

        <Text style={[styles.modeText, { color: colors.text }]}>
          {isDarkMode ? "Giao diện màn hình tối" : "Giao diện màn hình sáng"}
        </Text>
      </View>
    </ThemeContext.Provider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 20,
    textAlign: "center",
  },
  themeSwitcher: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    padding: 15,
    borderRadius: 8,
    marginBottom: 20,
  },
  themeSwitcherText: {
    fontSize: 16,
    fontWeight: "bold",
  },
  childComponent: {
    padding: 20,
    borderRadius: 8,
    borderWidth: 1,
    marginBottom: 20,
  },
  childText: {
    fontSize: 16,
    marginBottom: 10,
  },
  grandChildText: {
    fontSize: 14,
    fontStyle: "italic",
  },
  modeText: {
    fontSize: 14,
    textAlign: "center",
    fontStyle: "italic",
  },
});
