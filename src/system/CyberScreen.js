import React from 'react';
import { View, StyleSheet } from 'react-native';
import { colors } from '../design/tokens';
import CyberHUD from './CyberHUD';

export default function CyberScreen({ children }) {
  return (
    <View style={styles.container}>
      <CyberHUD />
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
    padding: 20
  }
});
