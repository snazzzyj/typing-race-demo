'use client';

interface StruggledKeysProps {
    errorMap: Record<string, number>;
}

export default function StruggledKeys({ errorMap }: StruggledKeysProps) {
    const struggledEntries = Object.entries(errorMap)
        .filter(([_, count]) => count > 0)
        .sort((a, b) => b[1] - a[1]);

    if (struggledEntries.length === 0) {
        return (
            <div className="text-slate-400 italic">
                Flawless performance! No keys struggled with.
            </div>
        );
    }

    return (
        <div className="space-y-4">
            <h3 className="text-lg font-bold text-slate-700 uppercase tracking-wider">
                Struggled Keys
            </h3>
            <div className="flex flex-wrap gap-3 justify-center">
                {struggledEntries.map(([char, count]) => (
                    <div
                        key={char}
                        className="flex items-center gap-2 px-4 py-2 bg-red-50 border border-red-100 rounded-lg shadow-sm animate-in zoom-in duration-300"
                    >
                        <span className="text-2xl font-mono font-bold text-red-600">
                            {char === ' ' ? '␣' : char}
                        </span>
                        <span className="text-sm font-medium text-red-400">
                            {count} {count === 1 ? 'error' : 'errors'}
                        </span>
                    </div>
                ))}
            </div>
        </div>
    );
}
