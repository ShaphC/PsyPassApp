import React from 'react';
import { View, StyleSheet } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { spacing } from '../design/spacing';

export default function GlowPanel({ children }) {
  return (
    <LinearGradient
      colors={['#00F0FF', '#00FFB2']}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
      style={styles.gradientBorder}
    >
      <View style={styles.inner}>{children}</View>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  gradientBorder: {
    padding: 2,
    borderRadius: 8,
    marginVertical: spacing.sm
  },
  inner: {
    backgroundColor: 'rgba(15,25,45,0.85)',
    borderRadius: 6,
    padding: spacing.md
  }
});
