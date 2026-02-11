import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import Animated, {
    useAnimatedStyle,
    withSpring,
    useSharedValue,
    withSequence,
    withTiming,
} from 'react-native-reanimated';
import { Colors, Typography } from '@/constants/theme';
import { useEffect } from 'react';

interface BeadCounterProps {
    current: number;
    total: number;
    isComplete: boolean;
}

export default function BeadCounter({ current, total, isComplete }: BeadCounterProps) {
    const counterScale = useSharedValue(1);

    useEffect(() => {
        // Subtle pulse on each bead advance
        counterScale.value = withSequence(
            withTiming(1.1, { duration: 80 }),
            withSpring(1, { damping: 12, stiffness: 200 })
        );
    }, [current]);

    const animatedStyle = useAnimatedStyle(() => ({
        transform: [{ scale: counterScale.value }],
    }));

    return (
        <View style={styles.container}>
            {isComplete ? (
                <View style={styles.completeContainer}>
                    <Text style={styles.completeEmoji}>🙏</Text>
                    <Text style={styles.completeText}>CYCLE COMPLETE</Text>
                </View>
            ) : (
                <>
                    <Animated.View style={[styles.counterRow, animatedStyle]}>
                        <Text style={styles.currentCount}>{current}</Text>
                        <Text style={styles.separator}>/</Text>
                        <Text style={styles.totalCount}>{total}</Text>
                    </Animated.View>
                    <Text style={styles.label}>BEADS</Text>
                </>
            )}
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        alignItems: 'center',
        paddingVertical: 8,
    },
    counterRow: {
        flexDirection: 'row',
        alignItems: 'baseline',
    },
    currentCount: {
        ...Typography.counter,
        color: Colors.textPrimary,
    },
    separator: {
        fontSize: 28,
        fontWeight: '200',
        color: Colors.textMuted,
        marginHorizontal: 6,
    },
    totalCount: {
        ...Typography.counterTotal,
        color: Colors.textSecondary,
    },
    label: {
        ...Typography.label,
        color: Colors.textMuted,
        marginTop: 4,
    },
    completeContainer: {
        alignItems: 'center',
    },
    completeEmoji: {
        fontSize: 36,
        marginBottom: 8,
    },
    completeText: {
        ...Typography.label,
        color: Colors.success,
        fontSize: 14,
    },
});
