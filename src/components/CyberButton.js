import React from 'react';
import { TouchableOpacity, Text, StyleSheet } from 'react-native';
import colors from '../theme/colors';

export default function CyberButton({ title, onPress, color }) {
  return (
    <TouchableOpacity
      style={[styles.button, { borderColor: color || colors.neonBlue }]}
      onPress={onPress}
    >
      <Text style={[styles.text, { color: color || colors.neonBlue }]}>
        {title}
      </Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  button: {
    borderWidth: 1.5,
    padding: 14,
    marginVertical: 10,
    alignItems: 'center',
    borderRadius: 6,
    backgroundColor: 'transparent'
  },
  text: {
    fontSize: 16,
    fontWeight: '600',
    letterSpacing: 1
  }
});
