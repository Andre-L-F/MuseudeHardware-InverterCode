import { useEffect, useRef } from 'react';
import { Animated, StyleSheet, View, useWindowDimensions } from 'react-native';
import { colors } from '../theme/colors';

const GRID_SPACING = 28;
const RIPPLE_SIZE = 520;

export interface GridRipple {
  x: number;
  y: number;
  id: number;
}

interface BackgroundGridProps {
  ripple?: GridRipple;
}

export function BackgroundGrid({ ripple }: BackgroundGridProps) {
  const { width, height } = useWindowDimensions();
  const progress = useRef(new Animated.Value(0)).current;
  const horizontalLines = Math.ceil(height / GRID_SPACING) + 1;
  const verticalLines = Math.ceil(width / GRID_SPACING) + 1;

  useEffect(() => {
    if (!ripple) return;

    progress.setValue(0);
    const animation = Animated.timing(progress, {
      toValue: 1,
      duration: 900,
      useNativeDriver: true,
    });
    animation.start();

    return () => animation.stop();
  }, [progress, ripple?.id]);

  const rippleOpacity = progress.interpolate({
    inputRange: [0, 0.12, 0.55, 1],
    outputRange: [0, 0.32, 0.18, 0],
  });
  const rippleScale = progress.interpolate({
    inputRange: [0, 1],
    outputRange: [0.08, 1.25],
  });

  return (
    <View pointerEvents="none" style={StyleSheet.absoluteFill}>
      <View style={styles.grid}>
        {Array.from({ length: verticalLines }, (_, index) => (
          <View key={`v-${index}`} style={[styles.verticalLine, { left: index * GRID_SPACING }]} />
        ))}
        {Array.from({ length: horizontalLines }, (_, index) => (
          <View key={`h-${index}`} style={[styles.horizontalLine, { top: index * GRID_SPACING }]} />
        ))}
      </View>
      {ripple ? (
        <Animated.View
          style={[
            styles.ripple,
            {
              left: ripple.x - RIPPLE_SIZE / 2,
              top: ripple.y - RIPPLE_SIZE / 2,
              opacity: rippleOpacity,
              transform: [{ scale: rippleScale }],
            },
          ]}
        />
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  grid: { ...StyleSheet.absoluteFill, overflow: 'hidden' },
  verticalLine: {
    position: 'absolute',
    top: 0,
    bottom: 0,
    width: 1,
    backgroundColor: colors.grid,
    opacity: 0.68,
  },
  horizontalLine: {
    position: 'absolute',
    left: 0,
    right: 0,
    height: 1,
    backgroundColor: colors.grid,
    opacity: 0.68,
  },
  ripple: {
    position: 'absolute',
    width: RIPPLE_SIZE,
    height: RIPPLE_SIZE,
    borderRadius: RIPPLE_SIZE / 2,
    borderWidth: 1,
    borderColor: colors.glow,
    backgroundColor: 'rgba(139,92,246,0.035)',
    shadowColor: colors.glow,
    shadowOpacity: 0.6,
    shadowRadius: 18,
    elevation: 4,
  },
});
