import React from 'react';
import { View, Text, StyleSheet, StatusBar } from 'react-native';

export default function App() {
  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#0f172a" />
      <Text style={styles.title}>Projeto React Native</Text>
      <Text style={styles.name}>Jefferson Ricardo Gomes de Souza</Text>
      <Text style={styles.subtitle}>Atividade inicial modificada</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0f172a',
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    fontSize: 22,
    color: '#e5e7eb',
    fontWeight: 'bold',
    marginBottom: 8,
  },
  name: {
    fontSize: 18,
    color: '#38bdf8',
    marginBottom: 4,
  },
  subtitle: {
    fontSize: 14,
    color: '#cbd5e1',
  },
});
