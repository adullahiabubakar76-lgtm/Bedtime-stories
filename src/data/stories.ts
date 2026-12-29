import { CharacterId } from './characters';

export type MoralCategory =
  | 'Sharing'
  | 'Kindness'
  | 'Honesty'
  | 'Saying Sorry'
  | 'Listening'
  | 'Patience'
  | 'Courage'
  | 'Gratitude'
  | 'Never Give Up'
  | 'Helping Others'
  | 'Forgiveness'
  | 'Good Habits';

export type AgeFilter = 'All' | '3-5' | '4-6' | '6-7';

export const MORALS_LIST: {
  name: MoralCategory;
  color: string;
  bgClass: string;
  activeBgClass: string;
  dotColor: string;
}[] = [
  {
    name: 'Sharing',
    color: '#FFC94D',
    bgClass: 'bg-[#FFC94D]/18 text-[#232946] hover:bg-[#FFC94D]/35',
    activeBgClass: 'bg-[#FFC94D] text-[#232946] shadow-md',
    dotColor: '#E5A823',
  },
  {
    name: 'Kindness',
    color: '#FF7B8A',
    bgClass: 'bg-[#FF7B8A]/16 text-[#232946] hover:bg-[#FF7B8A]/30',
    activeBgClass: 'bg-[#FF7B8A] text-white shadow-md',
    dotColor: '#FF7B8A',
  },
  {
    name: 'Honesty',
    color: '#7ED6B2',
    bgClass: 'bg-[#7ED6B2]/22 text-[#232946] hover:bg-[#7ED6B2]/40',
    activeBgClass: 'bg-[#7ED6B2] text-[#232946] shadow-md',
    dotColor: '#3BA97E',
  },
  {
    name: 'Saying Sorry',
    color: '#B8A9E8',
    bgClass: 'bg-[#B8A9E8]/22 text-[#232946] hover:bg-[#B8A9E8]/40',
    activeBgClass: 'bg-[#B8A9E8] text-[#232946] shadow-md',
    dotColor: '#8B75D6',
  },
  {
    name: 'Listening',
    color: '#7EC8F7',
    bgClass: 'bg-[#7EC8F7]/22 text-[#232946] hover:bg-[#7EC8F7]/40',
    activeBgClass: 'bg-[#7EC8F7] text-[#232946] shadow-md',
    dotColor: '#3A9CE0',
  },
  {
    name: 'Patience',
    color: '#7ED6B2',
    bgClass: 'bg-[#7ED6B2]/22 text-[#232946] hover:bg-[#7ED6B2]/40',
    activeBgClass: 'bg-[#7ED6B2] text-[#232946] shadow-md',
    dotColor: '#3BA97E',
  },
  {
    name: 'Courage',
    color: '#FFC94D',
    bgClass: 'bg-[#FFC94D]/18 text-[#232946] hover:bg-[#FFC94D]/35',
    activeBgClass: 'bg-[#FFC94D] text-[#232946] shadow-md',
    dotColor: '#E5A823',
  },
  {
    name: 'Gratitude',
    color: '#FF7B8A',
    bgClass: 'bg-[#FF7B8A]/16 text-[#232946] hover:bg-[#FF7B8A]/30',
    activeBgClass: 'bg-[#FF7B8A] text-white shadow-md',
    dotColor: '#FF7B8A',
  },
  {
    name: 'Never Give Up',
    color: '#B8A9E8',
    bgClass: 'bg-[#B8A9E8]/22 text-[#232946] hover:bg-[#B8A9E8]/40',
    activeBgClass: 'bg-[#B8A9E8] text-[#232946] shadow-md',
    dotColor: '#8B75D6',
  },
  {
    name: 'Helping Others',
    color: '#7EC8F7',
    bgClass: 'bg-[#7EC8F7]/22 text-[#232946] hover:bg-[#7EC8F7]/40',
    activeBgClass: 'bg-[#7EC8F7] text-[#232946] shadow-md',
    dotColor: '#3A9CE0',
  },
  {
    name: 'Forgiveness',
    color: '#FF7B8A',
    bgClass: 'bg-[#FF7B8A]/16 text-[#232946] hover:bg-[#FF7B8A]/30',
    activeBgClass: 'bg-[#FF7B8A] text-white shadow-md',
    dotColor: '#FF7B8A',
  },
  {
    name: 'Good Habits',
    color: '#FFC94D',
    bgClass: 'bg-[#FFC94D]/18 text-[#232946] hover:bg-[#FFC94D]/35',
    activeBgClass: 'bg-[#FFC94D] text-[#232946] shadow-md',
    dotColor: '#E5A823',
  },
];

export interface Story {
  id: string;
  number: number;
  title: string;
  moral: MoralCategory;
  secondaryMorals: MoralCategory[];
  ageRange: string;
  minAge: number;
  maxAge: number;
  readTime: string;
  goodFor: string;
  characterId: CharacterId;
  coverBg: string;
  coverAccent: string;
  sceneMotif:
    | 'bananas'
    | 'teacup'
    | 'pond'
    | 'hill'
    | 'stars'
    | 'flower'
    | 'berry'
    | 'lantern'
    | 'feather'
    | 'toybox'
    | 'sunshine'
    | 'sprout'
    | 'tambourine'
    | 'compass'
    | 'scooter'
    | 'leafFort';
  activePlay?: boolean;
  coverImage?: string;
  scenes?: {
    afterParagraph: number;
    image: string;
    caption: string;
  }[];
  summary: string;
  paragraphs: string[];
  repeatPhrase: string;
  moralBox: string;
  parentQuestion: string;
  goodnightEnding: string;
}

