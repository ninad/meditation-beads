import React, { useMemo, useRef, useCallback } from 'react';
import { View, StyleSheet, Dimensions, Text, Platform, Pressable } from 'react-native';
import Animated, {
    useSharedValue,
    useAnimatedStyle,
    useAnimatedReaction,
    withSpring,
    runOnJS,
    withTiming,
    Easing,
} from 'react-native-reanimated';
import * as Haptics from 'expo-haptics';
import Bead from './Bead';
import { Colors, BeadConfig } from '@/constants/theme';
import { useHaptics } from '@/hooks/useHaptics';

const { width: SCREEN_WIDTH, height: SCREEN_HEIGHT } = Dimensions.get('window');

interface BeadCircleProps {
    currentBead: number;
    malaSize: number;
    onAdvance: () => void;
}

export default function BeadStrand({ currentBead, malaSize, onAdvance }: BeadCircleProps) {
    const translateY = useSharedValue(0);
    const scale = useSharedValue(1);
    const beadDiameter = BeadConfig.beadDiameter;
    const itemHeight = beadDiameter + BeadConfig.beadGap;

    // Haptics
    const { triggerMotionHaptic, startRisingHaptic, stopRisingHaptic } = useHaptics(true);

    // Press handling for rising haptics
    const pressTimeout = useRef<ReturnType<typeof setTimeout> | null>(null);

    const handlePressIn = useCallback(() => {
        // Start rising haptic after a short delay (300ms) to differentiate from quick tap
        // If user holds longer than 300ms, intensity builds up
        pressTimeout.current = setTimeout(() => {
            startRisingHaptic();
        }, 300);
    }, [startRisingHaptic]);

    const handlePressOut = useCallback(() => {
        if (pressTimeout.current) {
            clearTimeout(pressTimeout.current);
            pressTimeout.current = null;
        }
        stopRisingHaptic();
    }, [stopRisingHaptic]);

    // Calculate visible bead positions — show fewer beads to keep focus
    const visibleCount = 5;
    const halfVisible = Math.floor(visibleCount / 2);

    const beadPositions = useMemo(() => {
        const positions: {
            index: number;
            isGuru: boolean;
            y: number;
            x: number;
        }[] = [];

        for (let i = 0; i < visibleCount; i++) {
            const offset = i - halfVisible;
            const beadIndex = ((currentBead + offset) % malaSize + malaSize) % malaSize;
            const isGuru = beadIndex === 0;

            // Positioning — linear vertical line
            positions.push({
                index: beadIndex,
                isGuru,
                y: offset * itemHeight,
                x: 0,
            });
        }

        return positions;
    }, [currentBead, malaSize, visibleCount, halfVisible, itemHeight]);

    // Tap Interaction
    const handleTap = useCallback(() => {
        // Trigger complex "motion" haptics
        triggerMotionHaptic();

        // Uneven animation duration (150-250ms) to feel organic
        const duration = 150 + Math.random() * 100;

        // Animate movement: Center bead slides UP (-itemHeight)
        // This brings the bottom bead (i=3) from +itemHeight to 0 (Center)
        translateY.value = withTiming(-itemHeight, {
            duration,
            easing: Easing.out(Easing.quad)
        }, (finished) => {
            if (finished) {
                runOnJS(onAdvance)();
                translateY.value = 0; // Reset instantly after state update
            }
        });

        // Subtle scale "breath" effect
        scale.value = withTiming(0.95, { duration: duration / 2 }, () => {
            scale.value = withTiming(1, { duration: duration / 2 });
        });

    }, [onAdvance, triggerMotionHaptic, itemHeight]);

    // Color generation
    const getBeadColor = (index: number) => {
        // Distinct colors: unique hue for every bead
        // Using HSL to keep saturation/lightness consistent for visual harmony
        return `hsl(${(index * 37) % 360}, 55%, 45%)`;
    };

    const animatedContainerStyle = useAnimatedStyle(() => {
        return {
            transform: [
                { translateY: translateY.value },
                { scale: scale.value },
            ],
        };
    });

    return (
        <Pressable
            style={styles.container}
            onPress={handleTap}
            onPressIn={handlePressIn}
            onPressOut={handlePressOut}
            delayLongPress={500} // Optional, handled by custom timeout
        >
            {/* String/thread behind beads */}
            <View style={styles.stringLine} />

            <Animated.View style={[styles.beadContainer, animatedContainerStyle]}>
                {beadPositions.map((pos, i) => {
                    const isCurrent = pos.index === currentBead;

                    // Focus logic: massive fade/scale for non-center beads
                    const distFromCenter = Math.abs(i - halfVisible);

                    // Strong blur for non-active
                    const opacity = distFromCenter === 0 ? 1 : 0.3; // Hard blur
                    const scale = distFromCenter === 0 ? 1 : 0.7;   // Hard scale down

                    return (
                        <Animated.View
                            key={`bead-${pos.index}-${i}`}
                            style={[
                                styles.beadPosition,
                                {
                                    transform: [
                                        { translateY: pos.y },
                                        { translateX: pos.x },
                                        { scale },
                                    ],
                                    opacity,
                                    zIndex: isCurrent ? 10 : 1, // Keep current on top
                                },
                            ]}
                        >
                            <Bead
                                index={pos.index}
                                isGuru={pos.isGuru}
                                size={beadDiameter}
                                isActive={isCurrent}
                                isPassed={false}
                                color={getBeadColor(pos.index)} // Dynamic color!
                            />
                        </Animated.View>
                    );
                })}
            </Animated.View>

            {/* Hint */}
            <View style={styles.hint}>
                <Text style={styles.hintText}>
                    tap to breathe • hold to focus
                </Text>
            </View>
        </Pressable>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
        width: '100%',
    },
    stringLine: {
        position: 'absolute',
        width: BeadConfig.stringWidth,
        height: SCREEN_HEIGHT * 0.55,
        backgroundColor: Colors.woodShadow,
        opacity: 0.4,
        borderRadius: 1,
    },
    beadContainer: {
        alignItems: 'center',
        justifyContent: 'center',
        height: SCREEN_HEIGHT * 0.55,
    },
    beadPosition: {
        position: 'absolute',
    },
    hint: {
        position: 'absolute',
        bottom: -20,
        opacity: 0.5,
        zIndex: 100,
    },
    hintText: {
        color: Colors.textMuted,
        fontSize: 12,
        letterSpacing: 2,
        textTransform: 'uppercase',
        fontWeight: '300',
    },
});
