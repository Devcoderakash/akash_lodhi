export type PetSpecies = 'cat' | 'bunny' | 'shiba';

export interface PetConfig {
  name: string;
  species: PetSpecies;
  colors: {
    fur: string;
    furLight: string;
    furShade: string;
    furHighlight: string;
    outline: string;
    earInner: string;
    eye: string;
    eyeLight: string;
    pupil: string;
    nose: string;
    blush: string;
    collar: string;
    collarLight: string;
    tag: string;
    tagOutline: string;
    hardHat: string;
  };
  sleepTimeoutMs: number;
  bubbles: {
    greeting: string;
    projects: string;
    contact: string;
    treat: string;
    poke: string;
  };
}

/**
 * Mochi's look and personality live here so the cat can be tuned without
 * touching the portfolio sections.
 */
export const PET_CONFIG: PetConfig = {
  name: 'Mochi',
  species: 'cat',
  colors: {
    fur: '#F6F0E4',
    furLight: '#FFFDF8',
    furShade: '#D8CCBA',
    furHighlight: '#FFFFFF',
    outline: '#2E2A27',
    earInner: '#D6B7B0',
    eye: '#8A7259',
    eyeLight: '#C0AC93',
    pupil: '#171514',
    nose: '#C9918A',
    blush: '#E6C8C2',
    collar: '#242424',
    collarLight: '#5A5A5A',
    tag: '#E8E4DA',
    tagOutline: '#8C877D',
    hardHat: '#D9B86A',
  },
  sleepTimeoutMs: 35000,
  bubbles: {
    greeting: 'Mrrp! I’m Mochi.',
    projects: 'Psst! Want to see Akash’s projects?',
    contact: 'Need my human? I know where he is.',
    treat: 'Fish cookie! *purr*',
    poke: 'Purr! ♥',
  },
};
