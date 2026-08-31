import React from 'react';
import { View, StyleSheet } from 'react-native';
import { colors } from '../design/tokens';

export default function CyberPanel({ children }) {
  return <View style={styles.panel}>{children}</View>;
}

const styles = StyleSheet.create({
  panel: {
    backgroundColor: colors.panel,
    padding: 20,
    borderRadius: 6,
    borderWidth: 1,
    borderColor: colors.neonBlue,
    shadowColor: colors.neonBlue,
    shadowOpacity: 0.5,
    shadowRadius: 12,
    elevation: 8,
    marginVertical: 12
  }
});
