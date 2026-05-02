import React from "react";
import { View, Text, StyleSheet } from "react-native";
import { Planet } from "../types";

interface ItemCardProps {
  planet: Planet;
}

const ItemCard: React.FC<ItemCardProps> = ({ planet }) => {
  return (
    <View style={styles.card}>
      <Text style={styles.name}>{planet.name}</Text>
      <Text style={styles.type}>Tipo: {planet.type}</Text>
      <Text style={styles.distance}>
        Distancia al Sol: {planet.distanceFromSun}
      </Text>
      <Text style={styles.description}>{planet.description}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#1C2340",
    borderRadius: 12,
    padding: 16,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: "#3A4A7A",
  },
  name: {
    fontSize: 22,
    fontWeight: "bold",
    color: "#FFFFFF",
    marginBottom: 8,
  },
  type: {
    fontSize: 16,
    color: "#A9B4D0",
    marginBottom: 4,
  },
  distance: {
    fontSize: 16,
    color: "#A9B4D0",
    marginBottom: 4,
  },
  description: {
    fontSize: 14,
    color: "#DCE3F2",
    marginTop: 8,
  },
});

export default ItemCard;