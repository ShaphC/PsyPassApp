import React, { useEffect, useRef } from 'react';
import { View, Animated, StyleSheet, Text } from 'react-native';
import colors from '../theme/colors';

export default function CyberMeter({ value }) {
  const widthAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.timing(widthAnim, {
      toValue: value,
      duration: 1200,
      useNativeDriver: false
    }).start();
  }, [value]);

  const barWidth = widthAnim.interpolate({
    inputRange: [0, 300],
    outputRange: ['0%', '100%']
  });

  const barColor =
    value > 150 ? colors.neonRed : colors.neonGreen;

  return (
    <View style={styles.container}>
      <Text style={styles.label}>CRIME COEFFICIENT: {value}</Text>
      <View style={styles.barBg}>
        <Animated.View
          style={[
            styles.bar,
            { width: barWidth, backgroundColor: barColor }
          ]}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { marginTop: 15 },
  label: {
    color: colors.textPrimary,
    marginBottom: 6,
    letterSpacing: 1
  },
  barBg: {
    height: 8,
    backgroundColor: '#0D1B2A',
    borderRadius: 4,
    overflow: 'hidden'
  },
  bar: {
    height: '100%'
  }
});
