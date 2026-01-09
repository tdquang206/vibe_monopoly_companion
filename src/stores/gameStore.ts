export interface Player {
    id: string;
    name: string;
    color: string;
    balance: number;
    properties: Property[];
}

export interface Property {
    id: string;
    name: string;
    color: string;
    houses: number; // 0-4 houses, 5 = hotel
    isMortgaged: boolean;
}

export interface GameEvent {
    id: string;
    timestamp: number;
    type: 'PAYMENT' | 'RENT' | 'TAX' | 'REWARD' | 'TRADE' | 'OTHER';
    description: string;
    amount: number;
    sourcePlayerId?: string; // payer
    targetPlayerId?: string; // receiver
}

export interface Card {
    id: string;
    text: string;
    type: 'CHANCE' | 'COMMUNITY_CHEST';
    effectType: 'MONEY' | 'MOVE' | 'JAIL' | 'OTHER';
    amount?: number; // e.g., +200 or -50
    target?: string; // e.g., "GO" or "JAIL"
}

export interface GameSettings {
    initialBalance: number;
    goSalary: number;
    freeParkingJackpot: boolean;
    language: 'en' | 'vi';
}

export interface GameState {
    players: Player[];
    events: GameEvent[];
    settings: GameSettings;
    chanceCards: Card[];
    communityChestCards: Card[];
    currentPlayerTurn?: string; // ID of player whose turn it is (optional feature)
    isGameActive: boolean;
    lastModified: number;
}

import { writable } from 'svelte/store';

const initialSettings: GameSettings = {
    initialBalance: 1500,
    goSalary: 200,
    freeParkingJackpot: false,
    language: 'en',
};

const initialState: GameState = {
    players: [],
    events: [],
    settings: initialSettings,
    chanceCards: [],
    communityChestCards: [],
    isGameActive: false,
    lastModified: Date.now(),
};

function createGameStore() {
    // Load from local storage or use initial state
    const storedState = localStorage.getItem('monopoly_game_state');
    const startState = storedState ? JSON.parse(storedState) : initialState;

    const { subscribe, set, update } = writable<GameState>(startState);

    return {
        subscribe,
        set, // Allow full reset if needed
        update,
        // Helper actions
        resetGame: (players: Player[], settings: GameSettings = initialSettings) => {
            const newState: GameState = {
                ...initialState,
                players,
                settings,
                isGameActive: true,
                lastModified: Date.now(),
                events: [{
                    id: crypto.randomUUID(),
                    timestamp: Date.now(),
                    type: 'OTHER',
                    description: 'Game Started',
                    amount: 0
                }]
            };
            set(newState);
            saveToStorage(newState);
        },
        exitToMenu: () => {
            update(state => {
                const newState = { ...state, isGameActive: false };
                saveToStorage(newState);
                return newState;
            });
        },
        resumeGame: () => {
            update(state => {
                const newState = { ...state, isGameActive: true };
                saveToStorage(newState);
                return newState;
            });
        },
        addTransaction: (event: GameEvent) => {
            update(state => {
                // Logic to update balances based on event
                const newPlayers = state.players.map(p => {
                    let newBalance = p.balance;
                    if (event.sourcePlayerId === p.id) {
                        newBalance -= event.amount;
                    }
                    if (event.targetPlayerId === p.id) {
                        newBalance += event.amount;
                    }
                    return { ...p, balance: newBalance };
                });

                const newState = {
                    ...state,
                    players: newPlayers,
                    events: [event, ...state.events]
                };
                saveToStorage(newState);
                return newState;
            });
        },
        updateSettings: (newSettings: Partial<GameSettings>) => {
            update(state => {
                const newState = { ...state, settings: { ...state.settings, ...newSettings } };
                saveToStorage(newState);
                return newState;
            });
        }
    };
}

function saveToStorage(state: GameState) {
    if (typeof localStorage !== 'undefined') {
        const updatedState = { ...state, lastModified: Date.now() };
        localStorage.setItem('monopoly_game_state', JSON.stringify(updatedState));
    }
}

export const gameStore = createGameStore();
