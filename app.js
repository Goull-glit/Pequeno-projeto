import React from "react";
import { View, StyleSheet, Alert } from "react-native";

import Header from "./components/headereader";
import Footer from "./components/footer";
import Botao from "./components/Botao";

export default function App() {
  return (
    <View style={styles.container}>
      <Header />

      <Botao 
        titulo="Clique aqui"
        onPress={() => Alert.alert("Botão pressionado!")}
      />

      <Footer />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "space-between",
    marginTop: 40
  }
});