import React, { useCallback, useState } from 'react';
import {
    View,
    Text,
    TouchableOpacity,
    StyleSheet,
    SafeAreaView,
    StatusBar,
} from 'react-native';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { LinearGradient } from 'expo-linear-gradient';
import BeadStrand from '@/components/BeadStrand';
import BeadCounter from '@/components/BeadCounter';
// import SoundPlayer from '@/components/SoundPlayer'; // Removed per user request
import SettingsSheet from '@/components/SettingsSheet';
import { useBeadState } from '@/hooks/useBeadState';
import { useHaptics } from '@/hooks/useHaptics';
import { Colors, Spacing } from '@/constants/theme';

export default function MeditationScreen() {
    const [settingsVisible, setSettingsVisible] = useState(false);
    const [hapticsEnabled, setHapticsEnabled] = useState(true);

    const {
        currentBead,
        malaSize,
        totalCycles,
        isComplete,
        advanceBead,
        resetCounter,
        changeMalaSize,
    } = useBeadState();

    const { triggerBeadHaptic, triggerCompletionHaptic } = useHaptics(hapticsEnabled);

    const handleAdvance = useCallback(() => {
        const completed = advanceBead();
        if (completed) {
            triggerCompletionHaptic();
        } else {
            // Bead haptic is now handled inside BeadStrand's handleTap
        }
    }, [advanceBead, triggerCompletionHaptic]);

    return (
        <GestureHandlerRootView style={styles.root}>
            <StatusBar barStyle="light-content" />
            <LinearGradient
                colors={[Colors.bgPrimary, Colors.bgSecondary, Colors.bgPrimary]}
                locations={[0, 0.5, 1]}
                style={styles.gradient}
            >
                <SafeAreaView style={styles.safeArea}>
                    {/* Header */}
                    <View style={styles.header}>
                        <View style={styles.headerSpacer} />
                        <Text style={styles.appTitle}>✦</Text>
                        <TouchableOpacity
                            style={styles.settingsButton}
                            onPress={() => setSettingsVisible(true)}
                            activeOpacity={0.6}
                        >
                            <Text style={styles.settingsIcon}>⚙</Text>
                        </TouchableOpacity>
                    </View>

                    {/* Counter */}
                    <BeadCounter
                        current={currentBead}
                        total={malaSize}
                        isComplete={isComplete}
                    />

                    {/* Bead string — main interaction area */}
                    <BeadStrand
                        currentBead={currentBead}
                        malaSize={malaSize}
                        onAdvance={handleAdvance}
                    />

                    {/* Sound player removed */}
                </SafeAreaView>
            </LinearGradient>

            {/* Settings modal */}
            <SettingsSheet
                visible={settingsVisible}
                onClose={() => setSettingsVisible(false)}
                malaSize={malaSize}
                onChangeMalaSize={changeMalaSize}
                hapticsEnabled={hapticsEnabled}
                onToggleHaptics={setHapticsEnabled}
                onReset={resetCounter}
                totalCycles={totalCycles}
            />
        </GestureHandlerRootView>
    );
}

const styles = StyleSheet.create({
    root: {
        flex: 1,
    },
    gradient: {
        flex: 1,
    },
    safeArea: {
        flex: 1,
    },
    header: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingHorizontal: Spacing.lg,
        paddingTop: Spacing.sm,
    },
    headerSpacer: {
        width: 40,
    },
    appTitle: {
        fontSize: 20,
        color: Colors.textMuted,
        opacity: 0.5,
    },
    settingsButton: {
        width: 40,
        height: 40,
        alignItems: 'center',
        justifyContent: 'center',
    },
    settingsIcon: {
        fontSize: 20,
        color: Colors.textMuted,
    },
});
