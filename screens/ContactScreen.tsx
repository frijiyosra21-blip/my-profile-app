import React from 'react';
import { View, Text, SafeAreaView, StyleSheet, TextInput, Button, Alert } from 'react-native';
import { useColorScheme } from 'react-native';
import { getTheme } from '../theme';

export default function ContactScreen() {
  const scheme = useColorScheme();
  const theme = getTheme(scheme);

  return (
    <SafeAreaView style={[styles.safe, { backgroundColor: theme.colors.background }]}>
      <View style={[styles.container, { backgroundColor: theme.colors.card }]}>
        <Text style={[styles.title, { color: theme.colors.text }]}>Contact</Text>
        <TextInput style={[styles.input, { borderColor: theme.colors.border, color: theme.colors.text }] } placeholder="Votre nom" placeholderTextColor={theme.colors.subText} />
        <TextInput style={[styles.input, { borderColor: theme.colors.border, color: theme.colors.text }]} placeholder="Votre message" placeholderTextColor={theme.colors.subText} multiline numberOfLines={4} />
        <Button title="Envoyer" onPress={() => Alert.alert('Envoyé', 'Votre message a été envoyé (simulation).')} />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1 },
  container: { flex: 1, padding: 20 },
  title: { fontSize: 22, fontWeight: '700', marginBottom: 14 },
  input: { borderWidth: 1, borderRadius: 8, padding: 10, marginBottom: 12 },
});
