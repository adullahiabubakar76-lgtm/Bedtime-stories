import { HERO_GROUP_IMAGE } from './characters';

export interface SiteConfig {
  brandName: string;
  announcementEnabled: boolean;
  announcementText: string;
  heroEyebrow: string;
  heroTitle: string;
  heroSubtitle: string;
  heroPrimaryCta: string;
  heroSecondaryCta: string;
  heroImage: string;
  featuredStoryId: string;
  featuredEyebrow: string;
  featuredHeading: string;
  trustItems: string[];
  charactersHeading: string;
  charactersSubheading: string;
  parentsEyebrow: string;
  parentsHeading: string;
  parentsBody: string;
  signupHeading: string;
  signupSubheading: string;
  footerTagline: string;
  footerCopyright: string;
  showHero: boolean;
  showTrustBar: boolean;
  showTonightsPick: boolean;
  showBrowseFilters: boolean;
  showCharactersSection: boolean;
  showParentsSection: boolean;
  enableLikes: boolean;
  enableComments: boolean;
  enableExercises: boolean;
  enableShareButton: boolean;
}

export const DEFAULT_SITE_CONFIG: SiteConfig = {
  brandName: 'Bobo Bedtime Stories',
  announcementEnabled: false,
  announcementText: 'New 5-minute moral bedtime stories added! Share a favorite tale with friends tonight.',
  heroEyebrow: '5-Minute Moral Stories for Kids Ages 3–7',
  heroTitle: 'Goodnight Stories Kids Love, Morals Parents Trust',
  heroSubtitle:
    '5-minute bedtime moral stories for ages 3–7, with Bobo, Pinky and friends. Calm stories with gentle lessons, cozy endings, and meaningful questions before sleep.',
  heroPrimaryCta: 'Start Reading Free',
  heroSecondaryCta: 'Browse by Moral',
  heroImage: HERO_GROUP_IMAGE,
  featuredStoryId: 'bobo-learns-to-share-his-bananas',
  featuredEyebrow: "Tonight's Featured Bedtime Pick",
  featuredHeading: "Tonight's Bedtime Story",
  trustItems: [
    '✓ 5-Minute Stories',
    '✓ Ages 3–7',
    '✓ One Moral Per Story',
    '✓ Free to Read',
  ],
  charactersHeading: 'Meet Bobo & Friends',
  charactersSubheading:
    'Five gentle animal pals who make mistakes, learn together, and show kids how kindness feels before sleep.',
  parentsEyebrow: 'Made for Peaceful Evenings',
  parentsHeading: 'Why Parents & Teachers Love Bobo',
  parentsBody:
    'Designed for busy evenings on your phone or quiet classroom circle time. Every tale follows a gentle emotional arc: one mistake, a small sad moment, a kind friend, a helpful repair, and a restful goodnight.',
  signupHeading: 'Get a free bedtime story every night',
  signupSubheading:
    'Receive one calm 5-minute moral story link straight to your inbox or WhatsApp each evening before bedtime. No spam—just cozy reading.',
  footerTagline:
    '5-minute moral stories for kids ages 3–7. Calm tales with Bobo, Pinky, Freddy, Tuki, and Benny built for peaceful bedtimes.',
  footerCopyright: '© 2026 bedtimestories · Bobo Bedtime Stories. All rights reserved.',
  showHero: true,
  showTrustBar: true,
  showTonightsPick: true,
  showBrowseFilters: true,
  showCharactersSection: true,
  showParentsSection: true,
  enableLikes: true,
  enableComments: true,
  enableExercises: true,
  enableShareButton: true,
};

