import React, { useEffect, useRef } from 'react';
import { Animated, View, StyleSheet } from 'react-native';
import colors from '../theme/colors';

export default function HUDOverlay() {
  const scanAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.loop(
      Animated.timing(scanAnim, {
        toValue: 1,
        duration: 4000,
        useNativeDriver: true
      })
    ).start();
  }, []);

  const translateY = scanAnim.interpolate({
    inputRange: [0, 1],
    outputRange: [-600, 600]
  });

  return (
    <View style={StyleSheet.absoluteFill}>
      {/* Grid */}
      <View style={styles.grid} />

      {/* Scan line */}
      <Animated.View
        style={[
          styles.scanLine,
          { transform: [{ translateY }] }
        ]}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  grid: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'transparent',
    borderColor: 'rgba(0,229,255,0.08)',
    borderWidth: 0.5
  },
  scanLine: {
    position: 'absolute',
    width: '100%',
    height: 2,
    backgroundColor: colors.neonCyan,
    opacity: 0.3
  }
});
