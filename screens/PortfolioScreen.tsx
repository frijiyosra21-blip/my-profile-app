import React from 'react';
import { View, Text, SafeAreaView, StyleSheet } from 'react-native';
import { getTheme } from '../theme';
import { useColorScheme } from 'react-native';

export default function PortfolioScreen() {
  const scheme = useColorScheme();
  const theme = getTheme(scheme);

  return (
    <SafeAreaView style={[styles.safe, { backgroundColor: theme.colors.background }]}>
      <View style={[styles.container, { backgroundColor: theme.colors.card }]}>
        <Text style={[styles.title, { color: theme.colors.text }]}>Portfolio</Text>
        <Text style={[styles.text, { color: theme.colors.subText }]}>
          Ici tu peux présenter tes projets : images, descriptions, liens GitHub, démos, etc.
        </Text>
        <View style={styles.placeholder}>
          <Text style={{ color: theme.colors.subText }}>Exemple de projet 1</Text>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1 },
  container: { flex: 1, padding: 20 },
  title: { fontSize: 22, fontWeight: '700', marginBottom: 10 },
  text: { fontSize: 14 },
  placeholder: { marginTop: 18, height: 140, borderRadius: 8, borderWidth: 1, borderStyle: 'dashed', justifyContent: 'center', alignItems: 'center' },
});
