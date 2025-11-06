import React from 'react';
import { View, Text, SafeAreaView, Switch, StyleSheet, ScrollView } from 'react-native';
import { getTheme } from '../theme';
import ProfileHeader from '../components/ProfileHeader';
import SkillBadge from '../components/SkillBadge';
import AnimatedButton from '../components/AnimatedButton';

type Props = {
  navigation: any;
  colorScheme: 'light' | 'dark';
  setColorScheme: (value: 'light' | 'dark') => void;
};

export default function HomeScreen({ navigation, colorScheme, setColorScheme }: Props) {
  const theme = getTheme(colorScheme);
  const skills = ['React Native', 'TypeScript', 'UI/UX', 'Firebase', 'Node.js'];

  return (
    <SafeAreaView style={[styles.safe, { backgroundColor: theme.colors.background }]}>
      <ScrollView contentContainerStyle={{ alignItems: 'center' }}>
        {/* 🌗 Bouton switch de mode clair/sombre */}
        <View style={styles.switchContainer}>
          <Text style={[styles.switchLabel, { color: theme.colors.text }]}>
            {colorScheme === 'dark' ? '🌙 Mode sombre' : '🌞 Mode clair'}
          </Text>
          <Switch
            value={colorScheme === 'dark'}
            onValueChange={(value) => setColorScheme(value ? 'dark' : 'light')}
            trackColor={{ false: '#767577', true: '#81b0ff' }}
            thumbColor={colorScheme === 'dark' ? '#f4f3f4' : '#2DB68B'}
          />
        </View>

        {/* 👩‍💻 Profil */}
        <ProfileHeader />

        {/* 💡 Compétences */}
        <Text style={[styles.title, { color: theme.colors.text }]}>Compétences</Text>
        <View style={styles.skills}>
          {skills.map((s) => (
            <SkillBadge key={s} skill={s} />
          ))}
        </View>

        {/* 🔘 Bouton principal */}
        <AnimatedButton
          title="Suivre"
          backgroundColor={theme.colors.primary}
          textColor={theme.colors.buttonText}
          onPress={() => alert('Vous suivez ce profil ✅')}
        />

        {/* 🔁 Navigation vers autres pages */}
        <View style={styles.navRow}>
          <AnimatedButton
            title="Portfolio"
            onPress={() => navigation.navigate('Portfolio')}
            backgroundColor="#4B7CF5"
          />
          <AnimatedButton
            title="Contact"
            onPress={() => navigation.navigate('Contact')}
            backgroundColor="#FF8A65"
          />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    paddingHorizontal: 16,
  },
  switchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    width: '100%',
    marginVertical: 12,
    paddingHorizontal: 10,
  },
  switchLabel: {
    fontSize: 16,
    fontWeight: '600',
  },
  title: {
    fontSize: 20,
    fontWeight: '700',
    marginVertical: 10,
  },
  skills: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
  },
  navRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    width: '100%',
    marginTop: 14,
  },
});
