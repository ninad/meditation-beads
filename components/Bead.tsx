import React from 'react';
import { View, StyleSheet, Platform } from 'react-native';
import { Colors } from '@/constants/theme';

interface BeadProps {
    index: number;
    isGuru: boolean;
    size: number;
    isActive: boolean;
    isPassed: boolean;
    color?: string; // New prop
}

export default function Bead({ index, isGuru, size, isActive, isPassed, color }: BeadProps) {
    const diameter = isGuru ? size * 1.25 : size;

    // Default colors if not provided
    const baseColor = color || (isPassed ? Colors.woodDark : Colors.woodMedium);
    const innerColor = color ? color : (isPassed ? Colors.woodMedium : Colors.woodLight);

    return (
        <View style={[styles.beadWrapper, { width: diameter, height: diameter }]}>
            {/* Outer shadow */}
            <View
                style={[
                    styles.beadOuter,
                    {
                        width: diameter,
                        height: diameter,
                        borderRadius: diameter / 2,
                        backgroundColor: baseColor,
                    },
                    isGuru && styles.guruOuter,
                    isActive && styles.activeOuter,
                ]}
            >
                {/* Inner highlight — gives 3D spherical look */}
                <View
                    style={[
                        styles.beadInner,
                        {
                            width: diameter * 0.85,
                            height: diameter * 0.85,
                            borderRadius: (diameter * 0.85) / 2,
                            backgroundColor: innerColor,
                            // If custom color, we might want to lighten it for inner?
                            // For simplicity, we use same color but opacity/overlay handles depth
                            opacity: 0.9,
                        },
                        isGuru && styles.guruInner,
                        isActive && styles.activeInner,
                    ]}
                >
                    {/* Specular highlight */}
                    <View
                        style={[
                            styles.highlight,
                            {
                                width: diameter * 0.3,
                                height: diameter * 0.2,
                                borderRadius: diameter * 0.15,
                                top: diameter * 0.12,
                            },
                        ]}
                    />
                    {/* Center hole */}
                    <View
                        style={[
                            styles.hole,
                            {
                                width: diameter * 0.15,
                                height: diameter * 0.15,
                                borderRadius: diameter * 0.075,
                            },
                        ]}
                    />
                </View>
            </View>
            {/* Active glow */}
            {isActive && (
                <View
                    style={[
                        styles.glow,
                        {
                            width: diameter + 12,
                            height: diameter + 12,
                            borderRadius: (diameter + 12) / 2,
                        },
                    ]}
                />
            )}
        </View>
    );
}

const shadowOuter = Platform.select({
    web: { boxShadow: '0px 3px 4px rgba(0, 0, 0, 0.4)' },
    default: {
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 3 },
        shadowOpacity: 0.4,
        shadowRadius: 4,
        elevation: 6,
    },
});

const shadowInner = Platform.select({
    web: { boxShadow: '0px 1px 2px rgba(0, 0, 0, 0.2)' },
    default: {
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.2,
        shadowRadius: 2,
        elevation: 2,
    },
});

const styles = StyleSheet.create({
    beadWrapper: {
        alignItems: 'center',
        justifyContent: 'center',
    },
    beadOuter: {
        alignItems: 'center',
        justifyContent: 'center',
        ...shadowOuter,
    } as any,
    guruOuter: {
        backgroundColor: Colors.guruBeadDark,
    },
    activeOuter: {
        // Overlay/border for active
    },
    beadInner: {
        alignItems: 'center',
        justifyContent: 'center',
        ...shadowInner,
    } as any,
    guruInner: {
        backgroundColor: Colors.guruBead,
    },
    activeInner: {
        // Overlay for active
    },
    highlight: {
        position: 'absolute',
        backgroundColor: 'rgba(255, 255, 255, 0.25)',
    },
    hole: {
        backgroundColor: Colors.woodShadow,
        borderWidth: 0.5,
        borderColor: 'rgba(0,0,0,0.3)',
    },
    glow: {
        position: 'absolute',
        backgroundColor: 'rgba(196, 149, 106, 0.15)',
        zIndex: -1,
    },
});
