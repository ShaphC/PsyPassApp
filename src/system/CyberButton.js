import React from 'react';
import { TouchableOpacity, Text, StyleSheet } from 'react-native';
import { riskColors, colors } from '../design/tokens';

export default function CyberButton({ title, risk = 'low', onPress }) {
  const color = riskColors[risk] || colors.neonBlue;

  return (
    <TouchableOpacity
      style={[styles.button, { borderColor: color }]}
      onPress={onPress}
    >
      <Text style={[styles.text, { color }]}>
        {title}
      </Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  button: {
    borderWidth: 1.5,
    padding: 14,
    borderRadius: 4,
    marginVertical: 10,
    alignItems: 'center'
  },
  text: {
    letterSpacing: 2,
    fontWeight: '600'
  }
});
