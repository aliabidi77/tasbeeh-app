import { Ionicons } from '@expo/vector-icons';
import * as Haptics from 'expo-haptics';
import { useCallback, useState } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withSequence,
  withSpring,
  withTiming,
} from 'react-native-reanimated';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';

export default function HomeScreen() {
  const [count, setCount] = useState(0);

  // Animation values
  const scale = useSharedValue(1);
  const resetRotation = useSharedValue(0);

  const animatedCircleStyle = useAnimatedStyle(() => {
    return {
      transform: [{ scale: scale.value }],
    };
  });

  const animatedResetStyle = useAnimatedStyle(() => {
    return {
      transform: [{ rotate: `${resetRotation.value}deg` }],
    };
  });

  const increment = useCallback(() => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Heavy);
    setCount((prev) => prev + 1);

    // Pulse animation
    scale.value = withSequence(
      withTiming(0.9, { duration: 50 }),
      withSpring(1, { damping: 10, stiffness: 400 })
    );
  }, []);

  const reset = useCallback(() => {
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Warning);
    setCount(0);

    // Spin animation
    resetRotation.value = withSequence(
      withTiming(resetRotation.value - 10, { duration: 50 }),
      withSpring(resetRotation.value + 360, { damping: 12, stiffness: 200 })
    );
  }, []);

  return (
    <ThemedView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <ThemedText type="title" style={styles.title}>Tasbeeh</ThemedText>
        <Pressable 
          onPress={reset} 
          style={({ pressed }) => [
            styles.resetButton,
            pressed && styles.resetButtonPressed
          ]}
        >
          <Animated.View style={animatedResetStyle}>
            <Ionicons name="refresh" size={24} color="#FF6B6B" />
          </Animated.View>
        </Pressable>
      </View>

      {/* Main Counter Area */}
      <Pressable 
        style={styles.counterArea} 
        onPress={increment}
        android_ripple={{ color: 'rgba(74, 175, 80, 0.1)' }}
      >
        <Animated.View style={[styles.circleOuter, animatedCircleStyle]}>
          <View style={styles.circleInner}>
            <ThemedText style={styles.countText}>{count}</ThemedText>
            <ThemedText style={styles.totalText}>Total Count</ThemedText>
          </View>
        </Animated.View>

        <View style={styles.tapInstruction}>
          <Ionicons name="finger-print-outline" size={24} color="#4CAF50" style={{ opacity: 0.8 }} />
          <ThemedText style={styles.instructionText}>Tap the circle to count</ThemedText>
        </View>
      </Pressable>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 28,
    paddingTop: 80,
    paddingBottom: 20,
  },
  title: {
    fontSize: 34,
    lineHeight: 40,
    fontWeight: 'bold',
    letterSpacing: 0.5,
  },
  resetButton: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: 'rgba(255, 107, 107, 0.1)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  resetButtonPressed: {
    backgroundColor: 'rgba(255, 107, 107, 0.2)',
  },
  counterArea: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    width: '100%',
  },
  circleOuter: {
    width: 320,
    height: 320,
    borderRadius: 160,
    backgroundColor: 'rgba(74, 175, 80, 0.1)',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 40,
  },
  circleInner: {
    width: 280,
    height: 280,
    borderRadius: 140,
    backgroundColor: '#4CAF50',
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#4CAF50',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.4,
    shadowRadius: 20,
    elevation: 15,
  },
  countText: {
    fontSize: 96,
    lineHeight: 110,
    fontWeight: 'bold',
    color: '#FFFFFF',
    letterSpacing: -2,
  },
  totalText: {
    fontSize: 16,
    color: 'rgba(255,255,255,0.8)',
    textTransform: 'uppercase',
    letterSpacing: 2,
    marginTop: 8,
    fontWeight: '600',
  },
  tapInstruction: {
    flexDirection: 'column',
    alignItems: 'center',
    gap: 12,
    position: 'absolute',
    bottom: 80,
  },
  instructionText: {
    fontSize: 16,
    opacity: 0.6,
    fontWeight: '500',
    textTransform: 'uppercase',
    letterSpacing: 1,
  },
});
