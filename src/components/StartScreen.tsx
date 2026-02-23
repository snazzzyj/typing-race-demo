'use client';

import { useDispatch } from 'react-redux';
import { startRace } from '@/store/raceSlice';
import { sentences } from '@/data/sentences';

export default function StartScreen() {
    const dispatch = useDispatch();

    const handleStart = () => {
        const randomIndex = Math.floor(Math.random() * sentences.length);
        dispatch(startRace(sentences[randomIndex]));
    };

    return (
        <div className="text-center space-y-8 animate-in fade-in zoom-in duration-500">
            <div className="space-y-4">
                <h1 className="text-5xl font-extrabold tracking-tight text-slate-900 sm:text-6xl">
                    Typing <span className="text-blue-600">Race</span>
                </h1>
                <p className="text-xl text-slate-500 max-w-lg mx-auto">
                    Test your speed and accuracy in a 30-second intensive typing sprint.
                    No distractions, just growth.
                </p>
            </div>

            <button
                onClick={handleStart}
                className="px-8 py-4 bg-blue-600 hover:bg-blue-700 text-white text-xl font-bold rounded-full transition-all hover:scale-105 active:scale-95 shadow-lg shadow-blue-200"
            >
                Start Race
            </button>

            <div className="grid grid-cols-3 gap-8 pt-8">
                <div className="text-center">
                    <p className="text-3xl font-bold text-slate-900">30s</p>
                    <p className="text-sm text-slate-500 uppercase tracking-widest">Duration</p>
                </div>
                <div className="text-center">
                    <p className="text-3xl font-bold text-slate-900">100%</p>
                    <p className="text-sm text-slate-500 uppercase tracking-widest">Accuracy Focus</p>
                </div>
                <div className="text-center">
                    <p className="text-3xl font-bold text-slate-900">30+</p>
                    <p className="text-sm text-slate-500 uppercase tracking-widest">Curated Texts</p>
                </div>
            </div>
        </div>
    );
}
