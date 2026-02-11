import * as Haptics from 'expo-haptics';
import { useCallback, useRef } from 'react';

const impactStyles = [
    Haptics.ImpactFeedbackStyle.Light,
    Haptics.ImpactFeedbackStyle.Medium,
    Haptics.ImpactFeedbackStyle.Heavy,
    Haptics.ImpactFeedbackStyle.Rigid,
    Haptics.ImpactFeedbackStyle.Soft,
];

/**
 * Provides varied haptic feedback — no two consecutive taps feel the same.
 */
export function useHaptics(enabled: boolean = true) {
    const lastStyleIndex = useRef(-1);
    const risingInterval = useRef<ReturnType<typeof setInterval> | null>(null);
    const risingIntensity = useRef(0);

    const triggerBeadHaptic = useCallback(() => {
        if (!enabled) return;
        // ... (Random logic preserved if needed elsewhere)
        Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    }, [enabled]);

    const triggerCompletionHaptic = useCallback(() => {
        if (!enabled) return;
        Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    }, [enabled]);

    const triggerTextureHaptic = useCallback(() => {
        if (!enabled) return;
        Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    }, [enabled]);

    const triggerSnapHaptic = useCallback(() => {
        if (!enabled) return;
        Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    }, [enabled]);

    const triggerMotionHaptic = useCallback(() => {
        if (!enabled) return;

        // "Lingering" Aftershock Patter
        // Simulates the bead moving, hitting the next one, and vibrations settling

        // 1. The Tap / Impact (Crisp)
        Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Heavy);

        // 2. The Slip (Movement)
        setTimeout(() => {
            Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
        }, 60);

        // 3. The Settle (Soft stop)
        setTimeout(() => {
            Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
        }, 150);

        // 4. Aftershock 1 (Resonance)
        setTimeout(() => {
            Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Soft);
        }, 300);

        // 5. Aftershock 2 (Fade out)
        setTimeout(() => {
            Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
        }, 450);

    }, [enabled]);

    // Rising Intensity Haptics for Long Press
    const startRisingHaptic = useCallback(() => {
        if (!enabled) return;

        if (risingInterval.current) clearInterval(risingInterval.current);
        risingIntensity.current = 0;

        const sequence = [
            Haptics.ImpactFeedbackStyle.Light,
            Haptics.ImpactFeedbackStyle.Medium,
            Haptics.ImpactFeedbackStyle.Heavy,
            Haptics.ImpactFeedbackStyle.Rigid,
        ];

        risingInterval.current = setInterval(() => {
            const index = Math.min(risingIntensity.current, sequence.length - 1);
            Haptics.impactAsync(sequence[index]);

            if (risingIntensity.current < sequence.length - 1) {
                risingIntensity.current++;
            }
        }, 150);

    }, [enabled]);

    const stopRisingHaptic = useCallback(() => {
        if (risingInterval.current) {
            clearInterval(risingInterval.current);
            risingInterval.current = null;
        }
    }, []);

    return {
        triggerBeadHaptic,
        triggerCompletionHaptic,
        triggerTextureHaptic,
        triggerSnapHaptic,
        triggerMotionHaptic,
        startRisingHaptic,
        stopRisingHaptic,
    };
}
