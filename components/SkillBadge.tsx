import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { getTheme } from '../theme';

type Props = { skill: string; scheme?: 'light' | 'dark' };

export default function SkillBadge({ skill }: Props) {
  return (
    <View style={styles.badge}>
      <Text style={styles.text}>{skill}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  badge: { backgroundColor: '#E9F5FF', paddingVertical: 8, paddingHorizontal: 12, borderRadius: 18, margin: 6 },
  text: { color: '#1A73E8', fontWeight: '600' },
});
