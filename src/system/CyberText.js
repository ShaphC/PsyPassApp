import React from 'react';
import { Text } from 'react-native';
import { typography } from '../design/typography';

export default function CyberText({ variant = 'body', style, children }) {
  return (
    <Text style={[typography[variant], style]}>
      {children}
    </Text>
  );
}
