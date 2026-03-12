import React, { useState } from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";

function Pet({ isim, tur }: { isim: string; tur: string }) {
  const [aclik, setAclik] = useState(50);
  const [mutluluk, setMutluluk] = useState(50);

  const getMood = () => {
    if (mutluluk > 70) return "😸";
    if (mutluluk > 40) return "🙂";
    return "😿";
  };

  return (
    <View style={styles.card}>
      <Text style={styles.emoji}>{getMood()}</Text>

      <Text style={styles.name}>{isim}</Text>
      <Text style={styles.type}>{tur}</Text>

      <Text>Açlık: {aclik}</Text>
      <Text>Mutluluk: {mutluluk}</Text>

      <TouchableOpacity
        style={styles.button}
        onPress={() => setAclik(aclik - 10)}
      >
        <Text style={styles.buttonText}>🍗 Besle</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.button}
        onPress={() => setMutluluk(mutluluk + 10)}
      >
        <Text style={styles.buttonText}>🎾 Oyna</Text>
      </TouchableOpacity>
    </View>
  );
}

export default function Index() {
  return (
    <View style={styles.container}>
      <Pet isim="Mimi" tur="Kedi" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  card: {
    width: 250,
    padding: 20,
    borderRadius: 12,
    backgroundColor: "white",
    alignItems: "center",
  },
  emoji: { fontSize: 50 },
  name: { fontSize: 22, fontWeight: "bold" },
  type: { fontSize: 16, marginBottom: 10 },
  button: {
    marginTop: 10,
    backgroundColor: "#4CAF50",
    padding: 10,
    borderRadius: 8,
    width: "100%",
    alignItems: "center",
  },
  buttonText: {
    color: "white",
    fontWeight: "bold",
  },
});
