import React, { useState } from "react";
import { View, Text, StyleSheet, TextInput, Pressable } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { MaterialIcons } from "@expo/vector-icons";
import { Colors } from "../../constants/colors";
const SearchPage: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState("");
  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Search Meals</Text>
        <Text style={styles.headerSubtitle}>Find your favorite dishes</Text>
      </View>

      <View style={styles.searchContainer}>
        <MaterialIcons name="search" size={20} color={Colors.light.inputIcon} />
        <TextInput
          style={styles.searchInput}
          placeholder="Search meals, restaurants..."
          placeholderTextColor={Colors.light.textSecondary}
          value={searchQuery}
          onChangeText={setSearchQuery}
        />
        {searchQuery.length > 0 && (
          <Pressable onPress={() => setSearchQuery("")}>
            <MaterialIcons
              name="close"
              size={20}
              color={Colors.light.inputIcon}
            />
          </Pressable>
        )}
      </View>

      <View style={styles.emptyContainer}>
        <MaterialIcons name="search" size={80} color={Colors.light.grey300} />
        <Text style={styles.emptyTitle}>Start searching</Text>
        <Text style={styles.emptySubtitle}>
          Type a meal name or restaurant to find what you're looking for
        </Text>
      </View>
    </SafeAreaView>
  );
};
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.light.background,
  },
  header: {
    paddingHorizontal: 16,
    paddingTop: 16,
    paddingBottom: 12,
    backgroundColor: Colors.light.white,
    borderBottomColor: Colors.light.cardBorder,
    borderBottomWidth: 1,
  },
  headerTitle: {
    fontFamily: "Poppins-Bold",
    fontSize: 24,
    color: Colors.light.textPrimary,
    marginBottom: 4,
  },
  headerSubtitle: {
    fontFamily: "Poppins-Regular",
    fontSize: 13,
    color: Colors.light.textSecondary,
  },
  searchContainer: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: Colors.light.cardBackground,
    marginHorizontal: 16,
    marginTop: 16,
    paddingHorizontal: 12,
    borderRadius: 12,
    borderColor: Colors.light.inputBorder,
    borderWidth: 1,
  },
  searchInput: {
    flex: 1,
    paddingHorizontal: 12,
    paddingVertical: 12,
    fontFamily: "Poppins-Regular",
    fontSize: 14,
    color: Colors.light.inputText,
  },
  emptyContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 32,
  },
  emptyTitle: {
    fontFamily: "Poppins-Bold",
    fontSize: 18,
    color: Colors.light.textPrimary,
    marginTop: 16,
    marginBottom: 8,
  },
  emptySubtitle: {
    fontFamily: "Poppins-Regular",
    fontSize: 13,
    color: Colors.light.textSecondary,
    textAlign: "center",
  },
});
export default SearchPage;
