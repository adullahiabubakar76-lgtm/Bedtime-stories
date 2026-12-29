export type CharacterId = 'bobo' | 'pinky' | 'freddy' | 'tuki' | 'benny';

export interface Character {
  id: CharacterId;
  name: string;
  species: string;
  role: string;
  traits: string;
  outfit: string;
  bio: string;
  image: string;
  accentBg: string;
  accentRing: string;
  badgeColor: string;
  emoji: string;
}

export const CHARACTERS: Character[] = [
  {
    id: 'bobo',
    name: 'Bobo',
    species: 'Baby Monkey',
    role: 'Curious Leader',
    traits: 'Curious, playful & learning big heart lessons',
    outfit: 'Blue t-shirt with a sunny yellow B',
    bio: 'Bobo loves climbing tall branches, counting sweet bananas, and leading his friends on cozy forest adventures before bedtime.',
    image: '/src/assets/images/char_bobo_monkey_1798556313855.jpg',
    accentBg: 'bg-[#7EC8F7]/20',
    accentRing: 'ring-[#7EC8F7]/50',
    badgeColor: '#7EC8F7',
    emoji: '🐵',
  },
  {
    id: 'pinky',
    name: 'Pinky',
    species: 'Pink Bunny',
    role: 'Gentle Friend',
    traits: 'Shy, kind & quietly brave',
    outfit: 'Straw hat tied with a coral pink ribbon',
    bio: 'Pinky speaks in soft whispers and always notices when someone feels left out. Her floppy ears wiggle whenever she learns something brave.',
    image: '/src/assets/images/char_pinky_bunny_1798556315308.jpg',
    accentBg: 'bg-[#FF7B8A]/18',
    accentRing: 'ring-[#FF7B8A]/45',
    badgeColor: '#FF7B8A',
    emoji: '🐰',
  },
  {
    id: 'freddy',
    name: 'Freddy',
    species: 'Green Frog',
    role: 'Funny & Honest Pal',
    traits: 'Funny, bouncy & always tells the truth',
    outfit: 'Bright green spots and a wide cheerful grin',
    bio: 'Freddy tells silly pond jokes that make the whole meadow giggle, and he reminds everyone that telling the truth makes hearts feel light.',
    image: '/src/assets/images/char_freddy_frog_1798556315125.jpg',
    accentBg: 'bg-[#7ED6B2]/25',
    accentRing: 'ring-[#7ED6B2]/55',
    badgeColor: '#7ED6B2',
    emoji: '🐸',
  },
  {
    id: 'tuki',
    name: 'Tuki',
    species: 'Wise Toucan',
    role: 'Storyteller',
    traits: 'Wise, thankful & gentle guide',
    outfit: 'Sunny yellow beak and glossy midnight feathers',
    bio: 'Tuki perches high in the lantern tree with a warm glowing light, sharing kind words and reminding friends to notice everyday blessings.',
    image: '/src/assets/images/char_tuki_toucan_1798556315213.jpg',
    accentBg: 'bg-[#FFC94D]/22',
    accentRing: 'ring-[#FFC94D]/55',
    badgeColor: '#FFC94D',
    emoji: '🦜',
  },
  {
    id: 'benny',
    name: 'Benny',
    species: 'Baby Sloth',
    role: 'Calm Encourager',
    traits: 'Calm, slow & never gives up',
    outfit: 'Cozy knitted mint green scarf',
    bio: 'Benny moves at his own peaceful pace. Even when a hill looks steep, he takes one steady step at a time until he reaches the top.',
    image: '/src/assets/images/char_benny_sloth_1798556315946.jpg',
    accentBg: 'bg-[#B8A9E8]/25',
    accentRing: 'ring-[#B8A9E8]/55',
    badgeColor: '#B8A9E8',
    emoji: '🦥',
  },
];

export const HERO_GROUP_IMAGE = '/src/assets/images/hero_bobo_friends_group_1798556313306.jpg';
