import { writable } from 'svelte/store';

// Types
export interface Player {
  id: string;
  name: string;
  money: number;
  color: string;
  properties: string[]; // List of property names or IDs
  inJail: boolean;
  getOutOfJailFreeCards: number;
}

export interface GameSettings {
  startingMoney: number;
  goMoney: number;
}

export interface GameState {
  players: Player[];
  transactions: Transaction[];
  currentPlayerId: string | null; // For round tracking if needed, or just null
  screen: 'setup' | 'dashboard' | 'cards' | 'settings';
}

export interface Transaction {
  id: string;
  timestamp: number;
  description: string;
  amount: number;
  fromPlayerId?: string; // undefined means bank
  toPlayerId?: string; // undefined means bank
}

// Initial State
const initialSettings: GameSettings = {
  startingMoney: 1500,
  goMoney: 200
};

const initialState: GameState = {
  players: [],
  transactions: [],
  currentPlayerId: null,
  screen: 'setup'
};

// Persistence Helper
const loadState = (): GameState => {
  const stored = localStorage.getItem('monopoly_state');
  if (stored) {
    try {
      return JSON.parse(stored);
    } catch (e) {
      console.error('Failed to load state', e);
    }
  }
  return initialState;
};

const loadSettings = (): GameSettings => {
    const stored = localStorage.getItem('monopoly_settings');
    if (stored) {
      try {
        return JSON.parse(stored);
      } catch (e) {
        console.error('Failed to load settings', e);
      }
    }
    return initialSettings;
  };

// Stores
export const gameState = writable<GameState>(loadState());
export const gameSettings = writable<GameSettings>(loadSettings());

// Subscribe to changes to save to localStorage
gameState.subscribe((value) => {
  localStorage.setItem('monopoly_state', JSON.stringify(value));
});

gameSettings.subscribe((value) => {
    localStorage.setItem('monopoly_settings', JSON.stringify(value));
});

// Actions
export const addPlayer = (name: string, color: string) => {
  gameState.update(state => {
    const newPlayer: Player = {
      id: crypto.randomUUID(),
      name,
      color,
      money: 1500, // This should actually depend on settings, but we'll initialize in setup
      properties: [],
      inJail: false,
      getOutOfJailFreeCards: 0
    };
    return { ...state, players: [...state.players, newPlayer] };
  });
};

export const resetGame = (settings: GameSettings) => {
    gameState.update(state => {
        // Reset players to starting state but keep names/colors if desired?
        // Usually resetGame implies starting fresh.
        // For now, let's keep the players but reset their values.
        const resetPlayers = state.players.map(p => ({
            ...p,
            money: settings.startingMoney,
            properties: [],
            inJail: false,
            getOutOfJailFreeCards: 0
        }));
        return {
            ...state,
            players: resetPlayers,
            transactions: [],
            screen: 'dashboard'
        };
    });
};

export const navigateTo = (screen: GameState['screen']) => {
    gameState.update(s => ({ ...s, screen }));
};
