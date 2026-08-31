import React, { useEffect, useRef } from 'react';
import { Animated, View, Text, StyleSheet } from 'react-native';
import { colors } from '../design/tokens';

export default function TerminalFeed({ lines = [], speed = 50 }) {
  const translateY = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.loop(
      Animated.timing(translateY, {
        toValue: -lines.length * 20,
        duration: lines.length * speed * 100,
        useNativeDriver: true
      })
    ).start();
  }, []);

  return (
    <View style={styles.container}>
      <Animated.View style={{ transform: [{ translateY }] }}>
        {lines.map((line, i) => (
          <Text key={i} style={styles.line}>{line}</Text>
        ))}
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    height: 100,
    overflow: 'hidden',
    marginVertical: 10
  },
  line: {
    color: colors.neonCyan,
    fontFamily: 'monospace',
    fontSize: 12,
    lineHeight: 18
  }
});
