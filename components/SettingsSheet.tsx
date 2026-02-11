import React from 'react';
import {
    View,
    Text,
    TouchableOpacity,
    StyleSheet,
    Modal,
    Pressable,
    Switch,
} from 'react-native';
import { Colors, Spacing, BorderRadius, BeadConfig } from '@/constants/theme';

type MalaSize = (typeof BeadConfig.sizes)[number];

interface SettingsSheetProps {
    visible: boolean;
    onClose: () => void;
    malaSize: MalaSize;
    onChangeMalaSize: (size: MalaSize) => void;
    hapticsEnabled: boolean;
    onToggleHaptics: (enabled: boolean) => void;
    onReset: () => void;
    totalCycles: number;
}

export default function SettingsSheet({
    visible,
    onClose,
    malaSize,
    onChangeMalaSize,
    hapticsEnabled,
    onToggleHaptics,
    onReset,
    totalCycles,
}: SettingsSheetProps) {
    return (
        <Modal
            visible={visible}
            transparent
            animationType="slide"
            onRequestClose={onClose}
        >
            <Pressable style={styles.overlay} onPress={onClose}>
                <Pressable style={styles.sheet} onPress={(e) => e.stopPropagation()}>
                    {/* Handle */}
                    <View style={styles.handle} />

                    <Text style={styles.title}>Settings</Text>

                    {/* Mala Size */}
                    <View style={styles.section}>
                        <Text style={styles.sectionLabel}>MALA SIZE</Text>
                        <View style={styles.sizeRow}>
                            {BeadConfig.sizes.map((size) => (
                                <TouchableOpacity
                                    key={size}
                                    style={[
                                        styles.sizeButton,
                                        malaSize === size && styles.sizeButtonActive,
                                    ]}
                                    onPress={() => onChangeMalaSize(size)}
                                    activeOpacity={0.7}
                                >
                                    <Text
                                        style={[
                                            styles.sizeText,
                                            malaSize === size && styles.sizeTextActive,
                                        ]}
                                    >
                                        {size}
                                    </Text>
                                </TouchableOpacity>
                            ))}
                        </View>
                    </View>

                    {/* Haptics */}
                    <View style={styles.section}>
                        <View style={styles.settingRow}>
                            <View>
                                <Text style={styles.settingLabel}>Haptic Feedback</Text>
                                <Text style={styles.settingCaption}>
                                    Feel each bead as you swipe
                                </Text>
                            </View>
                            <Switch
                                value={hapticsEnabled}
                                onValueChange={onToggleHaptics}
                                trackColor={{
                                    false: Colors.bgCard,
                                    true: Colors.accentDim,
                                }}
                                thumbColor={hapticsEnabled ? Colors.accent : Colors.textMuted}
                            />
                        </View>
                    </View>

                    {/* Stats */}
                    <View style={styles.section}>
                        <Text style={styles.sectionLabel}>STATS</Text>
                        <View style={styles.statRow}>
                            <Text style={styles.statValue}>{totalCycles}</Text>
                            <Text style={styles.statLabel}>Cycles Completed</Text>
                        </View>
                    </View>

                    {/* Reset */}
                    <TouchableOpacity
                        style={styles.resetButton}
                        onPress={() => {
                            onReset();
                            onClose();
                        }}
                        activeOpacity={0.7}
                    >
                        <Text style={styles.resetText}>Reset Counter</Text>
                    </TouchableOpacity>

                    {/* Close */}
                    <TouchableOpacity
                        style={styles.closeButton}
                        onPress={onClose}
                        activeOpacity={0.7}
                    >
                        <Text style={styles.closeText}>Done</Text>
                    </TouchableOpacity>
                </Pressable>
            </Pressable>
        </Modal>
    );
}

const styles = StyleSheet.create({
    overlay: {
        flex: 1,
        backgroundColor: Colors.bgOverlay,
        justifyContent: 'flex-end',
    },
    sheet: {
        backgroundColor: Colors.bgSecondary,
        borderTopLeftRadius: BorderRadius.lg,
        borderTopRightRadius: BorderRadius.lg,
        paddingHorizontal: Spacing.lg,
        paddingBottom: Spacing.xxl,
        paddingTop: Spacing.md,
    },
    handle: {
        width: 36,
        height: 4,
        borderRadius: 2,
        backgroundColor: Colors.textMuted,
        alignSelf: 'center',
        marginBottom: Spacing.lg,
        opacity: 0.4,
    },
    title: {
        fontSize: 20,
        fontWeight: '300',
        color: Colors.textPrimary,
        textAlign: 'center',
        marginBottom: Spacing.xl,
        letterSpacing: 2,
    },
    section: {
        marginBottom: Spacing.xl,
    },
    sectionLabel: {
        fontSize: 11,
        fontWeight: '600',
        color: Colors.textMuted,
        letterSpacing: 2,
        marginBottom: Spacing.md,
    },
    sizeRow: {
        flexDirection: 'row',
        gap: Spacing.md,
    },
    sizeButton: {
        flex: 1,
        paddingVertical: Spacing.md,
        borderRadius: BorderRadius.md,
        backgroundColor: Colors.bgCard,
        alignItems: 'center',
        borderWidth: 1,
        borderColor: Colors.divider,
    },
    sizeButtonActive: {
        backgroundColor: Colors.accentDim,
        borderColor: Colors.accent,
    },
    sizeText: {
        fontSize: 18,
        fontWeight: '300',
        color: Colors.textSecondary,
    },
    sizeTextActive: {
        color: Colors.accent,
        fontWeight: '500',
    },
    settingRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    settingLabel: {
        fontSize: 15,
        fontWeight: '400',
        color: Colors.textPrimary,
    },
    settingCaption: {
        fontSize: 12,
        fontWeight: '300',
        color: Colors.textMuted,
        marginTop: 2,
    },
    statRow: {
        flexDirection: 'row',
        alignItems: 'baseline',
        gap: Spacing.md,
    },
    statValue: {
        fontSize: 28,
        fontWeight: '200',
        color: Colors.textPrimary,
    },
    statLabel: {
        fontSize: 14,
        fontWeight: '300',
        color: Colors.textSecondary,
    },
    resetButton: {
        alignSelf: 'center',
        paddingHorizontal: Spacing.xl,
        paddingVertical: Spacing.md,
        borderRadius: BorderRadius.full,
        backgroundColor: Colors.bgCard,
        borderWidth: 1,
        borderColor: Colors.divider,
        marginBottom: Spacing.lg,
    },
    resetText: {
        color: Colors.textSecondary,
        fontSize: 14,
        fontWeight: '400',
        letterSpacing: 0.5,
    },
    closeButton: {
        alignSelf: 'center',
        paddingHorizontal: Spacing.xl,
        paddingVertical: Spacing.md,
    },
    closeText: {
        color: Colors.accent,
        fontSize: 16,
        fontWeight: '500',
        letterSpacing: 0.5,
    },
});
