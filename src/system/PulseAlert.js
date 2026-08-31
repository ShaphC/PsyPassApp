import React, { useEffect, useRef } from 'react';
import { Animated, View, StyleSheet } from 'react-native';
import { colors } from '../design/tokens';

export default function PulseAlert({ size = 20, color = colors.neonRed }) {
  const scaleAnim = useRef(new Animated.Value(1)).current;
  const opacityAnim = useRef(new Animated.Value(0.5)).current;

  useEffect(() => {
    Animated.loop(
      Animated.parallel([
        Animated.sequence([
          Animated.timing(scaleAnim, { toValue: 1.5, duration: 800, useNativeDriver: true }),
          Animated.timing(scaleAnim, { toValue: 1, duration: 800, useNativeDriver: true })
        ]),
        Animated.sequence([
          Animated.timing(opacityAnim, { toValue: 0.1, duration: 800, useNativeDriver: true }),
          Animated.timing(opacityAnim, { toValue: 0.5, duration: 800, useNativeDriver: true })
        ])
      ])
    ).start();
  }, []);

  return (
    <Animated.View
      style={[
        styles.pulse,
        {
          width: size,
          height: size,
          borderRadius: size / 2,
          backgroundColor: color,
          transform: [{ scale: scaleAnim }],
          opacity: opacityAnim
        }
      ]}
    />
  );
}

const styles = StyleSheet.create({
  pulse: {
    margin: 4
  }
});
