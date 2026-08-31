import React, { useEffect, useRef } from 'react';
import { View, Animated, StyleSheet, Dimensions } from 'react-native';
import { colors } from '../design/tokens';

const { width, height } = Dimensions.get('window');

export default function CyberHUD() {
  const scanAnim = useRef(new Animated.Value(0)).current;
  const flickerAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    // Scan line animation
    Animated.loop(
      Animated.timing(scanAnim, {
        toValue: 1,
        duration: 4000,
        useNativeDriver: true
      })
    ).start();

    // Flicker animation
    Animated.loop(
      Animated.sequence([
        Animated.timing(flickerAnim, { toValue: 0.3, duration: 100, useNativeDriver: true }),
        Animated.timing(flickerAnim, { toValue: 1, duration: 200, useNativeDriver: true })
      ])
    ).start();
  }, []);

  const translateY = scanAnim.interpolate({
    inputRange: [0, 1],
    outputRange: [-height, height]
  });

  return (
    <View style={StyleSheet.absoluteFill}>
      {/* Grid */}
      <View style={styles.grid} />

      {/* Scan Line */}
      <Animated.View
        style={[
          styles.scanLine,
          {
            transform: [{ translateY }],
            opacity: flickerAnim
          }
        ]}
      />

      {/* HUD icons */}
      <View style={styles.icons}>
        <View style={styles.circle} />
        <View style={[styles.triangle, { top: 50, left: width - 60 }]} />
        <View style={[styles.circle, { top: 150, left: width / 2 }]} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  grid: {
    ...StyleSheet.absoluteFillObject,
    borderColor: 'rgba(0,229,255,0.08)',
    borderWidth: 0.5
  },
  scanLine: {
    position: 'absolute',
    width: '100%',
    height: 2,
    backgroundColor: colors.neonCyan
  },
  icons: {
    ...StyleSheet.absoluteFillObject
  },
  circle: {
    position: 'absolute',
    width: 12,
    height: 12,
    borderRadius: 6,
    borderWidth: 1.5,
    borderColor: colors.neonCyan,
    top: 80,
    left: 30
  },
  triangle: {
    position: 'absolute',
    width: 0,
    height: 0,
    borderLeftWidth: 8,
    borderRightWidth: 8,
    borderBottomWidth: 14,
    borderLeftColor: 'transparent',
    borderRightColor: 'transparent',
    borderBottomColor: colors.neonCyan
  }
});
