import React from "react";
import { View, Text, FlatList, StyleSheet } from "react-native";
import ItemCard from "../components/ItemCard";
import { planets } from "../data/mockData";
import { Planet } from "../types";

const HomeScreen: React.FC = () => {
  const renderItem = ({ item }: { item: Planet }) => (
    <ItemCard planet={item} />
  );

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Sistema Planetario</Text>

      <FlatList
        data={planets}
        keyExtractor={(item: Planet) => item.id}
        renderItem={renderItem}
        contentContainerStyle={styles.list}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: "#0B0F2F",
  },
  title: {
    fontSize: 30,
    fontWeight: "bold",
    color: "#FFFFFF",
    textAlign: "center",
    marginBottom: 20,
  },
  list: {
    paddingBottom: 20,
  },
});

export default HomeScreen;