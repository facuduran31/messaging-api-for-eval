import { ActivityIndicator, StyleSheet, Text } from "react-native";
import { ThemedView } from "../../components/ThemedView/ThemedView";

export default function SplashScreen() {
  return (
    <ThemedView style={styles.container}>
      <ActivityIndicator size="large" color="#fff" />
      <Text style={styles.text}>Cargando...</Text>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  text: {
    color: "#fff",
    marginTop: 16,
    fontSize: 16,
  },
});
