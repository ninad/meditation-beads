import { useState, useCallback, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { BeadConfig } from '@/constants/theme';

const STORAGE_KEY = '@meditation_beads_state';

type MalaSize = (typeof BeadConfig.sizes)[number];

interface BeadState {
    currentBead: number;
    malaSize: MalaSize;
    totalCycles: number;
}

export function useBeadState() {
    const [currentBead, setCurrentBead] = useState(0);
    const [malaSize, setMalaSize] = useState<MalaSize>(BeadConfig.defaultSize as MalaSize);
    const [totalCycles, setTotalCycles] = useState(0);
    const [isComplete, setIsComplete] = useState(false);

    // Load persisted state
    useEffect(() => {
        AsyncStorage.getItem(STORAGE_KEY).then((data) => {
            if (data) {
                const parsed: BeadState = JSON.parse(data);
                setCurrentBead(parsed.currentBead);
                setMalaSize(parsed.malaSize);
                setTotalCycles(parsed.totalCycles);
            }
        });
    }, []);

    // Save state on change
    useEffect(() => {
        const state: BeadState = { currentBead, malaSize, totalCycles };
        AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    }, [currentBead, malaSize, totalCycles]);

    const advanceBead = useCallback((): boolean => {
        const nextBead = currentBead + 1;
        if (nextBead >= malaSize) {
            // Cycle complete
            setCurrentBead(0);
            setTotalCycles((c) => c + 1);
            setIsComplete(true);
            setTimeout(() => setIsComplete(false), 3000);
            return true; // indicates completion
        } else {
            setCurrentBead(nextBead);
            setIsComplete(false);
            return false;
        }
    }, [currentBead, malaSize]);

    const resetCounter = useCallback(() => {
        setCurrentBead(0);
        setIsComplete(false);
    }, []);

    const changeMalaSize = useCallback((size: MalaSize) => {
        setMalaSize(size);
        setCurrentBead(0);
        setIsComplete(false);
    }, []);

    return {
        currentBead,
        malaSize,
        totalCycles,
        isComplete,
        advanceBead,
        resetCounter,
        changeMalaSize,
    };
}
