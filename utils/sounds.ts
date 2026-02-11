import { Platform } from 'react-native';

export interface SoundDefinition {
    id: string;
    label: string;
    emoji: string;
    uri: string;
}

// Reliable audio loops from Wikimedia Commons (Public Domain / CC)
export const NATURE_SOUNDS: SoundDefinition[] = [
    {
        id: 'bowl',
        label: 'Bowl',
        emoji: '🧘',
        uri: 'https://upload.wikimedia.org/wikipedia/commons/1/17/Small_tibetan_singing_bowl.ogg',
    },
    {
        id: 'rain',
        label: 'Rain',
        emoji: '🌧️',
        uri: 'https://upload.wikimedia.org/wikipedia/commons/8/8a/Sound_of_rain.ogg',
    },
    {
        id: 'fire',
        label: 'Fire',
        emoji: '🔥',
        uri: 'https://actions.google.com/sounds/v1/ambiences/fire.ogg', // Keep working Google Action
    },
    {
        id: 'wind',
        label: 'Wind',
        emoji: '💨',
        uri: 'https://actions.google.com/sounds/v1/weather/strong_wind_blowing.ogg', // Keep working Google Action
    },
    {
        id: 'birds',
        label: 'Birds',
        emoji: '🐦',
        uri: 'https://upload.wikimedia.org/wikipedia/commons/0/0a/20090610_0_ambience.ogg',
    },
    {
        id: 'stream',
        label: 'Stream',
        emoji: '🌊',
        uri: 'https://upload.wikimedia.org/wikipedia/commons/2/22/Green_Mountain_Stream_Brown_Noise.ogg',
    },
];
