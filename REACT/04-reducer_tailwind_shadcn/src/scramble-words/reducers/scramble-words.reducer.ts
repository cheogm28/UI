interface ScrambleWordsState {
    currentWord: string,
    errorCounter: number,
    guess: string,
    isGameOver: boolean,
    maxAllowErrors: number,
    maxSkips: number,
    points: number,
    scrambledWord: string,
    skipCounter: number,
    words: string[],
    totalWords: number
}

export type scrambleWordsActions = { type: 'SET_WORD', payload: string } | { type: "GUESS" } | { type: 'SKIP' } | {type:'PLAY_AGAIN'}


const GAME_WORDS = [
    'REACT',
    'JAVASCRIPT',
    'TYPESCRIPT',
    'HTML',
    'ANGULAR',
    'SOLID',
    'NODE',
    'VUEJS',
    'SVELTE',
    'EXPRESS',
    'MONGODB',
    'POSTGRES',
    'DOCKER',
    'KUBERNETES',
    'WEBPACK',
    'VITE',
    'TAILWIND',
];


const shuffleArray = (array: string[]) => {
    return array.sort(() => Math.random() - 0.5);
};

const scrambleWord = (word: string = '') => {
    return word
        .split('')
        .sort(() => Math.random() - 0.5)
        .join('');
};


export const getInitialStateFunction = (): ScrambleWordsState => {
    const shuffleWords = shuffleArray(GAME_WORDS);
    return {
        currentWord: shuffleWords[0],
        errorCounter: 0,
        guess: '',
        isGameOver: false,
        maxAllowErrors: 3,
        maxSkips: 3,
        points: 0,
        scrambledWord: scrambleWord(shuffleWords[0]),
        skipCounter: 0,
        words: shuffleWords,
        totalWords: shuffleWords.length
    }
}

function handleGuess(state: ScrambleWordsState): ScrambleWordsState {
    console.log('guess')
    console.log(state.currentWord)
    console.log(state.guess)
    if (state.currentWord != state.guess) {

        return {
            ...state,
            errorCounter: state.errorCounter + 1,
            isGameOver: state.errorCounter + 1 >= state.maxAllowErrors,
            guess: ''
        }
    } else {
        const newRandomWords = shuffleArray([...state.words.filter((item) => item !== state.currentWord)])[0];
        return {
            ...state,
            scrambledWord: scrambleWord(newRandomWords),
            currentWord: newRandomWords,
            guess: '',
            points: state.points + 1
        }
    }

}

export const scrambleWordsReducer = (state: ScrambleWordsState, action: scrambleWordsActions): ScrambleWordsState => {
    switch (action.type) {

        case 'SET_WORD':
            return {
                ...state,
                guess: action.payload.toUpperCase().trim()
            }
        case 'GUESS':
            return handleGuess(state)
        case 'SKIP':
            const newRandomWord= shuffleArray([...state.words.filter((item) => item !== state.currentWord)])[0];
            return {
                ...state,
                scrambledWord: scrambleWord(newRandomWord),
                skipCounter: state.skipCounter+1,
                currentWord: newRandomWord
            }
        case 'PLAY_AGAIN':
            return getInitialStateFunction();
        default:
            return state;

    }
}


