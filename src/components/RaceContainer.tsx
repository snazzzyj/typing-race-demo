'use client';

import { useSelector } from 'react-redux';
import { RootState } from '@/store/store';
import StartScreen from './StartScreen';
import RaceScreen from './RaceScreen';
import ResultsScreen from './ResultsScreen';

export default function RaceContainer() {
    const status = useSelector((state: RootState) => state.race.status);

    return (
        <div className="min-h-screen bg-slate-50 flex items-center justify-center p-4">
            <div className="max-w-4xl w-full bg-white rounded-2xl shadow-xl p-8 min-h-[500px] flex flex-col items-center justify-center">
                {status === 'idle' && <StartScreen />}
                {status === 'racing' && <RaceScreen />}
                {status === 'finished' && <ResultsScreen />}
            </div>
        </div>
    );
}
