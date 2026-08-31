import React from 'react';
import { View, StyleSheet } from 'react-native';
import colors from '../theme/colors';

export default function GlowCard({ children }) {
  return <View style={styles.card}>{children}</View>;
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.panel,
    padding: 20,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: colors.borderGlow,
    shadowColor: colors.borderGlow,
    shadowOpacity: 0.6,
    shadowRadius: 12,
    elevation: 10,
    marginVertical: 12
  }
});
