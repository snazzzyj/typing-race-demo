'use client';

import { CharacterStatus } from '@/store/raceSlice';

interface CharacterTileProps {
    char: string;
    status: CharacterStatus;
}

export default function CharacterTile({ char, status }: CharacterTileProps) {
    return (
        <span
            className={`
        relative inline-flex items-center justify-center min-w-[0.6em] h-[1.4em]
        text-3xl font-mono leading-none transition-all duration-150 rounded
        ${status === 'untouched' ? 'text-slate-300' : ''}
        ${status === 'correct' ? 'text-slate-900 bg-emerald-50 border-b-2 border-emerald-400' : ''}
        ${status === 'incorrect' ? 'text-red-600 bg-red-50 border-b-2 border-red-400 animate-shake' : ''}
        ${status === 'current' ? 'text-blue-600 bg-blue-50 border-b-2 border-blue-500 animate-pulse-subtle' : ''}
      `}
        >
            {char === ' ' ? '\u00A0' : char}
            {status === 'current' && (
                <span className="absolute bottom-0 left-0 w-full h-0.5 bg-blue-500 animate-blink" />
            )}
        </span>
    );
}