export const STORIES: Story[] = [
  {
    id: 'bobo-learns-to-share-his-bananas',
    number: 1,
    title: 'Bobo Learns to Share His Bananas',
    moral: 'Sharing',
    secondaryMorals: ['Helping Others', 'Kindness', 'Honesty'],
    ageRange: 'Ages 4-6',
    minAge: 4,
    maxAge: 6,
    readTime: '5 min',
    goodFor: "Kids who won't share",
    characterId: 'bobo',
    coverBg: '#FFC94D',
    coverAccent: '#1E2A5A',
    sceneMotif: 'bananas',
    coverImage: '/src/assets/images/story_friends_sharing_moonlight_1798561216603.jpg',
    scenes: [
      {
        afterParagraph: 1,
        image: '/src/assets/images/story_bobo_six_bananas_1798561215551.jpg',
        caption: 'Bobo counted one, two, three, four, five, six yellow bananas!',
      },
      {
        afterParagraph: 8,
        image: '/src/assets/images/story_pinky_strawberry_kindness_1798561215956.jpg',
        caption: 'Pinky hopped kindly to Bobo with one sweet strawberry.',
      },
      {
        afterParagraph: 11,
        image: '/src/assets/images/story_friends_sharing_moonlight_1798561216603.jpg',
        caption: 'They sat in a circle under the tree and ate together.',
      },
    ],
    summary:
      'One sunny afternoon in the jungle, Bobo finds six yellow bananas and hides them away—until Pinky’s kindness shows him why sharing makes hearts happy.',
    paragraphs: [
      'One sunny afternoon in the jungle, Bobo the baby monkey found a big bunch of yellow bananas. "Wow!" said Bobo. "One, two, three, four, five, six bananas! All for me!"',
      'Just then, his friends came running. Pinky the pink bunny hopped over. "Hi Bobo! Those bananas look yummy." Freddy the frog jumped up. "Ribbit! Can I have one, please?" Benny the baby sloth came slowly. "I am... a little... hungry too."',
      'Bobo looked at his bananas. He looked at his friends. In his heart, Bobo did not want to share. So Bobo hid the bananas behind his back. "Sorry," said Bobo, looking at the ground. "I don’t have any bananas."',
      'Pinky’s ears went down. "Oh... okay." Freddy stopped jumping. "Oh... okay." Benny sat down slowly. "Oh... okay." His friends walked away, very sad.',
      'Bobo ran behind a big tree. Now he could eat all the bananas alone. He peeled the first banana. Yum. But it did not taste as sweet as he thought. He looked around. No Pinky laughing. No Freddy jumping. No Benny smiling. It was very quiet. Bobo felt lonely.',
      '"Why does my tummy feel full, but my heart feels empty?" whispered Bobo.',
      'Just then, he heard a small voice. Pinky was sharing her sweet strawberries with Freddy and Benny. "One for you, Freddy. One for you, Benny. And one for me," said Pinky. Freddy smiled big. "Thank you, Pinky!" Benny smiled slowly. "Sharing... makes... hearts happy."',
      'Pinky saw Bobo behind the tree. She did not get angry. She hopped to him with one strawberry. "Here, Bobo," she said kindly. "This one is for you."',
      'Bobo’s eyes filled with tears. "Pinky, I am sorry," said Bobo. "I lied. I did have bananas. I hid them because I did not want to share." Pinky smiled. "Thank you for telling the truth, Bobo."',
      'Bobo brought out all six bananas. "One for Pinky. One for Freddy. One for Benny. One for Tuki. One for me. And one extra for us to share together!" "Yay!" cheered everyone.',
      'They sat in a circle under the tree and ate together. The bananas tasted sweeter than ever before. Freddy laughed. Pinky giggled. Benny did a slow, happy dance. Bobo laughed too. His heart felt warm and full.',
      'That night, Tuki the toucan flew down and said, "Bobo, what did you learn today?" Bobo smiled and said the words with his friends: "Sharing makes hearts happy!"',
      'Then Bobo yawned a big yawn. Pinky yawned. Freddy yawned. Benny was already sleepy. The moon smiled in the sky.'
    ],
    repeatPhrase: 'Sharing makes hearts happy!',
    moralBox: 'Sharing makes hearts happy—and telling the truth when we make a mistake helps our friendships grow even stronger.',
    parentQuestion: 'How did Bobo’s heart feel when he ate alone, and how did it feel when he shared all six bananas?',
    goodnightEnding: '"Goodnight, Pinky. Goodnight, Freddy. Goodnight, Benny. Goodnight, Tuki," whispered Bobo. And Bobo slept with a happy heart. The End.'
  },
  {
    id: 'pinky-says-sorry',
    number: 2,
    title: 'Pinky Says Sorry',
    moral: 'Saying Sorry',
    secondaryMorals: ['Forgiveness', 'Kindness', 'Helping Others'],
    ageRange: 'Ages 3-5',
    minAge: 3,
    maxAge: 5,
    readTime: '5 min',
    goodFor: "Kids who won't apologize",
    characterId: 'pinky',
    coverBg: '#FF7B8A',
    coverAccent: '#FFF7E8',
    sceneMotif: 'teacup',
    coverImage: '/src/assets/images/story_pinky_bobo_tall_tower_1798561839205.jpg',
    scenes: [
      {
        afterParagraph: 2,
        image: '/src/assets/images/story_pinky_crash_blocks_1798561838717.jpg',
        caption: 'Hop, hop... CRASH! Pinky bumped right into Bobo’s block tower!',
      },
      {
        afterParagraph: 7,
        image: '/src/assets/images/story_pinky_benny_freddy_flowers_1798561838758.jpg',
        caption: 'Benny and Freddy reminded Pinky that sorry is a magic word.',
      },
      {
        afterParagraph: 11,
        image: '/src/assets/images/story_pinky_bobo_tall_tower_1798561839205.jpg',
        caption: 'Together Pinky and Bobo built a six-block tower even taller than before!',
      },
    ],
    summary:
      'Pinky hops too fast through the flowers, crashes into Bobo’s block tower, and learns why sorry is a magic word that helps hearts feel better.',
    paragraphs: [
      'One morning, Pinky the pink bunny was hopping very fast through the flowers. Hop, hop, hop! She was wearing her favourite straw hat with the pink ribbon. "I am the fastest bunny in the jungle!" laughed Pinky.',
      'Bobo was building a tall tower with blocks under the tree. "Look, Pinky!" said Bobo. "One, two, three, four, five blocks! My tower is almost finished!"',
      'Pinky did not slow down. She did not look where she was hopping. Hop, hop... CRASH! Pinky bumped into Bobo’s tower. Blocks fell everywhere. Boom! Bang! Roll!',
      'Bobo looked at his broken tower. His smile disappeared. "Pinky... you broke my tower," said Bobo quietly.',
      'Pinky felt bad in her heart. But she did not want to say sorry. She crossed her arms. "It was not my fault! Your tower was in my way!" Then Pinky hopped away.',
      'Bobo sat alone with his fallen blocks. He felt sad. Pinky hid behind the flowers. Her ears went down. Her tummy felt funny. Her heart felt heavy. "I broke Bobo’s tower," she whispered. "And I was not kind."',
      'Just then, Benny the baby sloth came slowly. "Pinky," said Benny, "sorry is a magic word. It helps hearts feel better."',
      'Freddy the frog jumped over. "Ribbit! When I say sorry, my friends smile again."',
      'Pinky took a deep breath. She hopped back to Bobo, slowly this time. "Bobo," said Pinky, looking at him. "I am sorry. I was hopping too fast. I broke your tower. Please forgive me."',
      'Bobo looked up. His heart felt warm again. "Thank you for saying sorry, Pinky," said Bobo. "I forgive you." Pinky smiled. "Can I help you build it again?" "Yes!" said Bobo.',
      'Together they built a new tower. One block, two blocks, three blocks, four blocks, five blocks, six blocks! It was even taller than before. "Yay!" cheered Pinky and Bobo.',
      'Tuki the toucan flew down from the tree. "Pinky, what did you learn today?" Pinky smiled and said the words with her friends: "Sorry is a magic word!"',
      'That night, the moon came out. Pinky put on her pajamas and yawned.'
    ],
    repeatPhrase: 'Sorry is a magic word!',
    moralBox: 'When we hurt someone, we say sorry. Sorry helps our friends feel better.',
    parentQuestion: 'How did Bobo feel after Pinky said sorry and helped him rebuild the block tower?',
    goodnightEnding: '"Goodnight, Bobo. Goodnight, Freddy. Goodnight, Benny. Goodnight, Tuki," whispered Pinky. And Pinky slept with a light and happy heart. The End.'
  },
  {
    id: 'freddy-tells-the-truth',
    number: 3,
    title: 'Freddy Tells the Truth',
    moral: 'Honesty',
    secondaryMorals: ['Forgiveness', 'Courage'],
    ageRange: 'Ages 4-6',
    minAge: 4,
    maxAge: 6,
    readTime: '5 min',
    goodFor: 'Kids afraid to admit a mistake',
    characterId: 'freddy',
    coverBg: '#7ED6B2',
    coverAccent: '#1E2A5A',
    sceneMotif: 'pond',
    summary: 'Freddy splashes muddy water on Tuki’s painted storybook and blames the wind—until honesty brings back his bouncy frog smile.',
    paragraphs: [
      'Beside Silver Pond, wise Tuki the toucan had laid out his favorite storybook on a flat sunny rock so the painted pages could dry in the breeze. Freddy the green frog loved doing giant belly-flops in the pond, and today he wanted to make the biggest splash ever.',
      '"One, two, three—splash!" Freddy leaped high and landed with a tremendous ker-plunk! Cool pond water sprayed everywhere, and three big muddy drops landed right across Tuki’s bright painted moon picture.',
      'Freddy hopped out and gasped. When Tuki fluttered down a moment later and saw the muddy spots, his eyes looked disappointed. "Oh dear," Tuki said gently. "Who splashed near my book?" Freddy felt a nervous lump in his throat. "Maybe... maybe a big gust of wind blew the pond water!" Freddy blurted out.',
      'Tuki looked at the still, calm trees. Not a single leaf was moving. Tuki simply sighed and began dabbing the page with a soft moss cloth. Freddy hopped back to his lily pad, but he did not feel like telling jokes anymore. A little lie felt like a heavy pebble sitting right inside his tummy.',
      'Pinky hopped down to the pond edge and noticed Freddy’s quiet face. "Why so gloomy, Freddy?" she asked softly. Freddy whispered what had happened. Pinky patted his shoulder gently. "A pebble in your tummy feels heavy, Freddy. Telling the truth lets it go."',
      'Freddy took a deep breath and hopped straight back to Tuki’s rock. "Tuki, it was not the wind," Freddy said clearly. "I did a giant belly-flop and splashed your book by mistake. I am sorry I did not tell you first. Can I help fetch clean water and fresh leaves to blot it?"',
      'Tuki’s face softened into a proud, loving smile. "Thank you for being honest, Freddy. Paint can be wiped away, and trust grows stronger when we tell the truth." Together they chanted happily: "Tell the truth, brave and bright, honest words feel light and right!"'
    ],
    repeatPhrase: 'Tell the truth, brave and bright, honest words feel light and right!',
    moralBox: 'Telling the truth takes courage, especially when we make a mistake—and honesty always makes our hearts feel light.',
    parentQuestion: 'Why do you think telling the truth feels better than hiding a mistake?',
    goodnightEnding: 'The silver pond grew glassy and still beneath the smiling crescent moon, and Freddy tucked his green toes under a cozy lily leaf. Goodnight, honest Freddy. Goodnight, little one.'
  },
  {
    id: 'benny-never-gives-up',
    number: 4,
    title: 'Benny Never Gives Up',
    moral: 'Never Give Up',
    secondaryMorals: ['Patience', 'Sharing'],
    ageRange: 'Ages 4-7',
    minAge: 4,
    maxAge: 7,
    readTime: '5 min',
    goodFor: 'Kids who give up quickly',
    characterId: 'benny',
    coverBg: '#B8A9E8',
    coverAccent: '#1E2A5A',
    sceneMotif: 'hill',
    coverImage: '/src/assets/images/story_benny_mango_climb_1798564048086.jpg',
    scenes: [
      {
        afterParagraph: 3,
        image: '/src/assets/images/story_friends_high_mango_tree_1798564033750.jpg',
        caption: 'High up in the big mango tree hung one sweet yellow mango!',
      },
      {
        afterParagraph: 8,
        image: '/src/assets/images/story_benny_mango_climb_1798564048086.jpg',
        caption: 'Benny climbed slowly, step by step—climb, climb, climb—and reached the mango!',
      },
      {
        afterParagraph: 11,
        image: '/src/assets/images/story_friends_sharing_sweet_mango_1798564034982.jpg',
        caption: 'Benny shared the sweet juicy mango with all his cheering friends and Tuki!',
      },
    ],
    summary:
      'Bobo, Pinky, and Freddy try to reach a high yellow mango and give up—while slow little Benny climbs step by step until he reaches the top and shares the sweet fruit.',
    paragraphs: [
      'One morning, Bobo, Pinky, Freddy and Benny were playing under the big mango tree. High up in the tree, they saw a big, sweet, yellow mango. "Wow!" said Bobo. "That mango looks yummy!"',
      '"I will climb and get it!" said Bobo. He climbed fast, fast, fast. But the branch was too high.',
      '"I will hop and get it!" said Pinky. Hop, hop, hop! But the mango was too high. "I will jump and get it!" said Freddy. Jump, jump, splash! But the mango was too high.',
      'Bobo sat down. "It’s too hard. I give up." Pinky sat down. "Me too. I give up." Freddy sat down. "Ribbit. I give up."',
      'Then Benny the baby sloth looked up slowly. "I am slow," said Benny. "But I will... try." Benny put one hand on the tree. Then the other hand. Climb... climb... climb. He was very slow.',
      '"Benny, you are too slow!" laughed Freddy. Benny did not stop. Climb... climb... climb. His arms felt tired. He wanted to stop. "I can do it," whispered Benny. "One more step. One more step."',
      'The wind blew. The leaves shook. Benny held on tight. He did not give up. Climb... climb... climb.',
      'At last, Benny reached the big yellow mango! "I did it!" smiled Benny.',
      'He brought the mango down slowly, and all his friends cheered. "Yay, Benny! Yay!" They cut the mango and shared it together. It was sweet and juicy.',
      'Bobo said, "Benny, you are slow, but you never gave up. You are our hero!" Benny smiled his slow, happy smile.',
      'Tuki the toucan flew down from the tree. "Benny, what did you learn today?" Benny said the words with his friends: "I am slow, but I never give up!"',
      'That night, Benny put on his green scarf and his pajamas and yawned a slow yawn.'
    ],
    repeatPhrase: 'I am slow, but I never give up!',
    moralBox: 'Even if you are slow, do not give up. Keep trying, one step at a time.',
    parentQuestion: 'What helped Benny keep climbing even when his arms felt tired and the wind shook the leaves?',
    goodnightEnding: '"Goodnight, Bobo. Goodnight, Pinky. Goodnight, Freddy. Goodnight, Tuki," whispered Benny. And Benny slept like a brave, strong hero. The End.'
  },
  {
    id: 'bobo-listens-to-mummy',
    number: 5,
    title: 'Bobo Listens to Mummy',
    moral: 'Listening',
    secondaryMorals: ['Good Habits', 'Saying Sorry'],
    ageRange: 'Ages 3-6',
    minAge: 3,
    maxAge: 6,
    readTime: '5 min',
    goodFor: "Kids who don't listen",
    characterId: 'bobo',
    coverBg: '#7EC8F7',
    coverAccent: '#1E2A5A',
    sceneMotif: 'stars',
    coverImage: '/src/assets/images/story_bobo_swinging_rain_clouds_1798563863577.jpg',
    scenes: [
      {
        afterParagraph: 3,
        image: '/src/assets/images/story_bobo_swinging_rain_clouds_1798563863577.jpg',
        caption: 'Bobo kept swinging on the vine even as dark rain clouds rolled across the sky!',
      },
      {
        afterParagraph: 7,
        image: '/src/assets/images/story_bobo_towel_pinky_umbrella_1798563864256.jpg',
        caption: 'Mummy wrapped shivering Bobo in a warm towel while dry Pinky held her leaf umbrella.',
      },
      {
        afterParagraph: 10,
        image: '/src/assets/images/story_bobo_listening_moonlight_window_1798563863824.jpg',
        caption: 'Tuki flew to the window under the moonlight as Bobo smiled in his dry pajamas!',
      },
    ],
    summary:
      'Bobo keeps swinging outside instead of listening when Mummy calls him in from the rain—until a warm towel and Pinky’s leaf umbrella show him how listening keeps us safe.',
    paragraphs: [
      'One afternoon, Bobo the baby monkey was playing outside his house. He was swinging on a vine. Swing, swing, swing!',
      'Mummy Monkey called from the door, "Bobo, please come inside. Dark clouds are coming. Rain will fall soon." "Okay, Mummy!" said Bobo.',
      'But Bobo did not come inside. He kept swinging. Swing, swing, swing! Mummy called again, "Bobo, please listen. Come inside now and help me bring the clothes in." "One more minute, Mummy!" laughed Bobo. Bobo was having too much fun. He did not listen.',
      'Then... rumble, rumble! Thunder roared in the sky. Splash, splash, splash! Big rain started to fall!',
      'Bobo’s blue t-shirt got wet. His fur got wet. His shoes got wet and muddy. "Mummy!" cried Bobo. He ran inside, shivering.',
      'Mummy Monkey wrapped him in a warm towel. "Oh, Bobo," said Mummy gently. "I told you rain was coming because I love you and I want to keep you safe." Bobo looked down. "I am sorry, Mummy. I did not listen."',
      'Just then, Pinky knocked on the door. She was dry under her big leaf umbrella. "My mummy told me to come inside, and I listened," said Pinky. "So I stayed dry and warm." Bobo nodded. "Listening keeps me safe."',
      'The next day, Mummy said, "Bobo, please wash your hands before you eat." This time, Bobo listened right away. He ran to wash his hands. "Good listening, Bobo!" smiled Mummy.',
      'Later, Mummy said, "Bobo, please do not run near the hot soup." Bobo stopped. He walked slowly. "Thank you for listening," said Mummy. Bobo felt proud. His heart felt happy.',
      'Tuki the toucan flew to the window. "Bobo, what did you learn today?" Bobo smiled and said the words with Pinky: "Listening to Mummy keeps me safe!"',
      'That night, the rain stopped. The moon came out. Bobo put on his dry pajamas and yawned.'
    ],
    repeatPhrase: 'Listening to Mummy keeps me safe!',
    moralBox: 'Listen to Mummy and Daddy. They tell us what to do because they love us and want to keep us safe.',
    parentQuestion: 'How did listening the next day keep Bobo proud, happy, and safe around the hot soup?',
    goodnightEnding: '"Goodnight, Mummy. I love you. Goodnight, Pinky. Goodnight, Freddy. Goodnight, Benny," whispered Bobo. And Bobo slept warm, dry, and safe. The End.'
  },
  {
    id: 'pinky-is-kind-to-a-new-friend',
    number: 6,
    title: 'Pinky Is Kind to a New Friend',
    moral: 'Kindness',
    secondaryMorals: ['Helping Others', 'Sharing'],
    ageRange: 'Ages 4-6',
    minAge: 4,
    maxAge: 6,
    readTime: '5 min',
    goodFor: 'Kids learning to welcome others',
    characterId: 'pinky',
    coverBg: '#FF7B8A',
    coverAccent: '#1E2A5A',
    sceneMotif: 'flower',
    coverImage: '/src/assets/images/story_pinky_lulu_flowers_pond_1798563661071.jpg',
    scenes: [
      {
        afterParagraph: 2,
        image: '/src/assets/images/story_lulu_shy_school_tree_1798563658887.jpg',
        caption: 'Lulu stood by the tree all alone, looking shy and sad.',
      },
      {
        afterParagraph: 7,
        image: '/src/assets/images/story_pinky_lulu_flowers_pond_1798563661071.jpg',
        caption: 'Pinky showed Lulu the pink flowers, the yellow flowers, and the pond.',
      },
      {
        afterParagraph: 10,
        image: '/src/assets/images/story_lulu_water_splash_strawberries_1798563659524.jpg',
        caption: 'Lulu splashed water joyfully, and Pinky shared her strawberries at lunch!',
      },
    ],
    summary:
      'When shy baby elephant Lulu arrives at jungle school all alone, Pinky says hello, shows her the flowers, and shares strawberries so she feels welcome.',
    paragraphs: [
      'One morning, a new animal came to the jungle school. It was Lulu, a small baby elephant with big ears. Lulu stood by the tree all alone. She did not know anybody.',
      'Bobo was playing ball with Freddy. Benny was sleeping in the tree. Pinky saw Lulu. Lulu looked shy and sad. Some animals whispered, "She is too big to play with us."',
      'Lulu’s big ears went down. A tear rolled down her cheek. Pinky’s heart felt sad for Lulu. Pinky remembered how she felt on her first day of school. She was shy too.',
      'Pinky hopped over slowly with a kind smile. "Hello," said Pinky. "My name is Pinky. What is your name?" "I am Lulu," whispered the baby elephant.',
      '"Do you want to play with me?" asked Pinky. Lulu’s eyes became big. "Really? You want to play with me?" "Yes!" smiled Pinky. "Come, I will show you our flowers."',
      'Pinky took Lulu to see the pink flowers, the yellow flowers, and the pond. Then Pinky said to her friends, "Everyone, this is Lulu. She is our new friend."',
      'Bobo waved. "Hi, Lulu! I am Bobo!" Freddy jumped. "Ribbit! Hi, Lulu! Can you splash water with your trunk?"',
      'Lulu laughed and sprayed a little water. Splash! Everyone laughed together. Benny woke up slowly. "Hello... Lulu... welcome." Lulu smiled a big, happy smile. She did not feel alone anymore.',
      'At lunch time, Pinky shared her strawberries with Lulu. "Thank you, Pinky," said Lulu. "You made my heart happy." Pinky smiled. "Kindness is easy. We just say hello and share."',
      'Tuki the toucan flew down. "Pinky, what did you learn today?" Pinky said the words with her friends: "Kindness makes new friends!"',
      'That night, Pinky put on her pajamas and yawned.'
    ],
    repeatPhrase: 'Kindness makes new friends!',
    moralBox: 'Be kind to new friends. A smile, a hello, and sharing can make someone feel welcome.',
    parentQuestion: 'How did Pinky help Lulu feel welcome on her first day at jungle school?',
    goodnightEnding: '"Goodnight, Lulu. Goodnight, Bobo. Goodnight, Freddy. Goodnight, Benny," whispered Pinky. And Pinky slept with a kind and happy heart. The End.'
  },
  {
    id: 'benny-learns-to-wait',
    number: 7,
    title: 'Benny Learns to Wait',
    moral: 'Patience',
    secondaryMorals: ['Good Habits', 'Helping Others', 'Sharing'],
    ageRange: 'Ages 3-5',
    minAge: 3,
    maxAge: 5,
    readTime: '5 min',
    goodFor: 'Kids who want everything now',
    characterId: 'benny',
    coverBg: '#7ED6B2',
    coverAccent: '#1E2A5A',
    sceneMotif: 'berry',
    coverImage: '/src/assets/images/story_benny_banana_bread_friends_1798563316987.jpg',
    scenes: [
      {
        afterParagraph: 3,
        image: '/src/assets/images/story_benny_oven_peep_1798563316048.jpg',
        caption: 'Benny sat by the warm oven waiting for Mummy Sloth’s sweet banana bread.',
      },
      {
        afterParagraph: 7,
        image: '/src/assets/images/story_benny_pinky_flower_seed_1798563315473.jpg',
        caption: 'Pinky showed Benny her flower seed while Benny counted five stars and set the table.',
      },
      {
        afterParagraph: 10,
        image: '/src/assets/images/story_benny_banana_bread_friends_1798563316987.jpg',
        caption: 'Because Benny waited patiently, the banana bread came out warm and perfect!',
      },
    ],
    summary:
      'Mummy Sloth bakes sweet banana bread while impatient Benny wants it right now—until Pinky’s little flower seed shows him how waiting makes good things better.',
    paragraphs: [
      'One afternoon, Mummy Sloth was baking sweet banana bread. The house smelled so yummy. Benny the baby sloth sat by the oven. "Mummy, is it ready now?" asked Benny. "Not yet, Benny," smiled Mummy. "We must wait."',
      'Benny waited one minute. "Mummy, is it ready NOW?" asked Benny again. "Not yet," said Mummy. "Good things take time."',
      'Benny did not want to wait. He wanted it now, now, now! He opened the oven door a little to peep. Whoosh! Hot air came out.',
      '"Benny, please do not open it," said Mummy. "If we open it too soon, the bread will not rise." Benny sat down and crossed his arms. Waiting was hard.',
      'Just then, Pinky came with a small seed in a cup. "Look, Benny," said Pinky. "I planted a flower seed. I must wait for it to grow. I water it every day."',
      '"Does it grow fast?" asked Benny. "No," laughed Pinky. "Slowly, slowly. But when it grows, it is beautiful."',
      'Benny looked at the oven. He took a deep breath. He sang a slow song. He counted the stars on the wall. One, two, three, four, five.',
      'He helped Mummy set the table. He put one plate, then another plate, slowly.',
      'Ding! The oven bell rang! "It is ready!" smiled Mummy. Mummy brought out the warm, golden banana bread. It smelled sweet and soft. Benny took a bite. "Wow! It is so yummy!" Mummy smiled. "See, Benny? Because we waited, it came out perfect."',
      'Benny shared the bread with Pinky, Bobo and Freddy. Tuki the toucan flew to the window. "Benny, what did you learn today?" Benny smiled and said the words with his friends: "Waiting makes good things better!"',
      'That night, Benny put on his pajamas, wrapped his green scarf, and yawned a slow yawn.'
    ],
    repeatPhrase: 'Waiting makes good things better!',
    moralBox: 'Be patient and wait. Good things take time.',
    parentQuestion: 'What helped Benny stay calm while waiting for the banana bread to bake?',
    goodnightEnding: '"Goodnight, Mummy. Goodnight, Pinky. Goodnight, Bobo. Goodnight, Freddy," whispered Benny. And Benny slept calm and patient. The End.'
  },
  {
    id: 'pinky-is-brave-in-the-dark',
    number: 8,
    title: 'Pinky Is Brave in the Dark',
    moral: 'Courage',
    secondaryMorals: ['Patience', 'Listening'],
    ageRange: 'Ages 4-7',
    minAge: 4,
    maxAge: 7,
    readTime: '5 min',
    goodFor: 'Kids who are afraid of the dark',
    characterId: 'pinky',
    coverBg: '#1E2A5A',
    coverAccent: '#FFC94D',
    sceneMotif: 'lantern',
    coverImage: '/src/assets/images/story_pinky_mummy_star_nightlight_1798566192028.jpg',
    scenes: [
      {
        afterParagraph: 2,
        image: '/src/assets/images/story_pinky_hat_shadow_bedroom_1798566192506.jpg',
        caption: 'Pinky pulled her blanket up high—until she saw the scary shadow was just her straw hat!',
      },
      {
        afterParagraph: 5,
        image: '/src/assets/images/story_pinky_mummy_star_nightlight_1798566192028.jpg',
        caption: 'Mummy gave Pinky a cozy star night-light and taught her to breathe deep and whisper "I am brave."',
      },
      {
        afterParagraph: 8,
        image: '/src/assets/images/story_pinky_brave_friends_morning_1798566192903.jpg',
        caption: 'The next morning, Bobo, Freddy, Benny, and Tuki cheered for brave Pinky!',
      },
    ],
    summary:
      'Pinky spots a spooky shadow on her bedroom wall after lights-out—until Mummy shows her it is just her straw hat and gives her a cozy star night-light.',
    paragraphs: [
      'One night, Pinky the pink bunny was in her cozy bed. Mummy Bunny kissed her forehead. "Goodnight, Pinky. Sleep well." Mummy turned off the light and closed the door.',
      'The room became dark. Pinky pulled her blanket up to her nose. She saw a big shadow on the wall. It looked like a monster! Her heart beat fast. Thump, thump, thump. "Mummy!" cried Pinky.',
      'Mummy came back and turned on the small lamp. "Look, Pinky," said Mummy gently. She pointed to the shadow. "That is not a monster. That is your straw hat on the chair." Pinky looked. Oh! It was just her hat with the pink ribbon. She laughed a small laugh. "It was my hat!"',
      'Mummy sat beside her. "It is okay to feel afraid. Brave does not mean we are not afraid. Brave means we try, even when we feel afraid." Mummy gave Pinky a small star night-light. "When you feel afraid, take a deep breath and say, ‘I am brave.’"',
      'Mummy turned off the big light again. Only the little star light glowed. Pinky saw the shadow again. Her heart beat a little fast. She took a deep breath. In... and out. "I am brave," whispered Pinky. "That is just my hat. I am safe in my bed."',
      'She hugged her soft toy carrot. Soon, her eyes became heavy. The room felt calm and cozy. The moon shone through the window like a friend.',
      'The next morning, Pinky told her friends, "I was afraid of the dark, but I was brave!" Bobo cheered. "Yay, Pinky!" Freddy jumped. "Ribbit! Brave Pinky!" Benny smiled slowly. "You did it... Pinky."',
      'Tuki the toucan flew down. "Pinky, what did you learn last night?" Pinky smiled and said the words with her friends: "I am brave, even in the dark!"',
      'That night, Pinky put on her pajamas, turned on her star light, and yawned.'
    ],
    repeatPhrase: 'I am brave, even in the dark!',
    moralBox: 'It is okay to feel afraid. Be brave, take a deep breath, and remember you are safe.',
    parentQuestion: 'What helped Pinky feel calm and brave when she took a deep breath and hugged her soft toy carrot?',
    goodnightEnding: '"Goodnight, Mummy. Goodnight, Bobo. Goodnight, Freddy. Goodnight, Benny," whispered Pinky. And Pinky slept brave and peaceful. The End.'
  },
  {
    id: 'tuki-says-thank-you',
    number: 9,
    title: 'Tuki Says Thank You',
    moral: 'Gratitude',
    secondaryMorals: ['Kindness', 'Sharing'],
    ageRange: 'Ages 3-5',
    minAge: 3,
    maxAge: 5,
    readTime: '5 min',
    goodFor: 'Kids learning to say thank you',
    characterId: 'tuki',
    coverBg: '#FFC94D',
    coverAccent: '#1E2A5A',
    sceneMotif: 'feather',
    coverImage: '/src/assets/images/story_tuki_thank_you_evening_tree_1798566054485.jpg',
    scenes: [
      {
        afterParagraph: 3,
        image: '/src/assets/images/story_tuki_crayon_books_school_1798566051861.jpg',
        caption: 'Pinky gave Tuki a red crayon and Bobo carried his books, yet Tuki forgot to say thank you.',
      },
      {
        afterParagraph: 6,
        image: '/src/assets/images/story_tuki_friends_sad_benny_1798566053312.jpg',
        caption: 'Benny explained gently why forgetting the magic words makes friends’ hearts feel sad.',
      },
      {
        afterParagraph: 10,
        image: '/src/assets/images/story_tuki_thank_you_evening_tree_1798566054485.jpg',
        caption: 'Tuki thanked Mummy, Pinky, Bobo, and Freddy—making everyone’s hearts warm and happy!',
      },
    ],
    summary:
      'Busy Tuki forgets to thank Mummy, Pinky, Bobo, and Freddy all morning—until Benny helps him remember the magic words that make hearts happy.',
    paragraphs: [
      'One morning, Tuki the toucan woke up in his tree house. His big colourful beak shone in the sun. Mummy Toucan gave him a bowl of sweet mango. Tuki ate it fast, fast, fast. He did not say thank you. Then he flew to school.',
      'At school, Pinky gave Tuki a red crayon. Tuki took it and started drawing. He did not say thank you.',
      'Later, Bobo helped Tuki carry his heavy books. Tuki flew away. He did not say thank you.',
      'Freddy shared his water with Tuki at the pond. Tuki drank and jumped away. He did not say thank you.',
      'That afternoon, Tuki looked around. His friends were quiet. Pinky’s ears were down. Bobo was not smiling. "Why is everyone sad?" asked Tuki.',
      'Benny said slowly, "Tuki... when people help you... and you don’t say thank you... their hearts feel sad." Tuki thought about his morning. Mummy gave him mango. Pinky gave him a crayon. Bobo carried his books. Freddy shared his water. "Oh no," whispered Tuki. "I forgot the magic words."',
      'Tuki flew home fast. "Mummy, thank you for my sweet mango!" said Tuki. Mummy smiled big. "You are welcome, Tuki."',
      'Tuki flew to Pinky. "Pinky, thank you for the red crayon!" Pinky smiled. "You are welcome!" Tuki flew to Bobo. "Bobo, thank you for carrying my books!" Bobo laughed. "You are welcome, friend!" Tuki flew to Freddy. "Freddy, thank you for sharing your water!" Freddy jumped. "Ribbit! You are welcome!"',
      'Now everyone’s hearts felt warm and happy. Tuki smiled. Saying thank you felt good in his heart too.',
      'That evening, all the friends sat under the tree. Tuki said, "What did I learn today?" Everyone said the words together: "Thank you makes hearts happy!"',
      'That night, Tuki put on his pajamas, folded his wings, and yawned.'
    ],
    repeatPhrase: 'Thank you makes hearts happy!',
    moralBox: 'Always say thank you when someone helps you or gives you something.',
    parentQuestion: 'Who helped you or shared something nice with you today that we can say "Thank you!" to?',
    goodnightEnding: '"Goodnight, Mummy. Thank you for today. Goodnight, Pinky. Goodnight, Bobo. Goodnight, Freddy. Goodnight, Benny," whispered Tuki. And Tuki slept with a grateful heart. The End.'
  },
  {
    id: 'bobo-cleans-his-room',
    number: 10,
    title: 'Bobo Cleans His Room',
    moral: 'Good Habits',
    secondaryMorals: ['Helping Others', 'Listening'],
    ageRange: 'Ages 4-6',
    minAge: 4,
    maxAge: 6,
    readTime: '5 min',
    goodFor: "Kids who won't pack their toys",
    characterId: 'bobo',
    coverBg: '#B8A9E8',
    coverAccent: '#1E2A5A',
    sceneMotif: 'toybox',
    coverImage: '/src/assets/images/story_friends_cleanup_game_1798565409484.jpg',
    scenes: [
      {
        afterParagraph: 3,
        image: '/src/assets/images/story_bobo_messy_room_jumping_1798565409564.jpg',
        caption: 'Bobo jumped on his bed and bounced his ball instead of cleaning his messy room!',
      },
      {
        afterParagraph: 8,
        image: '/src/assets/images/story_friends_cleanup_game_1798565409484.jpg',
        caption: 'Bobo, Pinky, Freddy, and Benny turned packing up into a fun teamwork game!',
      },
      {
        afterParagraph: 10,
        image: '/src/assets/images/story_clean_room_playtime_tuki_1798565410846.jpg',
        caption: 'In the clean, safe room, everyone laughed and played together while Tuki cheered!',
      },
    ],
    summary:
      'Bobo jumps on his bed instead of packing his toys before friends arrive—until Pinky, Freddy, and Benny turn cleaning up into a joyful game.',
    paragraphs: [
      'One morning, Bobo the baby monkey woke up and looked at his room. Oh no! Toys were on the floor. Books were on the bed. Banana peels were under the chair. His blue t-shirt was on the door. His room was very messy.',
      'Mummy Monkey came in. "Bobo, please clean your room before your friends come to play." "Okay, Mummy," said Bobo.',
      'But Bobo did not clean. He jumped on his bed instead. Jump, jump, jump! Then he played with his ball. Bounce, bounce, bounce!',
      'Soon, the doorbell rang. Ding dong! Pinky, Freddy and Benny came to play. "Come in!" said Bobo.',
      'Pinky hopped in... and tripped on a toy car. "Ouch!" Freddy jumped in... and slipped on a book. "Ribbit! Whoa!" Benny came in slowly... and could not find a place to sit.',
      '"Your room is too messy, Bobo," said Pinky. "We cannot play here." Bobo looked around. His friends were right. He felt sad. "I am sorry. I did not clean like Mummy told me."',
      'Pinky smiled. "We can help you. Cleaning together is fun!" "Let’s make it a game!" said Freddy. "Who can pack the fastest?"',
      'Bobo put toys in the toy box. One, two, three! Pinky put books on the shelf. One, two, three! Freddy put clothes in the basket. Jump, put, jump, put! Benny slowly put the pillows on the bed. Slowly... slowly... done!',
      'Soon, the room was clean and beautiful. "Wow!" said Bobo. "My room looks big again!" Mummy came in and smiled. "Good job, everyone! Now you can play safely."',
      'They played ball, read a book, and laughed together in the clean room. Tuki the toucan flew to the window. "Bobo, what did you learn today?" Bobo smiled and said the words with his friends: "Clean room, happy heart!"',
      'That night, Bobo put his toys away before bed. He put on his pajamas and yawned.'
    ],
    repeatPhrase: 'Clean room, happy heart!',
    moralBox: 'Clean up after you play. A clean room is safe and happy for everyone.',
    parentQuestion: 'What made Bobo’s clean-up so much faster and more fun when Pinky, Freddy, and Benny helped?',
    goodnightEnding: '"Goodnight, Mummy. Goodnight, Pinky. Goodnight, Freddy. Goodnight, Benny. Goodnight, Tuki," whispered Bobo. And Bobo slept in his clean, cozy room. The End.'
  },
  {
    id: 'bobos-morning-stretch-and-hop',
    number: 11,
    title: "Bobo's Morning Stretch & Hop",
    moral: 'Good Habits',
    secondaryMorals: ['Never Give Up', 'Listening'],
    ageRange: 'Ages 3-5',
    minAge: 3,
    maxAge: 5,
    readTime: '5 min',
    goodFor: 'Active movement & morning energy',
    characterId: 'bobo',
    coverBg: '#FFC94D',
    coverAccent: '#1E2A5A',
    sceneMotif: 'sunshine',
    activePlay: true,
    summary: 'Bobo skips his morning warm-up stretches to race straight to hop-and-tag, feels stiff and tumbles into soft clover, and learns how moving gently wakes up happy bodies.',
    paragraphs: [
      'Early sunlight streamed through the canopy of Whispering Woods, and all the forest friends gathered in the meadow for a lively game of Hop-and-Tag. Bobo tumbled out of bed, pulled on his blue t-shirt with the yellow B, and dashed straight outside without taking even one stretch.',
      '"Wait, Bobo!" Freddy the green frog called while reaching his arms high like tall reeds. "Stretch your toes and wiggle your tail before we race!" Bobo waved his paw impatiently. "Stretching is too slow! I am already fast!" he giggled, and bolted straight into the hopping circle.',
      'Before Bobo reached the third clover patch, his sleepy legs felt stiff as wooden sticks. On his very next big leap—whoops!—Bobo landed crookedly and rolled gently onto a soft tuft of moss. His knees felt clumsy, and he watched Pinky and Freddy bounding joyfully across the meadow while he sat rubbing his ankle.',
      'Bobo frowned down at his feet. Skipping the warm-up had made his body feel tight instead of bouncy. He wished he had moved slowly first so he could enjoy the fun.',
      'Freddy hopped kindly over and sat beside Bobo in the clover. "Even the bounciest frogs warm up their legs first, pal," Freddy grinned gently. "Try touching the sky like a tall giraffe, then curling like a sleepy snail!"',
      'Bobo smiled and stood up carefully. "Sorry I brushed off your good idea earlier, Freddy," he said, reaching high toward the warm morning clouds and rolling his shoulders in big circles. He helped Pinky lead five slow kangaroo hops and ten cheerful wing-flaps with Tuki.',
      'Soon Bobo’s paws felt light, springy, and full of joyful energy! As all five friends played tag around the sunny oak tree, they chanted together: "Reach up high and wiggle low, stretch and hop and watch us go!"'
    ],
    repeatPhrase: 'Reach up high and wiggle low, stretch and hop and watch us go!',
    moralBox: 'Taking a minute to stretch and move our bodies every day keeps us strong, playful, and ready for active fun.',
    parentQuestion: 'Can we try three fun animal stretches together tomorrow morning when we wake up?',
    goodnightEnding: 'After a joyful day of running, hopping, and breathing deeply, Bobo’s active paws felt wonderfully ready for cozy pillows. Goodnight, bouncy Bobo. Goodnight, little star.'
  },
  {
    id: 'pinky-helps-the-garden-sprout',
    number: 12,
    title: 'Pinky Helps the Garden Sprout',
    moral: 'Helping Others',
    secondaryMorals: ['Kindness', 'Patience'],
    ageRange: 'Ages 4-6',
    minAge: 4,
    maxAge: 6,
    readTime: '5 min',
    goodFor: 'Active outdoor teamwork & helpers',
    characterId: 'pinky',
    coverBg: '#7ED6B2',
    coverAccent: '#1E2A5A',
    sceneMotif: 'sprout',
    activePlay: true,
    summary: 'Pinky thinks she is too small to carry heavy watering cans in the community garden, tries to sneak off to play alone, and discovers how joyful active teamwork feels.',
    paragraphs: [
      'Saturday morning was Garden Planting Day behind the berry meadow! Bobo carried smooth river pebbles, Tuki scooped rich soil, and Freddy carried shiny tin watering cans to wake up thirsty carrot seeds. Pinky adjusted the pink ribbon on her straw hat and watched from the wooden fence.',
      'She tried lifting one big watering can, but water sloshed onto her fluffy paws. "I am too tiny to help with heavy work," Pinky muttered, dropping the handle with a clang. Without telling anyone, she hopped away to sit on a swing by herself.',
      'From the swing, Pinky watched her friends dig, water, and laugh together in the fresh sunshine. Nobody looked lonely over by the garden beds, while Pinky felt quiet and bored all alone on her wooden seat. Worse yet, tiny weeds were crowding the tender strawberry sprouts right down low where tall friends could barely reach.',
      'Benny the baby sloth strolled past carrying a small woven basket of seeds. "We missed your quick paws in the garden, Pinky," Benny said softly. "Why did you leave?" Pinky whispered that the watering cans were too heavy for her.',
      'Benny smiled warmly and held out two little wooden trowels. "Big gardens do not only need heavy lifting, Pinky. Little paws are the very best at tucking tiny seeds cozy in the earth and pulling sneaky weeds!"',
      'Pinky hopped right off the swing and hurried back to the garden patch. "I am sorry I walked away without asking how to help," she told Bobo and Freddy warmly. Right away, she knelt in the soft dirt, gently pulled every tiny weed, carried water in a small teacup for the baby sprouts, and patted the warm soil snug.',
      'By afternoon, the whole garden sparkled with neat green rows! All five muddy friends cheered as they rinsed their paws and chanted: "Big or small, each paw plays part, helping hands make a happy heart!"'
    ],
    repeatPhrase: 'Big or small, each paw plays part, helping hands make a happy heart!',
    moralBox: 'No one is ever too small to lend a hand. Active teamwork turns big jobs into joyful play.',
    parentQuestion: 'What is one active helper job you can do around the house or yard tomorrow?',
    goodnightEnding: 'Under a sky brushed with gentle evening stars, the newly watered sprouts drank deeply while Pinky dreamed of red strawberries. Goodnight, helpful Pinky. Goodnight, little one.'
  },
  {
    id: 'freddys-rainy-day-dance-party',
    number: 13,
    title: "Freddy's Rainy-Day Dance Party",
    moral: 'Forgiveness',
    secondaryMorals: ['Saying Sorry', 'Kindness'],
    ageRange: 'Ages 4-7',
    minAge: 4,
    maxAge: 7,
    readTime: '5 min',
    goodFor: 'Active indoor play & forgiving mistakes',
    characterId: 'freddy',
    coverBg: '#FF7B8A',
    coverAccent: '#1E2A5A',
    sceneMotif: 'tambourine',
    activePlay: true,
    summary: 'During a lively indoor freeze-dance game, Bobo accidentally steps on Freddy’s wooden tambourine—and Freddy learns how forgiveness brings the music back.',
    paragraphs: [
      'Pitter-patter went the warm afternoon raindrops against the hollow treehouse roof. Since it was too soggy for pond tag, Freddy set up an energetic indoor Freeze-Dance Party! He tapped his favorite painted lily-pad tambourine—tap, jingle, shake—while everyone spun, stomped, and froze like silly statues.',
      '"Jump like popcorn! Now spin like leaves!" Freddy laughed joyfully. Bobo was doing his very best twirling monkey leap when his foot slipped on a woven rug corner. Crunch! Bobo’s heel landed right on the rim of Freddy’s tambourine, cracking one tiny wooden jingle loose.',
      'The music stopped. Freddy stared at his favorite instrument, and his wide frog grin vanished. "You broke it, Bobo! You were spinning too wildly!" Freddy snapped, turning his back and hugging the tambourine tight. Bobo’s face fell. "I truly did not mean to," Bobo whispered sadly, sitting quietly in the corner.',
      'The joyful dance floor turned silent and chilly. Pinky and Benny stopped wiggling, and nobody felt like dancing while Freddy stayed angry.',
      'Wise Tuki fluttered gently beside Freddy and tapped his shoulder softly. "Look at Bobo’s eyes, Freddy," Tuki murmured. "He made a clumsy dance mistake, and he already feels awful. Holding onto anger keeps the whole party frozen."',
      'Freddy glanced over and saw Bobo carefully holding the loose wooden jingle and looking for tree sap glue to fix it. Freddy’s grumpy feeling melted away. He hopped over and patted Bobo’s arm. "I am sorry I yelled, Bobo. I know it was an accident, and I forgive you. Let’s fix it together!"',
      'With a drop of sticky pine resin and a colorful ribbon tied around the rim, the tambourine jingled cheerfully again! Everyone jumped right back into one last happy jump-and-freeze song: "Shake it out and forgive a friend, joy begins where grumps can end!"'
    ],
    repeatPhrase: 'Shake it out and forgive a friend, joy begins where grumps can end!',
    moralBox: 'Forgiving a friend who makes an honest mistake heals hurt feelings and keeps playtime joyful for everyone.',
    parentQuestion: 'When someone bumps us or makes a mistake by accident, how can we show forgiveness?',
    goodnightEnding: 'The rain slowed to a soft lullaby outside the treehouse window as Freddy placed his mended tambourine safely on the shelf. Goodnight, kind Freddy. Goodnight, sweet dreamer.'
  },
  {
    id: 'tukis-nature-treasure-walk',
    number: 14,
    title: "Tuki's Nature Treasure Walk",
    moral: 'Listening',
    secondaryMorals: ['Courage', 'Helping Others'],
    ageRange: 'Ages 4-6',
    minAge: 4,
    maxAge: 6,
    readTime: '5 min',
    goodFor: 'Active outdoor walks & trail safety',
    characterId: 'tuki',
    coverBg: '#7EC8F7',
    coverAccent: '#1E2A5A',
    sceneMotif: 'compass',
    activePlay: true,
    summary: 'Tuki organizes an exciting outdoor nature scavenger walk, and Bobo learns why staying with the group and listening closely keeps outdoor exploring safe and fun.',
    paragraphs: [
      'Early Saturday, Tuki the toucan drew a treasure map on smooth birch bark! "Today we are going on an Active Nature Walk!" Tuki announced excitedly. "We will hop over mossy logs, spot five yellow wildflowers, and find a heart-shaped pebble by Pebble Brook."',
      'Before setting off, Tuki held up his little brass compass. "Remember rule number one: listen closely and stay where we can see each other along the winding path!" Everyone nodded—except Bobo, who was already zooming ahead to be first.',
      '"Look at that bright blue butterfly!" Bobo shouted, dashing off the marked gravel trail into tall brambles without listening to Tuki’s whistle. Soon the tall ferns rose higher than Bobo’s ears. When he tried hopping over a hidden mossy stump, his foot caught in a vine and he landed softly in cool mud!',
      'Bobo sat still, rubbing his muddy knee. He could not see Pinky’s straw hat or Tuki’s bright beak anywhere. Exploring alone did not feel like a treasure hunt anymore—it felt lonely and scary.',
      '"Hoo-hoo! Over here, Bobo!" called Tuki, guiding Pinky, Freddy, and Benny along the brush while holding up his glowing map. Pinky gently helped pull the tangled vine off Bobo’s shoe while Freddy offered a clean handkerchief.',
      'Bobo stood up and brushed off his shorts with a grateful sigh. "I am sorry I ran ahead and stopped listening, Tuki," Bobo said honestly. "Next time I will stay with the team and listen to trail rules." To make up for it, Bobo carried the treasure basket for Tuki and helped Benny climb smoothly over every big fallen log.',
      'Walking together side by side, they found all five yellow flowers AND a sparkling heart-shaped pebble! Everyone cheered: "Eyes wide open, ears awake, safe together on every trail we take!"'
    ],
    repeatPhrase: 'Eyes wide open, ears awake, safe together on every trail we take!',
    moralBox: 'Active outdoor adventures are the most fun when we listen to our guides and look out for one another.',
    parentQuestion: 'What cool nature treasures should we look for together on our next outdoor walk?',
    goodnightEnding: 'The heart-shaped pebble rested peacefully beside Bobo’s bedside lamp as twilight settled gently over Pebble Brook. Goodnight, explorer Tuki. Goodnight, little dreamer.'
  },
  {
    id: 'benny-rides-the-wooden-scooter',
    number: 15,
    title: 'Benny Rides the Wooden Scooter',
    moral: 'Never Give Up',
    secondaryMorals: ['Courage', 'Patience'],
    ageRange: 'Ages 4-7',
    minAge: 4,
    maxAge: 7,
    readTime: '5 min',
    goodFor: 'Active balance play & trying new skills',
    characterId: 'benny',
    coverBg: '#B8A9E8',
    coverAccent: '#1E2A5A',
    sceneMotif: 'scooter',
    activePlay: true,
    summary: 'Benny tries riding a fast wooden meadow scooter, wobbles on his first push, and discovers how practicing balance step by step turns wobbly tries into confident glides.',
    paragraphs: [
      'Down at Smooth Stone Track, Freddy and Bobo had built a shiny two-wheel wooden scooter with carved acorn handles! All morning, friends took joyful turns kicking off and rolling smoothly down the gentle grassy slope, giggling as the cool breeze tickled their ears.',
      'Benny the baby sloth wrapped his mint green scarf snug and stepped timidly up to the starting line. He put one fuzzy foot on the wooden deck and gave a push—wobble, tip, thump! Before rolling three feet, the handlebars tilted and Benny hopped off onto the soft grass.',
      'A few squirrels snickered nearby, and Benny’s cheeks burned warm. "Sloths are made for branches, not wheels," Benny sighed softly, pushing the scooter away toward the bushes. He sat down on a stone, ready to give up and just watch from the sidelines.',
      'Pinky hopped right over and knelt beside Benny. "Remember when you climbed Starlight Hill one pebble at a time?" Pinky reminded gently. "Nobody glides smoothly on try number one! Let me jog right beside your elbow while you practice pushing slowly."',
      'Benny took a steady breath and smiled. "Okay, I will try again—slow and steady." He apologized to the scooter with a playful pat for knocking it aside, placed both paws firmly on the wooden bars, and kicked off gently once, twice, three times while Pinky cheered right beside him.',
      'Soon Pinky let go, and Benny kept rolling—smooth as a drifting cloud! His green scarf fluttered softly behind him as he steered cleanly around the maple curve and came to a proud, steady stop.',
      'All five friends clapped their paws as Benny beamed and chanted his brand-new riding rhyme: "Wobble first, then glide along, practice makes my balance strong!"'
    ],
    repeatPhrase: 'Wobble first, then glide along, practice makes my balance strong!',
    moralBox: 'Every new active skill—like riding, jumping, or balancing—takes a few wobbly tries before we glide with confidence.',
    parentQuestion: 'What active game or physical skill would you love to practice together this week?',
    goodnightEnding: 'Resting his tired, happy feet after rolling down Smooth Stone Track, Benny smiled softly beneath the silver stars. Goodnight, brave Benny. Goodnight, little star.'
  },
  {
    id: 'bobo-and-friends-build-a-leaf-fort',
    number: 16,
    title: 'Bobo and Friends Build a Leaf Fort',
    moral: 'Sharing',
    secondaryMorals: ['Helping Others', 'Gratitude'],
    ageRange: 'Ages 3-6',
    minAge: 3,
    maxAge: 6,
    readTime: '5 min',
    goodFor: 'Cooperative active play & building together',
    characterId: 'bobo',
    coverBg: '#7ED6B2',
    coverAccent: '#1E2A5A',
    sceneMotif: 'leafFort',
    activePlay: true,
    summary: 'Bobo gathers all the best fern leaves for his own tiny fort and leaves his friends out, until he sees how much bigger and cozier a shared fort becomes.',
    paragraphs: [
      'Golden autumn leaves blanketed the sunny clearing in Whispering Woods—big crispy maple leaves, sturdy willow sticks, and soft pine needles! "Let’s build a cozy Leaf Fort!" Bobo cheered, zooming around to gather huge armfuls of branches.',
      'When Pinky reached for two big fern fronds to weave a doorway, Bobo pulled the pile back fast. "No, these are for MY fort!" Bobo declared, stacking every sturdy stick into a tiny circle barely big enough for one small monkey. "Everyone else can build somewhere else!"',
      'Pinky, Freddy, Benny, and Tuki shrugged gently and walked across the meadow to gather twigs together. Bobo crawled inside his tiny solo fort—only to find the roof kept flopping down without someone holding up the other side! Worse, sitting inside a cramped little twig pile alone was boring instead of exciting.',
      'Across the clearing, Bobo heard joyful giggles. His four friends were running relays carrying big leaves, weaving arched roofs together, and building a grand, roomy leafy castle with sunny windows!',
      'Tuki noticed Bobo peeking wistfully from his collapsed twig pile and flew over with a welcoming smile. "Our doorway still needs a strong builder, Bobo," Tuki said gently. "Shared sticks make sturdy roofs!"',
      'Bobo picked up his sturdiest maple branches and hurried across the grass. "I am sorry I tried to hog all the best leaves," Bobo said warmly. "Can I help finish the grand fort with everyone?" Together, Bobo and Freddy lifted the tall center arch while Pinky and Benny tucked soft moss cushions inside.',
      'At sunset, all five friends tumbled joyfully inside their huge cozy Leaf Fort, sipping warm apple tea and chanting: "Many paws build tall and wide, shared play glows with warmth inside!"'
    ],
    repeatPhrase: 'Many paws build tall and wide, shared play glows with warmth inside!',
    moralBox: 'Sharing toys, space, and ideas during active play helps us build bigger, happier adventures together.',
    parentQuestion: 'What fun fort, game, or craft could we build together as a team?',
    goodnightEnding: 'As crisp evening air cooled the meadow, Bobo waved goodnight to the cozy leaf fort from his warm treehouse window. Goodnight, team-player Bobo. Goodnight, little one.'
  },
  {
    id: 'freddy-says-sorry-for-the-mud-splash',
    number: 17,
    title: 'Freddy Says Sorry for the Mud Splash',
    moral: 'Saying Sorry',
    secondaryMorals: ['Kindness', 'Helping Others'],
    ageRange: 'Ages 3-5',
    minAge: 3,
    maxAge: 5,
    readTime: '5 min',
    goodFor: 'Kids learning gentle apologies',
    characterId: 'freddy',
    coverBg: '#7ED6B2',
    coverAccent: '#1E2A5A',
    sceneMotif: 'pond',
    summary:
      'Freddy jumps into a muddy puddle to make a silly splash and accidentally spots Pinky’s clean straw hat—until a gentle sorry and a pail of water fix everything.',
    paragraphs: [
      'After a warm spring shower, shiny puddles sparkled all along the clover path. Freddy the green frog loved puddle-jumping more than anything! "Watch my super kangaroo bounce!" Freddy grinned, bending his springy green knees.',
      'Pinky the pink bunny was walking neatly along the path wearing her favorite straw hat with the coral ribbon. "Be careful, Freddy," Pinky called softly. "That puddle is very muddy!"',
      'Boing! Splash! Ker-plop! Freddy landed right in the middle of the deepest puddle. Muddy droplets flew high—and splattered right across Pinky’s pretty hat and floppy white ears!',
      'Pinky stopped and touched her muddy ribbon. Her lower lip wobbled. "Oh no, Freddy... I just washed my hat this morning," she whispered softly.',
      'Freddy felt his bouncy smile fade. He wanted to giggle it off and hop away, saying, "It was just a little mud!" But when he saw Pinky’s drooping ears, a heavy tug pulled inside his frog heart.',
      'Benny the baby sloth strolled past and nodded gently toward Pinky. "Kind friends look first... and say sorry when they splash," Benny said softly.',
      'Freddy hopped right over to Pinky—very carefully, on tiptoe so not another drop spilled. "Pinky, I am truly sorry I splashed mud on your hat," Freddy said kindly. "I jumped without looking. Can I help wash it clean by the brook?"',
      'Pinky’s ears perked right back up. "Thank you for saying sorry, Freddy. Yes, let’s rinse it together!" Soon the coral ribbon shone bright pink again in the afternoon sun, and both friends sang: "Look before you leap and play, gentle sorrys save the day!"'
    ],
    repeatPhrase: 'Look before you leap and play, gentle sorrys save the day!',
    moralBox: 'When our playful jumps hurt or mess up someone’s things, stopping to say sorry and helping clean up shows real love.',
    parentQuestion: 'How did Freddy show he was truly sorry instead of just hopping away?',
    goodnightEnding: 'Pinky hung her clean straw hat safely by the window while Freddy tucked his sleepy green feet into soft pond moss. Goodnight, thoughtful Freddy. Goodnight, little one.'
  },
  {
    id: 'bobo-tells-the-truth-about-the-broken-kite',
    number: 18,
    title: 'Bobo Tells the Truth About the Kite',
    moral: 'Honesty',
    secondaryMorals: ['Courage', 'Saying Sorry'],
    ageRange: 'Ages 4-7',
    minAge: 4,
    maxAge: 7,
    readTime: '5 min',
    goodFor: 'Kids tempted to hide a mistake',
    characterId: 'bobo',
    coverBg: '#7EC8F7',
    coverAccent: '#1E2A5A',
    sceneMotif: 'stars',
    summary:
      'Bobo borrows Tuki’s handmade paper star kite without asking, rips its tail in a mango branch, and learns how telling the truth brings gentle forgiveness.',
    paragraphs: [
      'Up on Sunny Meadow Hill, wise Tuki had spent all morning gluing golden paper stars onto a bright blue kite. "I am going to fetch some extra string," Tuki told Bobo. "Please wait right here until I get back so we can fly it together."',
      'As soon as Tuki fluttered down the path, a playful breeze swept across the grass. Bobo looked at the sparkling kite. "I will just hold it up for one tiny second!" Bobo told himself.',
      'Whoosh! The breeze caught the kite and lifted it higher than Bobo expected! Before Bobo could pull back, the long blue tail tangled straight into a thorny mango branch. Rip! Tear! A long triangle tore right out of the kite’s wing.',
      'Bobo gasped and quickly pulled the kite down, tucking it behind a big fern bush just as Tuki returned holding a spool of white string.',
      '"Look, Bobo, I brought the string!" Tuki smiled, then blinked around the empty grass. "Oh? Where did our star kite go?" Bobo stared down at his dusty shoes. His heart drummed fast. "Maybe... maybe a stray gust blew it deep into the woods," Bobo mumbled.',
      'Tuki looked worried. He began flying slowly around the bushes searching high and low so the kite wouldn’t stay lost. Watching Tuki search for something right behind the fern made Bobo’s tummy twist into tight knots.',
      'Pinky hopped up beside Bobo and whispered softly, "Hiding a mistake makes it grow heavier, Bobo. Telling the truth lets everyone fix it together."',
      'Bobo took a deep breath and stepped out with the torn kite held gently in both paws. "Tuki, it wasn’t the wind," Bobo said honestly. "I picked up your kite before you got back, and it tore in the mango branch. I am so sorry I hid it."',
      'Tuki landed gently and touched Bobo’s shoulder. "I felt sad about the kite, Bobo, but I am so proud you told me the truth." Together with Pinky and Freddy, they patched the star wing with a golden leaf—and watching it soar higher than ever, they cheered: "Honest hearts shine strong and bright, truth makes every wobble right!"'
    ],
    repeatPhrase: 'Honest hearts shine strong and bright, truth makes every wobble right!',
    moralBox: 'Hiding mistakes makes our tummies feel heavy. Telling the truth with courage lets friends forgive and mend things together.',
    parentQuestion: 'Why was Bobo able to enjoy flying the kite again only after he told Tuki the truth?',
    goodnightEnding: 'The mended star kite rested softly beside Tuki’s nest while silver stars blinked awake above Bobo’s pillow. Goodnight, honest Bobo. Goodnight, sweet dreamer.'
  },
  {
    id: 'tuki-shares-his-cozy-umbrella',
    number: 19,
    title: 'Tuki Shares His Leafy Roof',
    moral: 'Kindness',
    secondaryMorals: ['Sharing', 'Helping Others'],
    ageRange: 'Ages 3-5',
    minAge: 3,
    maxAge: 5,
    readTime: '5 min',
    goodFor: 'Kids learning gentle care for others',
    characterId: 'tuki',
    coverBg: '#FFC94D',
    coverAccent: '#1E2A5A',
    sceneMotif: 'feather',
    summary:
      'When a sudden afternoon drizzle catches tiny meadow bugs without shelter, Tuki stretches his wide woven umbrella-leaf and discovers how cozy kindness feels.',
    paragraphs: [
      'One breezy afternoon, Tuki the toucan wove himself a snug little umbrella out of two broad banana leaves. "Aha!" Tuki chuckled proudly as soft silver raindrops began to tap—pitter, pat, plink—across Whispering Woods. "My feathers will stay completely dry!"',
      'As Tuki walked happily toward his tree house humming a tune, he heard three tiny squeaks beneath a dripping mushroom. Pip the ladybug, Miso the little brown mouse, and Dot the caterpillar were huddled together shivering in the damp mist.',
      'At first Tuki thought, "My leaf umbrella is only wide enough for me and my long bright beak. If everyone crowds underneath, my tail feathers might get wet!" He took two steps past the mushroom.',
      'Then Tuki glanced back. Miso was sneezing a tiny "Achoo!", and Dot was hugging a wet blade of grass to keep dry. Tuki’s warm toucan heart felt a gentle pinch.',
      'Tuki turned right around and lowered his wide banana-leaf umbrella low over the mushroom. "Hop under, little neighbors!" Tuki smiled warmly. "There is plenty of room when we stand close together!"',
      'Pip hopped onto Tuki’s shoulder, Miso tucked neatly beside his wing, and Dot curled safely near his warm toes. Even though a few raindrops sprinkled the very tip of Tuki’s tail, his whole chest glowed warmer than sunshine!',
      'Soon the rain drifted away into a sparkling rainbow over Silver Pond. Pip, Miso, and Dot gave Tuki joyful little thank-you waves and chanted together: "Make some space and share your shade, that is how bright friends are made!"'
    ],
    repeatPhrase: 'Make some space and share your shade, that is how bright friends are made!',
    moralBox: 'Making room for little ones who need shelter or comfort is one of the kindest gifts we can share.',
    parentQuestion: 'How can we make space to include or comfort someone else tomorrow?',
    goodnightEnding: 'As twilight painted the damp leaves golden, Tuki tucked his wide wings snug and listened to the sleepy crickets singing goodnight. Goodnight, kind Tuki. Goodnight, little star.'
  },
  {
    id: 'freddy-waits-for-his-turn',
    number: 20,
    title: 'Freddy Waits for His Turn on the Slide',
    moral: 'Patience',
    secondaryMorals: ['Good Habits', 'Kindness'],
    ageRange: 'Ages 3-6',
    minAge: 3,
    maxAge: 6,
    readTime: '5 min',
    goodFor: 'Kids who rush ahead in line',
    characterId: 'freddy',
    coverBg: '#7ED6B2',
    coverAccent: '#1E2A5A',
    sceneMotif: 'hill',
    activePlay: true,
    summary:
      'Excited Freddy keeps hopping straight to the front of the smooth moss slide until a bump at the bottom shows why taking calm turns makes playground play safe and fun.',
    paragraphs: [
      'Bobo, Pinky, Benny, and Freddy had discovered the coolest playground in Whispering Woods—a smooth, mossy hillside slide ending right in a fluffy pile of dry clover! Everyone lined up at the top, giggling and clapping as each friend zipped down: Wheee!',
      'Freddy’s bouncy frog legs simply could not stay still in line! While gentle Benny was climbing the wooden steps slowly—one paw, two paws—Freddy sprang straight over Benny’s shoulder. "Me first! Ribbit, coming through!" Freddy shouted, sliding down fast.',
      'Benny blinked calmly at the top, but Pinky frowned softly. "Freddy, Benny was waiting right in front of you," she said. Freddy only grinned and hurried back up, hopping past Pinky too before she could sit down at the top!',
      'On the very next slide, Pinky had barely landed in the clover pile when—whoosh, thump!—Freddy zoomed down right behind her without waiting for his turn! Both friends tumbled sideways into a bush of tickly ferns.',
      'Pinky rubbed her elbow, and nobody felt like cheering anymore. "Going fast isn’t fun if we bump into friends, Freddy," Pinky said quietly.',
      'Freddy felt sorry right away. He helped Pinky brush off the fern leaves and climbed all the way to the very back of the line behind slow, steady Benny.',
      'While waiting his turn, Freddy played a quiet counting game on his fingers—counting five sunny clouds and waving to Tuki overhead. When Benny called, "All clear down here, Freddy!", Freddy zoomed down cleanly and cheered: "Wait your turn and count to five, safe play keeps the fun alive!"'
    ],
    repeatPhrase: 'Wait your turn and count to five, safe play keeps the fun alive!',
    moralBox: 'Waiting patiently in line keeps everyone safe and makes playground games twice as joyful.',
    parentQuestion: 'What calm waiting game can you play while waiting for your turn on swings or slides?',
    goodnightEnding: 'With tired, happy frog legs tucked neatly beneath a soft fern blanket, Freddy dreamed of smooth slides and friendly turns. Goodnight, patient Freddy. Goodnight, little one.'
  },
  {
    id: 'benny-is-brave-at-the-meadow-campout',
    number: 21,
    title: 'Benny Is Brave at the Meadow Campout',
    moral: 'Courage',
    secondaryMorals: ['Patience', 'Kindness'],
    ageRange: 'Ages 4-7',
    minAge: 4,
    maxAge: 7,
    readTime: '5 min',
    goodFor: 'Kids nervous about new places',
    characterId: 'benny',
    coverBg: '#1E2A5A',
    coverAccent: '#FFC94D',
    sceneMotif: 'lantern',
    summary:
      'Benny feels nervous sleeping away from his home branch during the friends’ first meadow campout, until lantern-light and slow cozy breaths show him he is safe.',
    paragraphs: [
      'One crisp Friday evening, Bobo, Pinky, Freddy, Tuki, and Benny pitched a big striped leaf tent right in the middle of Starlight Meadow for their very first campout! Inside lay five cozy moss sleeping mats and a warm glowing lantern.',
      'At sunset they toasted sweet apple slices and told gentle riddles. But as soon as dark blue night settled over the meadow, Benny the baby sloth looked around quietly. Outside his window, crickets sang new songs and tall grass rustled in the breeze.',
      'Benny held his mint green scarf tight to his chin. "My home branch is quiet and familiar," Benny whispered softly to himself. "Everything out here sounds different. Maybe I should go back home." His slow heart fluttered nervously.',
      'Tuki noticed Benny staring silently toward the dark trees and perched gently beside his sleeping mat. "New places can feel strange at bedtime, Benny," Tuki murmured softly. "What is making your tummy feel wiggly?"',
      'Benny swallowed softly. "I miss my own pillow, and the night grass sounds loud." Pinky smiled kindly and slid her fluffy star pillow closer to Benny’s mat. "Whenever I sleep somewhere new, I bring one cozy treasure from home and listen for friendly night sounds."',
      'Benny touched his soft mint scarf—that came right from Mummy Sloth’s branch! Then Bobo pointed toward the twinkling fireflies dancing above the tent like tiny floating night-lights. Slowly, Benny breathed in through his nose and out through his mouth.',
      '"Those crickets are just singing sleepy lullabies," Benny smiled softly. Feeling brave and cozy beside his best pals, Benny whispered their campout chant: "One warm breath and friends near me, brave in new beds I can be!"'
    ],
    repeatPhrase: 'One warm breath and friends near me, brave in new beds I can be!',
    moralBox: 'Feeling shy or nervous in a brand-new place is natural—taking calm breaths and keeping a cozy comfort close helps us feel brave.',
    parentQuestion: 'What cozy comfort item helps you feel safe and brave when sleeping somewhere new?',
    goodnightEnding: 'Under a velvet canopy dusted with glowing stars and gentle fireflies, all five pals drifted peacefully off to sleep inside their cozy tent. Goodnight, brave Benny. Goodnight, sweet dreamer.'
  },
  {
    id: 'pinky-notices-everyday-blessings',
    number: 22,
    title: 'Pinky Notices Everyday Blessings',
    moral: 'Gratitude',
    secondaryMorals: ['Patience', 'Kindness'],
    ageRange: 'Ages 3-6',
    minAge: 3,
    maxAge: 6,
    readTime: '5 min',
    goodFor: 'Kids learning to appreciate small joys',
    characterId: 'pinky',
    coverBg: '#FF7B8A',
    coverAccent: '#FFF7E8',
    sceneMotif: 'flower',
    summary:
      'Pinky feels grumpy when a drizzle cancels the meadow berry festival—until Mummy Bunny helps her discover five cozy everyday blessings waiting right at home.',
    paragraphs: [
      'All week long, Pinky the pink bunny had dreamed about the Summer Berry Festival! She had polished her favorite teacup and tied a fresh pink bow onto her straw hat.',
      'But when Saturday morning arrived—drip, drop, splish!—gentle rain tapped steadily against her burrow window. The berry meadow turned soggy, and Mummy Bunny said softly, "We will have to wait for another sunny day for the festival, sweetie."',
      'Pinky flopped onto her soft rug with a big sigh. "Nothing fun is happening today!" she grumbled, turning away from the window. "Rain ruined everything!"',
      'Mummy Bunny sat beside Pinky holding two warm mugs of cinnamon oat milk. "Rain keeps us indoors, Pinky, yet our cozy burrow is filled with wonderful gifts we sometimes forget to notice. Want to play a Thankful Treasure Hunt?"',
      'Pinky peeked up curiously. "A treasure hunt inside?" Together they looked around. First, Pinky thanked the rain for watering her thirsty garden seeds outside. Second, she thanked her soft slippers for keeping her toes warm.',
      'Just then—knock, knock!—Bobo, Freddy, Benny, and Tuki arrived wearing tiny leaf hats, carrying a basket of sweet strawberries to share! "If we can’t go to the berry festival, we brought the berry picnic to you!" Bobo grinned.',
      'Pinky hugged Mummy Bunny and all her muddy, smiling friends! Sipping warm oat milk and giggling over board games, Pinky beamed: "Rain or shine, big or small, thankful hearts love best of all!"'
    ],
    repeatPhrase: 'Rain or shine, big or small, thankful hearts love best of all!',
    moralBox: 'Even when plans change, noticing warm everyday gifts—like cozy shelter, yummy food, and caring friends—fills our hearts with joy.',
    parentQuestion: 'Can we name three small cozy things from today that we feel thankful for right now?',
    goodnightEnding: 'Listening to the soft patter of rain watering tomorrow’s blossoms, Pinky hugged her soft toy carrot and smiled in her warm bed. Goodnight, thankful Pinky. Goodnight, little one.'
  },
  {
    id: 'tuki-helps-sammy-find-his-nest',
    number: 23,
    title: 'Tuki Helps Sammy Find His Nest',
    moral: 'Helping Others',
    secondaryMorals: ['Kindness', 'Listening'],
    ageRange: 'Ages 4-6',
    minAge: 4,
    maxAge: 6,
    readTime: '5 min',
    goodFor: 'Kids learning to help without being asked',
    characterId: 'tuki',
    coverBg: '#FFC94D',
    coverAccent: '#1E2A5A',
    sceneMotif: 'compass',
    activePlay: true,
    summary:
      'While practicing gliding tricks high in the treetops, Tuki spots worried little Sammy Squirrel searching for his oak-tree home and swoops down to guide him safely back.',
    paragraphs: [
      'Early evening breezes swept sweetly across Whispering Woods, perfect for Tuki the toucan to practice swooping glides between the tall treetops! Zoom left, swoop right, flutter high—Tuki loved flying fast through the golden sky.',
      'Halfway through his favorite loop-de-loop, Tuki heard tiny sniffles below a mossy cedar trunk. Perched on a root sat little Sammy Squirrel clutching three fallen acorns, looking worriedly left and right.',
      'Tuki nearly zoomed past so he could finish one more sky trick before dusk. Then he paused mid-wingbeat. "Wait," Tuki thought, "the sun is sinking low, and Sammy looks lost!"',
      'Tuki swooped softly down and landed beside the little squirrel. "Hello, Sammy! Why the sad whiskers?" Tuki asked gently. Sammy wiped a tear. "I chased a rolling acorn too far down the hill, and now every tall tree looks the same!"',
      'Tuki checked his trusty sense of direction and pointed his bright beak upward. "Don’t worry, little pal! I have high wings—I can fly above the canopy to spot your cozy oak nest with the pine-cone doorstep!"',
      'Up Tuki soared, scanning carefully past three birch trees until he spotted Mama Squirrel waving worriedly from a round oak hollow! Tuki glided right back down, cheered Sammy on, and hopped alongside him over stepping stones and mossy logs all the way home.',
      'Mama Squirrel hugged Sammy tight and gave Tuki a warm roasted chestnut! Flying back toward his friends beneath the twilight glow, Tuki sang: "Pause your race and lend a wing, helping hearts make evening sing!"'
    ],
    repeatPhrase: 'Pause your race and lend a wing, helping hearts make evening sing!',
    moralBox: 'When we slow down and notice someone who looks stuck or lost, our helping hands can turn their whole day around.',
    parentQuestion: 'How did stopping his fun game to help Sammy make Tuki feel at the end of the story?',
    goodnightEnding: 'Curled softly in his high lantern nest knowing Sammy Squirrel was safe with his mama, Tuki tucked his colorful beak beneath his wing. Goodnight, helpful Tuki. Goodnight, little star.'
  },
  {
    id: 'benny-forgives-a-paint-mistake',
    number: 24,
    title: 'Benny Forgives a Paint Mistake',
    moral: 'Forgiveness',
    secondaryMorals: ['Saying Sorry', 'Patience'],
    ageRange: 'Ages 4-7',
    minAge: 4,
    maxAge: 7,
    readTime: '5 min',
    goodFor: 'Kids holding onto grumpy feelings',
    characterId: 'benny',
    coverBg: '#B8A9E8',
    coverAccent: '#1E2A5A',
    sceneMotif: 'teacup',
    summary:
      'Bobo accidentally bumps Benny’s cup of purple berry paint onto his prized scarf—and Benny discovers how forgiving a sorry friend clears away grumpy clouds.',
    paragraphs: [
      'Under the big willow tree, Benny the baby sloth had carefully painted a peaceful picture of the moon using bowls of yellow daisy paint and purple berry paint. He laid his cozy mint green scarf carefully beside his easel while his picture dried.',
      'Bobo came bounding across the clover holding a wooden spinning top. "Hey, Benny! Watch how fast this spins!" Bobo shouted happily—whirrr, zip, wobble!—and the spinning wooden top skittered straight across the easel tray!',
      'Clink! Tip! Splash! The bowl of bright purple berry paint tumbled right onto the corner of Benny’s favorite knitted mint scarf, leaving a big round violet blotch.',
      'Benny gasped softly. Bobo froze, his monkey eyes wide with shock. "Oh no! Benny, I am so, so sorry! I didn’t mean for the top to bounce near your scarf!" Bobo whispered, grabbing a dry leaf to dab at the spot.',
      'Benny pulled his scarf away quickly and turned around, hugging his knees. "Leave it alone, Bobo," Benny muttered quietly. Even though Bobo had apologized right away, a stormy grumpy cloud settled inside Benny’s chest.',
      'Pinky hopped over with a small bowl of clear pond water and gentle soapwort leaves. "Accidents feel super frustrating, Benny," Pinky murmured kindly. "Bobo truly feels awful and wants to help wash it out. Holding onto anger keeps both hearts sad."',
      'Benny looked back at Bobo, who was quietly holding a fresh towel and waiting anxiously. Benny’s tight shoulders softened. "Okay, Bobo," Benny sighed gently. "I know it was an accident. I forgive you—let’s wash it together."',
      'The violet spot faded into a soft pastel star shape—and Benny smiled! "Look, now my scarf has a lucky berry star!" Both friends laughed happily and chanted: "Forgive a pal and wash the frown, kindness turns the grumps around!"'
    ],
    repeatPhrase: 'Forgive a pal and wash the frown, kindness turns the grumps around!',
    moralBox: 'Forgiving a friend who apologizes for an accident lifts heavy grumpy feelings and turns mistakes into fresh smiles.',
    parentQuestion: 'When someone accidentally messes up something of yours and says sorry, what helps you let go of grumpy feelings?',
    goodnightEnding: 'Wrapped cozy in his clean mint scarf—now sporting one tiny lucky lavender star—Benny drifted gently into peaceful dreams. Goodnight, forgiving Benny. Goodnight, sweet dreamer.'
  },
  {
    id: 'bedtime-stars-for-whispering-woods',
    number: 25,
    title: 'Bedtime Stars for Whispering Woods',
    moral: 'Good Habits',
    secondaryMorals: ['Listening', 'Gratitude'],
    ageRange: 'Ages 3-5',
    minAge: 3,
    maxAge: 5,
    readTime: '5 min',
    goodFor: 'Kids winding down for sleep',
    characterId: 'tuki',
    coverBg: '#1E2A5A',
    coverAccent: '#FFC94D',
    sceneMotif: 'stars',
    summary:
      'As the crescent moon rises over Whispering Woods, Tuki checks on Bobo, Pinky, Freddy, and Benny to see how gentle bedtime habits help everyone drift peacefully to sleep.',
    paragraphs: [
      'A silver crescent moon floated calmly above Whispering Woods, sprinkling soft sleepy stardust across every treehouse and burrow. Tuki the toucan lit his tiny golden lantern and fluttered softly on his evening goodnight round.',
      'First, Tuki peeked past Bobo’s branch window. Earlier, Bobo wanted to keep bouncing balls until midnight! Now his toys sat neatly inside the wooden toybox, his teeth sparkled freshly brushed, and Mummy Monkey was smoothing his soft blue blanket.',
      'Next, Tuki glided down past Pinky’s cozy garden burrow. Pinky had hung up her straw hat with the pink ribbon, slipped into soft pajamas, and was setting out her tiny star night-light with three calm belly breaths.',
      'Over by Silver Pond, Freddy the green frog gave one last quiet little yawn on his wide lily pad, rinsed his webbed toes in cool water, and whispered a happy thank-you for his fun frog jumps today.',
      'Up in the mossy willow boughs, Benny the baby sloth tucked his green scarf snug beneath his chin, listened peacefully as Papa Sloth read two gentle pages, and rested his heavy eyes.',
      'Tuki fluttered quietly back to his own cozy lantern branch. Before tucking his colorful wings in for the night, he smiled down at the calm, resting forest.',
      'All five friends knew the secret to restful dreams: tidy toys, clean teeth, warm hugs, thankful whispers, and slow sleepy breaths! Softly on the night breeze echoed their lullaby: "Tidy, brush, breathe slow and deep, starry skies bring peaceful sleep!"'
    ],
    repeatPhrase: 'Tidy, brush, breathe slow and deep, starry skies bring peaceful sleep!',
    moralBox: 'Calm bedtime habits—putting away toys, brushing teeth, breathing slowly, and saying thank you—help our bodies and minds rest soundly.',
    parentQuestion: 'Which cozy bedtime habit helped your body feel calmest tonight before closing your eyes?',
    goodnightEnding: 'The silver moon smiled brightly over Bobo, Pinky, Freddy, Benny, and wise Tuki as Whispering Woods grew quiet and still. Goodnight, dear friends. Goodnight, sweet little one.'
  }
];
