import { createSlice, PayloadAction } from '@reduxjs/toolkit';

export type CharacterStatus = 'untouched' | 'correct' | 'incorrect' | 'current';

export interface CharacterState {
    char: string;
    status: CharacterStatus;
}

export interface RaceState {
    status: 'idle' | 'racing' | 'finished';
    sentence: string;
    typedChars: CharacterState[];
    currentIndex: number;
    timeRemaining: number;
    totalKeystrokes: number;
    correctKeystrokes: number;
    errorMap: Record<string, number>;
    startTime: number | null;
    elapsedTime: number;
}

const initialState: RaceState = {
    status: 'idle',
    sentence: '',
    typedChars: [],
    currentIndex: 0,
    timeRemaining: 30,
    totalKeystrokes: 0,
    correctKeystrokes: 0,
    errorMap: {},
    startTime: null,
    elapsedTime: 0,
};

const raceSlice = createSlice({
    name: 'race',
    initialState,
    reducers: {
        startRace: (state, action: PayloadAction<string>) => {
            state.status = 'racing';
            state.sentence = action.payload;
            state.typedChars = action.payload.split('').map((char, index) => ({
                char,
                status: index === 0 ? 'current' : 'untouched',
            }));
            state.currentIndex = 0;
            state.timeRemaining = 30;
            state.totalKeystrokes = 0;
            state.correctKeystrokes = 0;
            state.errorMap = {};
            state.startTime = null;
            state.elapsedTime = 0;
        },
        handleKeypress: (state, action: PayloadAction<string>) => {
            if (state.status !== 'racing') return;

            const key = action.payload;
            const expectedChar = state.sentence[state.currentIndex];

            // Reset start time on first keystroke
            if (state.startTime === null) {
                state.startTime = Date.now();
            }

            state.totalKeystrokes += 1;

            if (key === expectedChar) {
                // Correct character
                state.correctKeystrokes += 1;
                state.typedChars[state.currentIndex].status = 'correct';
                state.currentIndex += 1;

                if (state.currentIndex < state.sentence.length) {
                    state.typedChars[state.currentIndex].status = 'current';
                } else {
                    // Sentence finished
                    state.status = 'finished';
                    state.elapsedTime = (Date.now() - (state.startTime || 0)) / 1000;
                }
            } else {
                // Incorrect character
                state.typedChars[state.currentIndex].status = 'incorrect';
                state.errorMap[expectedChar] = (state.errorMap[expectedChar] || 0) + 1;
            }
        },
        handleBackspace: (state) => {
            if (state.status !== 'racing' || state.currentIndex === 0) return;

            // We only allow backspacing if the current character is incorrect or we want to go back to the previous character
            // FR-10: user SHALL be able to use Backspace to delete the last typed character and retry

            // If we are at the current index and it's marked as incorrect, we clear it.
            // If we want to go back from a "current" (untouched) position to the previous one (which must have been correct):
            // The FRD says "block progression" on errors. 
            // So if status is 'incorrect', we stay at currentIndex but mark it 'current' again?

            if (state.typedChars[state.currentIndex].status === 'incorrect') {
                state.typedChars[state.currentIndex].status = 'current';
            } else if (state.currentIndex > 0) {
                // If we want to allow backspacing even if the character was correct (standard behavior)
                state.typedChars[state.currentIndex].status = 'untouched';
                state.currentIndex -= 1;
                state.typedChars[state.currentIndex].status = 'current';
            }
        },
        tickTimer: (state) => {
            if (state.status !== 'racing' || state.startTime === null) return;

            state.timeRemaining -= 1;
            if (state.timeRemaining <= 0) {
                state.status = 'finished';
                state.elapsedTime = 30;
            }
        },
        resetRace: (state) => {
            return initialState;
        },
    },
});

export const { startRace, handleKeypress, handleBackspace, tickTimer, resetRace } = raceSlice.actions;
export default raceSlice.reducer;
