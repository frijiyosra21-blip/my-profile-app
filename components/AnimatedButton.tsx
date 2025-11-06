import React, { useRef } from 'react';
import { Animated, Pressable, Text, StyleSheet } from 'react-native';

type Props = { title: string; onPress?: () => void; backgroundColor?: string; textColor?: string };

export default function AnimatedButton({ title, onPress, backgroundColor = '#2DB68B', textColor = '#fff' }: Props) {
  const scale = useRef(new Animated.Value(1)).current;

  const animateIn = () => {
    Animated.spring(scale, { toValue: 0.96, useNativeDriver: true, friction: 3, tension: 60 }).start();
  };
  const animateOut = () => {
    Animated.spring(scale, { toValue: 1, useNativeDriver: true, friction: 3, tension: 60 }).start();
  };

  return (
    <Pressable
      onPressIn={animateIn}
      onPressOut={animateOut}
      onPress={onPress}
      style={{ borderRadius: 12 }}
    >
      <Animated.View style={[styles.button, { backgroundColor, transform: [{ scale }] }]}>
        <Text style={[styles.text, { color: textColor }]}>{title}</Text>
      </Animated.View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: { paddingVertical: 14, paddingHorizontal: 36, borderRadius: 12, alignItems: 'center', justifyContent: 'center' },
  text: { fontWeight: '700', fontSize: 16 },
});
