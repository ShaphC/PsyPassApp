import React, { useRef, useEffect } from 'react';
import { Animated, View, StyleSheet, Dimensions } from 'react-native';
import Svg, { Circle, Line } from 'react-native-svg';
import { colors } from '../design/tokens';

const { width } = Dimensions.get('window');
const SIZE = 180;

export default function RadarHUD({ targets = [] }) {
  const rotateAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.loop(
      Animated.timing(rotateAnim, {
        toValue: 1,
        duration: 4000,
        useNativeDriver: true
      })
    ).start();
  }, []);

  const rotation = rotateAnim.interpolate({
    inputRange: [0, 1],
    outputRange: ['0deg', '360deg']
  });

  return (
    <View style={styles.container}>
      <Animated.View style={{ transform: [{ rotate: rotation }] }}>
        <Svg height={SIZE} width={SIZE} viewBox={`0 0 ${SIZE} ${SIZE}`}>
          {/* Radar rings */}
          {[1, 2, 3].map(i => (
            <Circle
              key={i}
              cx={SIZE/2}
              cy={SIZE/2}
              r={(SIZE/2 / 3) * i}
              stroke={colors.neonCyan}
              strokeWidth="1"
              fill="transparent"
              opacity={0.3}
            />
          ))}
          {/* Sweep line */}
          <Line
            x1={SIZE/2}
            y1={SIZE/2}
            x2={SIZE/2}
            y2={0}
            stroke={colors.neonCyan}
            strokeWidth="2"
            opacity={0.5}
          />
        </Svg>
      </Animated.View>

      {/* Target blips */}
      {targets.map((t, i) => (
        <View
          key={i}
          style={{
            position: 'absolute',
            top: SIZE/2 - t.offsetY,
            left: SIZE/2 + t.offsetX,
            width: 8,
            height: 8,
            borderRadius: 4,
            backgroundColor: colors.neonRed
          }}
        />
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: SIZE,
    height: SIZE,
    justifyContent: 'center',
    alignItems: 'center',
    marginVertical: 20
  }
});
