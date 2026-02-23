'use client';

import { useSelector, useDispatch } from 'react-redux';
import { RootState } from '@/store/store';
import { handleKeypress, handleBackspace, tickTimer, CharacterState } from '@/store/raceSlice';
import { useEffect, useRef } from 'react';
import CharacterTile from './CharacterTile';

export default function RaceScreen() {
    const dispatch = useDispatch();
    const { typedChars, timeRemaining, status, startTime } = useSelector((state: RootState) => state.race);
    const containerRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const handleKeyDown = (e: KeyboardEvent) => {
            if (status !== 'racing') return;

            if (e.key === 'Backspace') {
                dispatch(handleBackspace());
            } else if (e.key.length === 1) {
                dispatch(handleKeypress(e.key));
            }
        };

        window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);
    }, [dispatch, status]);

    useEffect(() => {
        let interval: NodeJS.Timeout;
        if (status === 'racing' && startTime !== null && timeRemaining > 0) {
            interval = setInterval(() => {
                dispatch(tickTimer());
            }, 1000);
        }
        return () => clearInterval(interval);
    }, [dispatch, status, startTime, timeRemaining]);

    // Group characters into words
    const words: CharacterState[][] = [];
    let currentWord: CharacterState[] = [];

    typedChars.forEach((charState) => {
        currentWord.push(charState);
        if (charState.char === ' ') {
            words.push(currentWord);
            currentWord = [];
        }
    });
    if (currentWord.length > 0) {
        words.push(currentWord);
    }

    return (
        <div className="w-full space-y-12" ref={containerRef}>
            <div className="flex justify-between items-center">
                <div className={`text-5xl font-mono font-black transition-all duration-300 ${timeRemaining <= 5 ? 'text-red-500 scale-110 drop-shadow-sm' : 'text-slate-300'}`}>
                    {timeRemaining}s
                </div>
            </div>

            <div className="relative leading-relaxed tracking-tight select-none outline-none">
                <div className="flex flex-wrap gap-x-1 gap-y-3">
                    {words.map((word, wordIndex) => (
                        <div key={wordIndex} className="flex gap-x-1 whitespace-nowrap">
                            {word.map((charState, charIndex) => (
                                <CharacterTile
                                    key={charIndex}
                                    char={charState.char}
                                    status={charState.status}
                                />
                            ))}
                        </div>
                    ))}
                </div>
            </div>

            <div className="text-center text-slate-400 text-sm italic font-medium">
                Start typing to begin the race...
            </div>
        </div>
    );
}