export const STORY_ART_GALLERY: { label: string; path: string }[] = [
  { label: 'Bobo & Friends Night Sky (Hero)', path: '/src/assets/images/hero_bobo_friends_group_1798556313306.jpg' },
  { label: 'Bobo Portrait', path: '/src/assets/images/char_bobo_monkey_1798556313855.jpg' },
  { label: 'Pinky Portrait', path: '/src/assets/images/char_pinky_bunny_1798556315308.jpg' },
  { label: 'Freddy Portrait', path: '/src/assets/images/char_freddy_frog_1798556315125.jpg' },
  { label: 'Tuki Portrait', path: '/src/assets/images/char_tuki_toucan_1798556315213.jpg' },
  { label: 'Benny Portrait', path: '/src/assets/images/char_benny_sloth_1798556315946.jpg' },
  { label: 'Bobo Counting 6 Bananas', path: '/src/assets/images/story_bobo_six_bananas_1798561215551.jpg' },
  { label: 'Pinky Shares a Strawberry', path: '/src/assets/images/story_pinky_strawberry_kindness_1798561215956.jpg' },
  { label: 'Friends Sharing in Moonlight', path: '/src/assets/images/story_friends_sharing_moonlight_1798561216603.jpg' },
  { label: 'Pinky & Fallen Block Tower', path: '/src/assets/images/story_pinky_crash_blocks_1798561838717.jpg' },
  { label: 'Benny & Freddy with Flowers', path: '/src/assets/images/story_pinky_benny_freddy_flowers_1798561838758.jpg' },
  { label: 'Rebuilding Tall Block Tower', path: '/src/assets/images/story_pinky_bobo_tall_tower_1798561839205.jpg' },
  { label: 'Friends Under High Mango Tree', path: '/src/assets/images/story_friends_high_mango_tree_1798564033750.jpg' },
  { label: 'Benny Climbing Mango Tree', path: '/src/assets/images/story_benny_mango_climb_1798564048086.jpg' },
  { label: 'Friends Sharing Sweet Mango', path: '/src/assets/images/story_friends_sharing_sweet_mango_1798564034982.jpg' },
  { label: 'Bobo Swinging Before Rain', path: '/src/assets/images/story_bobo_swinging_rain_clouds_1798563863577.jpg' },
  { label: 'Warm Towel & Leaf Umbrella', path: '/src/assets/images/story_bobo_towel_pinky_umbrella_1798563864256.jpg' },
  { label: 'Bobo & Tuki at Moonlit Window', path: '/src/assets/images/story_bobo_listening_moonlight_window_1798563863824.jpg' },
  { label: 'Shy Baby Elephant Lulu', path: '/src/assets/images/story_lulu_shy_school_tree_1798563658887.jpg' },
  { label: 'Pinky & Lulu by Flower Pond', path: '/src/assets/images/story_pinky_lulu_flowers_pond_1798563661071.jpg' },
  { label: 'Lulu Splash & Strawberries', path: '/src/assets/images/story_lulu_water_splash_strawberries_1798563659524.jpg' },
  { label: 'Benny Peeping at Banana Bread', path: '/src/assets/images/story_benny_oven_peep_1798563316048.jpg' },
  { label: 'Pinky Shows Flower Seed', path: '/src/assets/images/story_benny_pinky_flower_seed_1798563315473.jpg' },
  { label: 'Warm Banana Bread with Friends', path: '/src/assets/images/story_benny_banana_bread_friends_1798563316987.jpg' },
  { label: 'Pinky & Hat Shadow at Bedtime', path: '/src/assets/images/story_pinky_hat_shadow_bedroom_1798566192506.jpg' },
  { label: 'Mummy Gives Star Night-Light', path: '/src/assets/images/story_pinky_mummy_star_nightlight_1798566192028.jpg' },
  { label: 'Brave Pinky Morning Meadow', path: '/src/assets/images/story_pinky_brave_friends_morning_1798566192903.jpg' },
  { label: 'Tuki Drawing with Red Crayon', path: '/src/assets/images/story_tuki_crayon_books_school_1798566051861.jpg' },
  { label: 'Benny Explains Thank You', path: '/src/assets/images/story_tuki_friends_sad_benny_1798566053312.jpg' },
  { label: 'Evening Thank-You Circle', path: '/src/assets/images/story_tuki_thank_you_evening_tree_1798566054485.jpg' },
  { label: 'Bobo Jumping in Messy Room', path: '/src/assets/images/story_bobo_messy_room_jumping_1798565409564.jpg' },
  { label: 'Friends Tidy-Up Teamwork Game', path: '/src/assets/images/story_friends_cleanup_game_1798565409484.jpg' },
  { label: 'Clean Room Playtime with Tuki', path: '/src/assets/images/story_clean_room_playtime_tuki_1798565410846.jpg' },
];
