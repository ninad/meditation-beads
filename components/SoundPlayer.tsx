import React, { useState, useRef, useCallback, useEffect } from 'react';
import {
    View,
    Text,
    TouchableOpacity,
    StyleSheet,
    ScrollView,
    Platform,
} from 'react-native';
import { Audio } from 'expo-av';
import { Colors, Spacing, BorderRadius } from '@/constants/theme';
import { NATURE_SOUNDS, SoundDefinition } from '@/utils/sounds';

interface ActiveSound {
    sound: Audio.Sound;
    isPlaying: boolean;
}

export default function SoundPlayer() {
    const [activeSounds, setActiveSounds] = useState<Record<string, ActiveSound>>({});
    const [isExpanded, setIsExpanded] = useState(false);
    const soundsRef = useRef<Record<string, Audio.Sound>>({});

    // Configure audio mode for background playback
    useEffect(() => {
        Audio.setAudioModeAsync({
            allowsRecordingIOS: false,
            staysActiveInBackground: true,
            playsInSilentModeIOS: true,
            shouldDuckAndroid: true,
        }).catch((e) => console.warn('Failed to set audio mode', e));

        return () => {
            // Cleanup all sounds on unmount
            Object.values(soundsRef.current).forEach((sound) => {
                sound.unloadAsync();
            });
        };
    }, []);

    const toggleSound = useCallback(async (soundDef: SoundDefinition) => {
        const existing = soundsRef.current[soundDef.id];

        if (existing) {
            // Sound is loaded — toggle play/pause
            const status = await existing.getStatusAsync();
            if (status.isLoaded && status.isPlaying) {
                await existing.pauseAsync();
                setActiveSounds((prev) => ({
                    ...prev,
                    [soundDef.id]: { ...prev[soundDef.id], isPlaying: false },
                }));
            } else if (status.isLoaded) {
                await existing.playAsync();
                setActiveSounds((prev) => ({
                    ...prev,
                    [soundDef.id]: { ...prev[soundDef.id], isPlaying: true },
                }));
            } else {
                // Unloaded — remove and re-create
                delete soundsRef.current[soundDef.id];
                setActiveSounds((prev) => {
                    const next = { ...prev };
                    delete next[soundDef.id];
                    return next;
                });
            }
        } else {
            // Load and play
            try {
                console.log(`Loading sound: ${soundDef.id} from ${soundDef.uri}`);
                const { sound } = await Audio.Sound.createAsync(
                    { uri: soundDef.uri },
                    {
                        shouldPlay: true,
                        isLooping: true,
                        volume: 0.5,
                    }
                );
                soundsRef.current[soundDef.id] = sound;
                setActiveSounds((prev) => ({
                    ...prev,
                    [soundDef.id]: { sound, isPlaying: true },
                }));
            } catch (e) {
                console.warn('Failed to load sound:', soundDef.id, e);
                if (Platform.OS === 'web') {
                    alert(`Could not load sound "${soundDef.label}". Web browser policies might block autoplay audio or the remote URL is unreachable.`);
                }
            }
        }
    }, []);

    const stopAllSounds = useCallback(async () => {
        for (const [id, sound] of Object.entries(soundsRef.current)) {
            await sound.stopAsync();
            await sound.unloadAsync();
        }
        soundsRef.current = {};
        setActiveSounds({});
    }, []);

    const anyPlaying = Object.values(activeSounds).some((s) => s.isPlaying);

    return (
        <View style={styles.container}>
            {/* Toggle bar */}
            <TouchableOpacity
                style={styles.toggleBar}
                onPress={() => setIsExpanded(!isExpanded)}
                activeOpacity={0.7}
            >
                <Text style={styles.toggleIcon}>♫</Text>
                <Text style={styles.toggleLabel}>
                    {anyPlaying ? 'Sounds Playing' : 'Ambient Sounds'}
                </Text>
                {anyPlaying && <View style={styles.playingDot} />}
                <Text style={styles.chevron}>{isExpanded ? '▾' : '▴'}</Text>
            </TouchableOpacity>

            {/* Sound options */}
            {isExpanded && (
                <View style={styles.soundGrid}>
                    <ScrollView
                        horizontal
                        showsHorizontalScrollIndicator={false}
                        contentContainerStyle={styles.soundRow}
                    >
                        {NATURE_SOUNDS.map((soundDef) => {
                            const isActive = activeSounds[soundDef.id]?.isPlaying;
                            return (
                                <TouchableOpacity
                                    key={soundDef.id}
                                    style={[styles.soundButton, isActive && styles.soundButtonActive]}
                                    onPress={() => toggleSound(soundDef)}
                                    activeOpacity={0.7}
                                >
                                    <Text style={styles.soundEmoji}>{soundDef.emoji}</Text>
                                    <Text
                                        style={[
                                            styles.soundLabel,
                                            isActive && styles.soundLabelActive,
                                        ]}
                                    >
                                        {soundDef.label}
                                    </Text>
                                </TouchableOpacity>
                            );
                        })}
                    </ScrollView>

                    {anyPlaying && (
                        <TouchableOpacity
                            style={styles.stopAllButton}
                            onPress={stopAllSounds}
                            activeOpacity={0.7}
                        >
                            <Text style={styles.stopAllText}>Stop All</Text>
                        </TouchableOpacity>
                    )}
                </View>
            )}
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        paddingHorizontal: Spacing.lg,
        paddingBottom: Spacing.sm,
    },
    toggleBar: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        paddingVertical: Spacing.md,
        gap: Spacing.sm,
    },
    toggleIcon: {
        color: Colors.textSecondary,
        fontSize: 16,
    },
    toggleLabel: {
        color: Colors.textSecondary,
        fontSize: 13,
        fontWeight: '400',
        letterSpacing: 1,
    },
    playingDot: {
        width: 6,
        height: 6,
        borderRadius: 3,
        backgroundColor: Colors.success,
    },
    chevron: {
        color: Colors.textMuted,
        fontSize: 12,
    },
    soundGrid: {
        paddingBottom: Spacing.md,
    },
    soundRow: {
        gap: Spacing.md,
        paddingHorizontal: Spacing.sm,
    },
    soundButton: {
        alignItems: 'center',
        justifyContent: 'center',
        width: 64,
        height: 72,
        borderRadius: BorderRadius.md,
        backgroundColor: Colors.bgCard,
        borderWidth: 1,
        borderColor: Colors.divider,
    },
    soundButtonActive: {
        backgroundColor: Colors.accentDim,
        borderColor: Colors.accent,
    },
    soundEmoji: {
        fontSize: 24,
        marginBottom: 4,
    },
    soundLabel: {
        color: Colors.textMuted,
        fontSize: 10,
        fontWeight: '500',
        letterSpacing: 0.5,
    },
    soundLabelActive: {
        color: Colors.accent,
    },
    stopAllButton: {
        alignSelf: 'center',
        marginTop: Spacing.md,
        paddingHorizontal: Spacing.lg,
        paddingVertical: Spacing.sm,
        borderRadius: BorderRadius.full,
        backgroundColor: Colors.bgCard,
        borderWidth: 1,
        borderColor: Colors.divider,
    },
    stopAllText: {
        color: Colors.textMuted,
        fontSize: 12,
        fontWeight: '500',
        letterSpacing: 0.5,
    },
});
