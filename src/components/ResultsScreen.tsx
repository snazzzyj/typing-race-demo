'use client';

import { useSelector, useDispatch } from 'react-redux';
import { RootState } from '@/store/store';
import { resetRace } from '@/store/raceSlice';
import StruggledKeys from './StruggledKeys';

export default function ResultsScreen() {
    const dispatch = useDispatch();
    const { correctKeystrokes, totalKeystrokes, elapsedTime, errorMap } = useSelector((state: RootState) => state.race);

    const wpm = Math.round((correctKeystrokes / 5) / (elapsedTime / 60)) || 0;
    const accuracy = Math.round((correctKeystrokes / totalKeystrokes) * 100) || 0;

    return (
        <div className="w-full max-w-2xl mx-auto text-center space-y-12 animate-in fade-in slide-in-from-bottom-8 duration-700">
            <div className="space-y-2">
                <h2 className="text-5xl font-black text-slate-900 tracking-tight">Race Results</h2>
                <p className="text-slate-500 font-medium">Excellent work on completing the sprint!</p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="group p-8 bg-blue-50 border border-blue-100 rounded-3xl transition-all hover:shadow-lg hover:shadow-blue-100/50">
                    <p className="text-6xl font-black text-blue-600 group-hover:scale-110 transition-transform">{wpm}</p>
                    <p className="mt-2 text-sm font-bold text-blue-400 uppercase tracking-widest">Words Per Minute</p>
                </div>
                <div className="group p-8 bg-emerald-50 border border-emerald-100 rounded-3xl transition-all hover:shadow-lg hover:shadow-emerald-100/50">
                    <p className="text-6xl font-black text-emerald-600 group-hover:scale-110 transition-transform">{accuracy}%</p>
                    <p className="mt-2 text-sm font-bold text-emerald-400 uppercase tracking-widest">Accuracy</p>
                </div>
            </div>

            <div className="p-8 bg-slate-50 rounded-3xl border border-slate-100">
                <StruggledKeys errorMap={errorMap} />
            </div>

            <button
                onClick={() => dispatch(resetRace())}
                className="group relative px-10 py-4 bg-slate-900 text-white font-black text-xl rounded-2xl hover:bg-slate-800 transition-all active:scale-95 shadow-xl shadow-slate-200"
            >
                <span className="relative z-10">Race Again</span>
                <div className="absolute inset-0 bg-white/10 rounded-2xl scale-x-0 group-hover:scale-x-100 transition-transform origin-left" />
            </button>
        </div>
    );
}
