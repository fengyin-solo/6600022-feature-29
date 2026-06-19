export type BoardState = number[][];

export interface Move {
  row: number;
  col: number;
  player: number; // 1=black, 2=white
  timestamp: number;
}

export interface GameRecord {
  id: string;
  moves: Move[];
  winner: number | null; // 0=draw, 1=black, 2=white, null=ongoing
  createdAt: string;
  duration: number;
}

export interface AIConfig {
  depth: number;
  enabled: boolean;
  playerColor: number; // AI plays as this color
}

export type GameStatus = 'idle' | 'playing' | 'finished' | 'replaying';

export interface BoardTheme {
  id: string;
  name: string;
  background: string;
  gridLine: string;
  starPoint: string;
}

export interface StoneStyle {
  id: string;
  name: string;
  black: {
    inner: string;
    outer: string;
    border: string;
  };
  white: {
    inner: string;
    outer: string;
    border: string;
  };
}

export const BOARD_THEMES: BoardTheme[] = [
  {
    id: 'classic-green',
    name: '经典绿',
    background: '#1a3a2a',
    gridLine: '#3d7a5a',
    starPoint: '#5aaa7a',
  },
  {
    id: 'wooden',
    name: '木纹',
    background: '#d4a574',
    gridLine: '#8b5a2b',
    starPoint: '#654321',
  },
  {
    id: 'dark-wood',
    name: '深木',
    background: '#5d4037',
    gridLine: '#3e2723',
    starPoint: '#2c1810',
  },
  {
    id: 'marble',
    name: '大理石',
    background: '#e0e0e0',
    gridLine: '#9e9e9e',
    starPoint: '#616161',
  },
  {
    id: 'ocean',
    name: '海洋蓝',
    background: '#0d47a1',
    gridLine: '#1976d2',
    starPoint: '#42a5f5',
  },
  {
    id: 'purple',
    name: '紫韵',
    background: '#4a148c',
    gridLine: '#7b1fa2',
    starPoint: '#ab47bc',
  },
];

export const STONE_STYLES: StoneStyle[] = [
  {
    id: 'classic',
    name: '经典',
    black: { inner: '#555', outer: '#111', border: '#000' },
    white: { inner: '#fff', outer: '#ccc', border: '#aaa' },
  },
  {
    id: 'jade',
    name: '玉石',
    black: { inner: '#37474f', outer: '#263238', border: '#1a1a1a' },
    white: { inner: '#e8f5e9', outer: '#a5d6a7', border: '#81c784' },
  },
  {
    id: 'glass',
    name: '玻璃',
    black: { inner: '#78909c', outer: '#455a64', border: '#37474f' },
    white: { inner: '#ffffff', outer: '#e3f2fd', border: '#90caf9' },
  },
  {
    id: 'gold-silver',
    name: '金银',
    black: { inner: '#ffd700', outer: '#b8860b', border: '#8b6914' },
    white: { inner: '#e8e8e8', outer: '#a8a8a8', border: '#707070' },
  },
  {
    id: 'ruby-sapphire',
    name: '红蓝宝',
    black: { inner: '#ef5350', outer: '#b71c1c', border: '#7f0000' },
    white: { inner: '#42a5f5', outer: '#1565c0', border: '#0d47a1' },
  },
];
