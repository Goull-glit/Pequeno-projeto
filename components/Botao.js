import React from "react";
import { TouchableOpacity, Text, StyleSheet } from "react-native";

export default function Botao({ titulo = "Clique", onPress = () => {} }) {
  return (
    <TouchableOpacity style={styles.botao} onPress={onPress}>
      <Text style={styles.texto}>{titulo}</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  botao: {
    backgroundColor: "#2196F3",
    padding: 15,
    borderRadius: 8,
    alignItems: "center",
    margin: 10,
  },
  texto: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "bold",
  },
}); 