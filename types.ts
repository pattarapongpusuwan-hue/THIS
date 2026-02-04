
export enum GamePhase {
  WORLD_DEFINITION = 'PHASE 1: WORLD SETTING',
  CHARACTER_CREATION = 'PHASE 2: ORIGIN & IDENTITY',
  GAMEPLAY = 'PHASE 3: LIVE SIMULATION'
}

export interface ChatMessagePart {
  text?: string;
}

export interface ChatMessage {
  role: 'user' | 'model';
  parts: ChatMessagePart[];
}

export interface Item {
  id: string;
  name: string;
  description: string;
  quantity: number;
  type: 'weapon' | 'armor' | 'consumable' | 'valuable' | 'quest' | 'misc' | 'potion' | 'accessory';
  rarity?: 'common' | 'uncommon' | 'rare' | 'epic' | 'legendary' | 'artifact';
}

export interface Ability {
  id: string;
  name: string;
  type: 'Action' | 'Bonus Action' | 'Reaction' | 'Passive' | 'Spell' | 'Tech';
  description: string;
  cost?: string;
}

export interface CharacterStats {
  attributes: Record<string, number>; 
  hp: { current: number; max: number };
  resource: { name: string; current: number; max: number };
  level: number;
  ac: number;
  initiative: number;
  speed: number;
  proficiencyBonus?: number;
}

export interface CharacterSheetData {
  name: string;
  origin: string; 
  role: string; 
  setting: string;
  stats: CharacterStats;
  inventory: Item[];
  abilities: Ability[];
  appearance: string;
  statusEffects: string[];
  spells?: { id: string; name: string; level: number }[];
}
