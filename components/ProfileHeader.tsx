import React, { useEffect, useState } from 'react';
import { View, Text, Image, ActivityIndicator, StyleSheet } from 'react-native';
import { getTheme } from '../theme';

type Props = { scheme?: 'light' | 'dark' };

export default function ProfileHeader() {
  const [uri, setUri] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const theme = getTheme(undefined as any); // we'll use colors passed from parent via inline styles where needed

  useEffect(() => {
    let isMounted = true;
    fetch('https://randomuser.me/api/')
      .then((res) => res.json())
      .then((data) => {
        if (!isMounted) return;
        const pic = data?.results?.[0]?.picture?.large;
        setUri(pic || null);
      })
      .catch(() => setUri(null))
      .finally(() => setLoading(false));
    return () => { isMounted = false; };
  }, []);

  return (
    <View style={styles.container}>
      <View style={styles.imageWrapper}>
        {loading ? (
          <ActivityIndicator size="large" />
        ) : (
          <Image
            source={uri ? { uri } : require('../assets/profile.png')}
            style={styles.image}
            resizeMode="cover"
          />
        )}
      </View>
      <Text style={styles.name}>Yossra friji</Text>
      <Text style={styles.bio}>Développeuse mobile passionnée par React Native et l'UI design.</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { alignItems: 'center', width: '100%', marginTop: 8, marginBottom: 12 },
  imageWrapper: {
    width: 140,
    height: 140,
    borderRadius: 70,
    overflow: 'hidden',
    borderWidth: 6,
    borderColor: '#fff',
    elevation: 4,
    backgroundColor: '#ddd',
  },
  image: { width: '100%', height: '100%' },
  name: { marginTop: 12, fontSize: 22, fontWeight: '700', color: '#111827' },
  bio: { marginTop: 8, textAlign: 'center', color: '#6B7280', paddingHorizontal: 20 },
});
