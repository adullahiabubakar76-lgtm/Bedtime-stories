import { Story } from './stories';
import { STORY_EXERCISES_BATCH_2 } from './storyExercisesBatch2';
import { STORY_EXERCISES_BATCH_3 } from './storyExercisesBatch3';
import { STORY_EXERCISES_BATCH_4 } from './storyExercisesBatch4';

export interface StoryQuizQuestion {
  question: string;
  options: string[];
  correctIndex: number;
  encouragement: string;
}

export interface StoryExercises {
  quiz: StoryQuizQuestion[];
  activeMoveTitle: string;
  activeMovePrompt: string;
  kindnessMission: string[];
}

export const STORY_EXERCISES: Record<string, StoryExercises> = {
  'bobo-learns-to-share-his-bananas': {
    quiz: [
      {
        question: 'How many yellow bananas did Bobo find in the jungle?',
        options: ['Two bananas', 'Six bananas', 'Ten bananas'],
        correctIndex: 1,
        encouragement: 'Yes! Bobo counted one, two, three, four, five, six bananas!',
      },
      {
        question: 'Who kindly shared a sweet strawberry with Bobo behind the tree?',
        options: ['Pinky the bunny', 'A sleepy squirrel', 'Tuki the toucan'],
        correctIndex: 0,
        encouragement: 'Right! Sweet Pinky shared her strawberry even after Bobo hid the bananas.',
      },
    ],
    activeMoveTitle: 'Banana Sharing Dance',
    activeMovePrompt:
      'Hold up 6 fingers like Bobo’s 6 bananas! Pretend to pass one yummy banana to everyone in the room and do Benny’s slow, happy dance together.',
    kindnessMission: [
      'Share one snack or favorite toy with a sibling or friend tomorrow.',
      'Say "Sharing makes hearts happy!" with a big smile before sleep.',
    ],
  },
  'pinky-says-sorry': {
    quiz: [
      {
        question: 'Whose tall block tower did Pinky bump into while hopping fast?',
        options: ['Freddy’s lily pad', 'Bobo’s block tower', 'Tuki’s nest'],
        correctIndex: 1,
        encouragement: 'Yes! Bobo had stacked five blocks under the tree when Pinky crashed into them.',
      },
      {
        question: 'How many blocks did Pinky and Bobo stack together in their new tower?',
        options: ['Two blocks', 'Six blocks', 'Ten blocks'],
        correctIndex: 1,
        encouragement: 'Right! One, two, three, four, five, six blocks—even taller than before!',
      },
    ],
    activeMoveTitle: 'Build & Say Sorry Tower',
    activeMovePrompt:
      'Stack 6 soft pillows or blocks together with someone, gently knock one over by "accident", and practice saying: "I am sorry! Can I help you build it again?"',
    kindnessMission: [
      'When I hurt someone or make a mistake tomorrow, say "I am sorry" right away.',
      'Whisper "Sorry is a magic word!" and offer helping hands.',
    ],
  },
  'freddy-tells-the-truth': {
    quiz: [
      {
        question: 'How did mud get onto Tuki’s painted storybook?',
        options: ['A big wind blew it', 'Freddy did a giant pond belly-flop', 'Benny dropped juice'],
        correctIndex: 1,
        encouragement: 'Correct! Freddy splashed pond water during his giant jump.',
      },
      {
        question: 'How did Freddy feel after telling Tuki the truth?',
        options: ['Light and proud inside', 'Sleepy and angry', 'Cold and bored'],
        correctIndex: 0,
        encouragement: 'Yes! Telling the truth lifted that heavy pebble right out of Freddy’s tummy.',
      },
    ],
    activeMoveTitle: 'Gentle Frog Hop',
    activeMovePrompt:
      'Do 3 soft, quiet frog hops on your rug (no giant splashes!), then stand tall and say, "Honest words feel light and right!"',
    kindnessMission: [
      'Tell the truth right away tomorrow even if I make a small mistake.',
      'Help wipe or clean up any mess I make.',
    ],
  },
  'benny-never-gives-up': {
    quiz: [
      {
        question: 'What sweet fruit did the friends spot high up in the big tree?',
        options: ['A big yellow mango', 'A purple plum', 'A red apple'],
        correctIndex: 0,
        encouragement: 'Yes! One big, sweet, yellow mango was hanging high up in the tree!',
      },
      {
        question: 'How did Benny finally reach the mango when Bobo, Pinky, and Freddy gave up?',
        options: ['He used a ladder', 'He kept climbing slowly, one step at a time', 'He asked a giraffe'],
        correctIndex: 1,
        encouragement: 'Right! Benny whispered "One more step" and never gave up—and then shared the mango!',
      },
    ],
    activeMoveTitle: 'Slow-Motion Mango Tree Climb',
    activeMovePrompt:
      'Lift one pretend climbing hand up high, then the other hand, super slowly—climb, climb, climb—whispering "One more step!" until you pretend to pick the big sweet mango!',
    kindnessMission: [
      'When something feels hard tomorrow, take one small step instead of saying "I give up."',
      'Smile and say "I am slow, but I never give up!" and share something sweet with a friend.',
    ],
  },
  'bobo-listens-to-mummy': {
    quiz: [
      {
        question: 'Why did Pinky stay dry and warm in the rain?',
        options: ['She listened to her mummy and used her big leaf umbrella', 'She stayed swinging on a vine', 'She hid in a mud puddle'],
        correctIndex: 0,
        encouragement: 'Yes! Pinky listened to her mummy right away and stayed cozy and dry!',
      },
      {
        question: 'What did Bobo do the next day when Mummy asked him not to run near the hot soup?',
        options: ['He ran faster', 'He stopped and walked slowly', 'He climbed a tree'],
        correctIndex: 1,
        encouragement: 'Right! Bobo stopped, walked slowly, and felt so proud for listening!',
      },
    ],
    activeMoveTitle: 'Listening Ears Freeze & Slow Walk',
    activeMovePrompt:
      'Pretend to swing gently in place like Bobo, then FREEZE silently the instant a parent says "Listening ears!" and walk slowly to pretend to wash your hands!',
    kindnessMission: [
      'Listen to Mummy and Daddy right away tomorrow because they want to keep me safe.',
      'Wash my hands cleanly before eating and walk slowly near hot food.',
    ],
  },
  'pinky-is-kind-to-a-new-friend': {
    quiz: [
      {
        question: 'Who was the new baby elephant standing shyly by the tree?',
        options: ['Lulu with big ears', 'A sleepy squirrel', 'A noisy parrot'],
        correctIndex: 0,
        encouragement: 'Yes! Sweet Lulu was new at the jungle school and didn’t know anybody yet.',
      },
      {
        question: 'What did Pinky share with Lulu at lunch time?',
        options: ['Sweet strawberries', 'Bananas', 'Carrot soup'],
        correctIndex: 0,
        encouragement: 'Right! Pinky smiled, said hello, and shared her strawberries with Lulu!',
      },
    ],
    activeMoveTitle: 'Welcome Wave & Elephant Splash',
    activeMovePrompt:
      'Practice walking up warmly with a big smile, saying "Hello! What is your name?", and then wiggle one arm like Lulu’s trunk giving a playful water splash!',
    kindnessMission: [
      'Smile and say "Hello!" to someone new or standing alone tomorrow.',
      'Remember "Kindness makes new friends!" and share a snack or game.',
    ],
  },
  'benny-learns-to-wait': {
    quiz: [
      {
        question: 'What yummy treat was Mummy Sloth baking in the oven?',
        options: ['Chocolate cookies', 'Sweet banana bread', 'Apple pie'],
        correctIndex: 1,
        encouragement: 'Yes! Sweet golden banana bread that needed time to rise!',
      },
      {
        question: 'What did Pinky show Benny in a small cup to explain waiting?',
        options: ['A flower seed that grows slowly', 'A shiny pebble', 'A paper boat'],
        correctIndex: 0,
        encouragement: 'Right! Just like a flower seed, good things grow slowly and turn out beautiful.',
      },
    ],
    activeMoveTitle: 'Count 5 Stars & Set a Plate',
    activeMovePrompt:
      'Take one deep slow breath, count slowly up to five on your fingers ("1, 2, 3, 4, 5"), and pretend to set two plates gently on the table—just like Benny!',
    kindnessMission: [
      'When I have to wait tomorrow, take a deep breath and count to five slowly.',
      'Remember "Waiting makes good things better!" and help set the table.',
    ],
  },
  'pinky-is-brave-in-the-dark': {
    quiz: [
      {
        question: 'What was really making the big shadow on Pinky’s bedroom wall?',
        options: ['Her straw hat on the chair', 'A giant dragon', 'A rain cloud'],
        correctIndex: 0,
        encouragement: 'Yes! It was just Pinky’s favorite straw hat with the pink ribbon sitting on her chair!',
      },
      {
        question: 'What did Mummy give Pinky to glow softly beside her bed?',
        options: ['A flashlight balloon', 'A small star night-light', 'A toy drum'],
        correctIndex: 1,
        encouragement: 'Right! With her little star night-light and a deep breath, Pinky whispered "I am brave!"',
      },
    ],
    activeMoveTitle: 'Starlight Deep Breath & Brave Hug',
    activeMovePrompt:
      'Put both hands on your tummy, take a slow deep breath IN... and OUT... whisper "I am brave, even in the dark!", and hug your pillow or favorite soft toy cozy and tight!',
    kindnessMission: [
      'Take one calm deep breath and say "I am brave!" if something feels scary at bedtime.',
      'Remember that shadows in my bedroom are just familiar toys and clothes resting.',
    ],
  },
  'tuki-says-thank-you': {
    quiz: [
      {
        question: 'What did Mummy Toucan give Tuki for breakfast in the morning?',
        options: ['A bowl of sweet mango', 'A warm pancake', 'A bowl of berries'],
        correctIndex: 0,
        encouragement: 'Yes! Tuki ate his sweet mango fast and forgot to thank Mummy until later!',
      },
      {
        question: 'Who helped Tuki see why forgetting "thank you" made his friends’ hearts feel sad?',
        options: ['Bobo', 'Benny the baby sloth', 'Freddy'],
        correctIndex: 1,
        encouragement: 'Right! Calm Benny helped Tuki remember the magic words—and everyone cheered "Thank you makes hearts happy!"',
      },
    ],
    activeMoveTitle: 'Wing-Flap Thank-You Hug',
    activeMovePrompt:
      'Flap both arms like Tuki’s colorful wings flying to Mummy, Pinky, Bobo, and Freddy—then give someone in your room a big hug and say "Thank you makes hearts happy!"',
    kindnessMission: [
      'Say "Thank you!" right away whenever someone hands me food, a toy, or helps me.',
      'Tell a parent or teacher one specific thing I am thankful for before bedtime.',
    ],
  },
  'bobo-cleans-his-room': {
    quiz: [
      {
        question: 'What happened when Pinky hopped into Bobo’s messy room?',
        options: ['She tripped on a toy car', 'She found a banana pie', 'She fell asleep'],
        correctIndex: 0,
        encouragement: 'Yes! Pinky tripped on a toy car and Freddy slipped on a book until they cleaned up together!',
      },
      {
        question: 'What did Benny slowly put neatly onto Bobo’s bed?',
        options: ['The banana peels', 'The pillows', 'The toy cars'],
        correctIndex: 1,
        encouragement: 'Right! Slowly... slowly... done! Benny placed the pillows while Bobo, Pinky, and Freddy packed toys, books, and clothes!',
      },
    ],
    activeMoveTitle: '1-2-3 Pack-Up Game',
    activeMovePrompt:
      'Let’s play Freddy’s tidy-up game! Pick up 3 toys, books, or clothes around your room—1, 2, 3—and put them neatly in their cozy home, then shout "Clean room, happy heart!"',
    kindnessMission: [
      'Clean up my toys and books right after playtime tomorrow so everyone stays safe.',
      'Help a friend or family member pack up together as a fun game.',
    ],
  },
  'bobos-morning-stretch-and-hop': {
    quiz: [
      {
        question: 'What happened when Bobo skipped his morning warm-up stretches?',
        options: ['His legs felt stiff and he tumbled onto moss', 'He flew into a cloud', 'He won every race'],
        correctIndex: 0,
        encouragement: 'Right! Warming up gently helps bouncy legs move smoothly.',
      },
      {
        question: 'Which animal stretches did Freddy suggest?',
        options: ['Tall giraffe reach and sleepy snail curl', 'Sleeping rock', 'Sitting still'],
        correctIndex: 0,
        encouragement: 'Yes! Reaching tall like a giraffe woke up Bobo’s muscles!',
      },
    ],
    activeMoveTitle: 'Giraffe, Snail & Frog Warm-Up',
    activeMovePrompt:
      'Stretch arms super high like a giraffe, curl small like a cozy snail, then do 3 gentle frog hops right where you stand!',
    kindnessMission: [
      'Do 3 morning stretches right after getting out of bed tomorrow.',
      'Drink a refreshing cup of water after active playtime.',
    ],
  },
  'pinky-helps-the-garden-sprout': {
    quiz: [
      {
        question: 'Why did Pinky walk away from the garden patch at first?',
        options: ['The big watering can felt too heavy for her', 'She didn’t like carrots', 'It started snowing'],
        correctIndex: 0,
        encouragement: 'Yes! She thought small paws couldn’t help with heavy gardening.',
      },
      {
        question: 'What special jobs were Pinky’s small paws best at?',
        options: ['Pulling tiny weeds and watering baby sprouts with a teacup', 'Driving a tractor', 'Climbing the tallest oak'],
        correctIndex: 0,
        encouragement: 'Spot on! Little paws are amazing garden helpers!',
      },
    ],
    activeMoveTitle: 'Garden Sprout Stretch',
    activeMovePrompt:
      'Crouch down tiny like a buried carrot seed, then slowly wiggle and grow tall toward the sunshine as if someone watered you!',
    kindnessMission: [
      'Offer to do one helper chore at home or school tomorrow.',
      'Notice how my small hands can make a big difference.',
    ],
  },
  'freddys-rainy-day-dance-party': {
    quiz: [
      {
        question: 'What game were the friends playing inside during the rain?',
        options: ['Freeze-Dance Party', 'Hide and Seek', 'Checkers'],
        correctIndex: 0,
        encouragement: 'Yes! Spin like leaves and freeze like silly statues!',
      },
      {
        question: 'What helped bring the music back after Bobo’s clumsy slip?',
        options: ['Freddy chose forgiveness and they mended the tambourine', 'Everyone went home', 'They hid the drum'],
        correctIndex: 0,
        encouragement: 'Right! Forgiveness fixed the hurt feelings AND the tambourine.',
      },
    ],
    activeMoveTitle: '15-Second Rainy Freeze Dance',
    activeMovePrompt:
      'Wiggle your shoulders and stomp quietly like raindrops for 5 seconds, then FREEZE in your funniest smiling statue pose!',
    kindnessMission: [
      'Forgive a friend quickly if they bump or drop something by mistake.',
      'Keep indoor active games safe and friendly for everyone.',
    ],
  },
  'tukis-nature-treasure-walk': {
    quiz: [
      {
        question: 'What special shape was the pebble Tuki’s map led them to?',
        options: ['A heart-shaped pebble', 'A square brick', 'A purple shell'],
        correctIndex: 0,
        encouragement: 'Yes! A sparkling heart-shaped pebble by Pebble Brook.',
      },
      {
        question: 'Why did Bobo tumble into the mud off the trail?',
        options: ['He zoomed ahead without listening to Tuki’s trail rule', 'Benny pushed him', 'A frog tripped him'],
        correctIndex: 0,
        encouragement: 'Right! Listening and staying with the group keeps outdoor adventures safe.',
      },
    ],
    activeMoveTitle: 'Explorer Trail Steps',
    activeMovePrompt:
      'Pretend to step carefully over 3 imaginary mossy logs, look left and right like Tuki with his compass, and give a thumbs-up!',
    kindnessMission: [
      'Stay close to my grown-ups on every walk outside.',
      'Spot 3 colorful things in nature on my next walk.',
    ],
  },
  'benny-rides-the-wooden-scooter': {
    quiz: [
      {
        question: 'What happened on Benny’s very first push on the scooter?',
        options: ['It wobbled and tipped onto the soft grass', 'He won a gold medal', 'He rode up a tree'],
        correctIndex: 0,
        encouragement: 'Yes! First tries are often wobbly—and that’s totally okay!',
      },
      {
        question: 'Who jogged right beside Benny to encourage him?',
        options: ['Pinky the bunny', 'A sleepy owl', 'Nobody'],
        correctIndex: 0,
        encouragement: 'Right! Pinky’s kind encouragement helped Benny find his balance.',
      },
    ],
    activeMoveTitle: 'One-Foot Flamingo Balance',
    activeMovePrompt:
      'Stand safely beside a chair or parent’s hand and balance gently on one foot while counting to 5, then switch feet!',
    kindnessMission: [
      'Keep practicing an active skill even if my first try feels wobbly.',
      'Encourage a friend when they are learning something new.',
    ],
  },
  'bobo-and-friends-build-a-leaf-fort': {
    quiz: [
      {
        question: 'Why did Bobo’s first solo twig fort keep flopping down?',
        options: ['He tried to build alone without letting friends help', 'Rain washed it away', 'Tuki sat on it'],
        correctIndex: 0,
        encouragement: 'Correct! Big cozy forts work much better with teamwork.',
      },
      {
        question: 'What did all five friends do inside the finished Leaf Fort?',
        options: ['Sipped warm apple tea and chanted together', 'Went swimming', 'Played solo'],
        correctIndex: 0,
        encouragement: 'Yes! Shared sticks made a cozy castle for everyone.',
      },
    ],
    activeMoveTitle: 'Team Fort Builders',
    activeMovePrompt:
      'Arch both arms overhead with a partner (or stuffed friend) like a strong doorway roof, and say "Teamwork makes the fort stand tall!"',
    kindnessMission: [
      'Include everyone when building blocks, puzzles, or forts tomorrow.',
      'Share the best pieces instead of keeping them all for myself.',
    ],
  },
  'freddy-says-sorry-for-the-mud-splash': {
    quiz: [
      {
        question: 'What did Freddy accidentally splash onto Pinky’s pretty straw hat?',
        options: ['Muddy puddle water', 'Blueberry juice', 'Yellow paint'],
        correctIndex: 0,
        encouragement: 'Yes! Freddy jumped without looking and splashed mud right onto Pinky’s coral ribbon.',
      },
      {
        question: 'How did Freddy make things right after saying sorry?',
        options: ['He helped wash Pinky’s hat clean by the brook', 'He jumped in another puddle', 'He ran inside'],
        correctIndex: 0,
        encouragement: 'Right! Saying sorry and helping clean up brought Pinky’s big smile back!',
      },
    ],
    activeMoveTitle: 'Tiptoe & Gentle Rinse',
    activeMovePrompt:
      'Practice taking 4 quiet, gentle tiptoes across the room without splashing—then pretend to gently wash a friend’s hat sparkling clean!',
    kindnessMission: [
      'Look carefully around me before jumping or running fast tomorrow.',
      'Say sorry gently and help fix any mess if I bump someone by mistake.',
    ],
  },
  'bobo-tells-the-truth-about-the-broken-kite': {
    quiz: [
      {
        question: 'Where did Tuki’s blue star kite get torn?',
        options: ['In a thorny mango branch', 'Inside a bucket of water', 'Under a pillow'],
        correctIndex: 0,
        encouragement: 'Yes! The breeze lifted the kite into the mango tree while Bobo held it early.',
      },
      {
        question: 'What happened after Bobo told Tuki the honest truth?',
        options: ['They patched the kite together with a golden leaf and flew it high', 'Tuki threw the kite away', 'Nobody played anymore'],
        correctIndex: 0,
        encouragement: 'Right! Honesty let everyone forgive, fix the wing, and watch it soar!',
      },
    ],
    activeMoveTitle: 'Soaring Star Kite Stretch',
    activeMovePrompt:
      'Hold an imaginary kite string with both hands, sway gently side to side like a peaceful sky breeze, and say "Honest hearts shine strong and bright!"',
    kindnessMission: [
      'Tell the truth bravely tomorrow even when I feel worried about a mistake.',
      'Ask how I can help mend or fix something if it breaks by accident.',
    ],
  },
  'tuki-shares-his-cozy-umbrella': {
    quiz: [
      {
        question: 'Who did Tuki find shivering under a dripping mushroom?',
        options: ['Pip, Miso, and Dot', 'Three giant bears', 'Bobo and Freddy'],
        correctIndex: 0,
        encouragement: 'Yes! Tiny Pip the ladybug, Miso the mouse, and Dot the caterpillar needed shelter!',
      },
      {
        question: 'How did Tuki feel when he lowered his leaf umbrella to share?',
        options: ['Warm and happy inside his chest', 'Grumpy and cold', 'Sleepy and bored'],
        correctIndex: 0,
        encouragement: 'Right! Making space for little neighbors made Tuki’s heart glow like sunshine!',
      },
    ],
    activeMoveTitle: 'Big Wing Umbrella Shelter',
    activeMovePrompt:
      'Stretch both arms wide overhead like Tuki’s banana-leaf umbrella and invite someone next to you to step underneath for a cozy hug!',
    kindnessMission: [
      'Look for someone who needs a spot, a seat, or a little help tomorrow.',
      'Share space kindly even when my cozy spot feels small.',
    ],
  },
  'freddy-waits-for-his-turn': {
    quiz: [
      {
        question: 'Why did Freddy and Pinky tumble into the fern bush?',
        options: ['Freddy slid down without waiting for Pinky to clear the bottom', 'The slide broke', 'Rain pushed them'],
        correctIndex: 0,
        encouragement: 'Yes! Waiting until the slide is clear keeps playground play safe and fun!',
      },
      {
        question: 'What did Freddy do while waiting calmly at the back of the line?',
        options: ['Counted five sunny clouds on his fingers', 'Hopped over Benny again', 'Went to sleep'],
        correctIndex: 0,
        encouragement: 'Right! Counting five clouds helped Freddy wait his turn happily!',
      },
    ],
    activeMoveTitle: 'Count 5 Clouds & Safe Slide',
    activeMovePrompt:
      'Stand calmly in place, count 1-2-3-4-5 slowly on your fingers while waiting patiently, then do one smooth, gentle whoosh slide with your arms!',
    kindnessMission: [
      'Wait patiently in line without pushing or cutting ahead tomorrow.',
      'Play a quiet counting game whenever waiting feels tricky.',
    ],
  },
  'benny-is-brave-at-the-meadow-campout': {
    quiz: [
      {
        question: 'Why did Benny feel nervous inside the campout tent at night?',
        options: ['He missed his home pillow and heard unfamiliar night sounds', 'He lost his lunchbox', 'It was too bright'],
        correctIndex: 0,
        encouragement: 'Yes! New places can feel unfamiliar at bedtime—even for brave pals!',
      },
      {
        question: 'What comforted Benny during the meadow campout?',
        options: ['His soft mint scarf from home, slow breaths, and fireflies', 'Running all the way back home', 'Hiding under the mat'],
        correctIndex: 0,
        encouragement: 'Right! Slow deep breaths and a cozy comfort from home helped Benny feel safe!',
      },
    ],
    activeMoveTitle: 'Firefly Tent Breath',
    activeMovePrompt:
      'Hold your favorite cozy blanket or pillow tight, breathe IN for 3 seconds like watching glowing fireflies, and breathe OUT slowly!',
    kindnessMission: [
      'Take 3 slow breaths whenever I try something brand new tomorrow.',
      'Help a friend feel welcome and safe if they look shy in a new place.',
    ],
  },
  'pinky-notices-everyday-blessings': {
    quiz: [
      {
        question: 'Why couldn’t the friends hold the berry festival outside in the meadow?',
        options: ['Gentle rain made the meadow soggy', 'The berries disappeared', 'Snow covered the grass'],
        correctIndex: 0,
        encouragement: 'Yes! Rain kept everyone cozy indoors—and turned into a surprise indoor picnic!',
      },
      {
        question: 'What did Pinky thank the rain for during her Thankful Treasure Hunt?',
        options: ['Watering her thirsty garden seeds', 'Making mud puddles', 'Washing her hat'],
        correctIndex: 0,
        encouragement: 'Right! Rain helps flowers grow while cozy slippers keep toes warm inside!',
      },
    ],
    activeMoveTitle: '3-Finger Thankful Treasure Hunt',
    activeMovePrompt:
      'Point gently to 3 cozy things right in your bedroom (like your warm blanket, pillow, or favorite book) and say "Thank you!" for each one!',
    kindnessMission: [
      'Notice 3 small everyday gifts tomorrow—even if outdoor plans change.',
      'Say thank you to the person who made my meal or tucked me into bed.',
    ],
  },
  'tuki-helps-sammy-find-his-nest': {
    quiz: [
      {
        question: 'Why was little Sammy Squirrel crying near the cedar trunk?',
        options: ['He chased an acorn and lost his way back to his oak nest', 'He dropped his umbrella', 'He stubbed his toe'],
        correctIndex: 0,
        encouragement: 'Yes! Sammy wandered too far down the hill and didn’t recognize the trees.',
      },
      {
        question: 'How did Tuki use his special gift to help Sammy?',
        options: ['He flew high above the trees to spot Sammy’s oak home', 'He gave Sammy a map', 'He dug a tunnel'],
        correctIndex: 0,
        encouragement: 'Right! Tuki paused his sky tricks to guide Sammy safely home to Mama Squirrel!',
      },
    ],
    activeMoveTitle: 'Scout Wings & Stepping Stones',
    activeMovePrompt:
      'Shade your eyes with one hand like Tuki spotting the oak tree, then take 4 steady steps across imaginary mossy stones to bring Sammy home!',
    kindnessMission: [
      'Pause what I am doing to help someone who looks stuck or lost tomorrow.',
      'Use my own special strengths to cheer up a friend or sibling.',
    ],
  },
  'benny-forgives-a-paint-mistake': {
    quiz: [
      {
        question: 'How did purple berry paint end up on Benny’s mint green scarf?',
        options: ['Bobo’s spinning top bumped the paint bowl by accident', 'Benny dropped it on purpose', 'Freddy splashed pond water'],
        correctIndex: 0,
        encouragement: 'Yes! Bobo didn’t mean to spill the paint and apologized right away.',
      },
      {
        question: 'What did the faded purple spot look like after Benny forgave Bobo and washed it?',
        options: ['A soft lucky lavender star', 'A giant green apple', 'A muddy footprint'],
        correctIndex: 0,
        encouragement: 'Right! Forgiveness cleared the grumpy clouds and turned a mistake into a lucky star!',
      },
    ],
    activeMoveTitle: 'Shake Away the Grumpy Cloud',
    activeMovePrompt:
      'Make a playful grumpy face for 2 seconds, then shake your arms gently like washing away grumpy clouds and beam your brightest smile!',
    kindnessMission: [
      'Forgive kindly when someone makes an honest accident and says sorry.',
      'Offer to help clean up together when something spills.',
    ],
  },
  'bedtime-stars-for-whispering-woods': {
    quiz: [
      {
        question: 'What did Bobo do before climbing into his cozy bed?',
        options: ['Put his toys neatly away and brushed his teeth', 'Bounced his ball until midnight', 'Went swimming'],
        correctIndex: 0,
        encouragement: 'Yes! Tidying toys and brushing teeth got Bobo ready for peaceful sleep!',
      },
      {
        question: 'How did Pinky calm her mind beside her star night-light?',
        options: ['Took three calm belly breaths', 'Hopped around her burrow', 'Ate six bananas'],
        correctIndex: 0,
        encouragement: 'Right! Tidy toys, clean teeth, warm hugs, and slow breaths bring sweet dreams!',
      },
    ],
    activeMoveTitle: 'Starry Sleepy Belly Breaths',
    activeMovePrompt:
      'Lie back cozy on your pillow, place one gentle hand on your tummy, and take 3 super-slow starry breaths—in gently, out softly!',
    kindnessMission: [
      'Follow my cozy bedtime routine calmly tonight (toys away, teeth brushed, warm hug).',
      'Whisper one thankful thought before closing my eyes to sleep.',
    ],
  },
  'pinky-shares-her-painted-pebbles': {
    quiz: [
      {
        question: 'What did Pinky paint onto her five smooth river pebbles?',
        options: ['Bright pink hearts and yellow stars', 'Green stripes', 'Purple numbers'],
        correctIndex: 0,
        encouragement: 'Yes! Pinky painted shiny hearts and stars—and they looked magical when shared!',
      },
      {
        question: 'Where did all the friends place Pinky’s pebbles together?',
        options: ['Around their sunny picnic ring between the daisies', 'Inside a dark cave', 'At the bottom of the pond'],
        correctIndex: 0,
        encouragement: 'Right! Sharing her sparkle stones made everyone’s picnic ring shine!',
      },
    ],
    activeMoveTitle: 'Picnic Circle Pebble Dance',
    activeMovePrompt:
      'Walk smoothly around a cozy rug or pillow circle placing 5 pretend sparkle pebbles gently down—1, 2, 3, 4, 5—and smile big!',
    kindnessMission: [
      'Share one special toy, sticker, or craft supply with someone tomorrow.',
      'Remember "Treasures shine twice as bright when shared in sunny light!"',
    ],
  },
  'freddy-listens-by-the-moonlit-pond': {
    quiz: [
      {
        question: 'Why did Pinky and Benny stop sharing at Twilight Story Circle?',
        options: ['Freddy kept interrupting before they could finish speaking', 'It started snowing', 'A bear arrived'],
        correctIndex: 0,
        encouragement: 'Yes! Listening quietly lets every friend have a happy turn to speak.',
      },
      {
        question: 'What secret sound did Freddy hear once he stayed calm and listened?',
        options: ['A soft owl lullaby echoing across the water', 'A loud trumpet', 'A barking dog'],
        correctIndex: 0,
        encouragement: 'Right! Listening ears caught Pinky’s story, Benny’s clouds, AND the owl lullaby!',
      },
    ],
    activeMoveTitle: 'Owl Listening Ears Freeze',
    activeMovePrompt:
      'Cup both hands gently behind your ears like big listening owl ears, stay super quiet for 5 seconds, and whisper the quietest sound you hear!',
    kindnessMission: [
      'Wait until my friend or parent finishes speaking before it is my turn tomorrow.',
      'Use calm listening ears at story time or mealtime.',
    ],
  },
  'bobo-tries-to-jump-rope': {
    quiz: [
      {
        question: 'What did Benny tell Bobo to listen for before jumping the vine rope?',
        options: ['The steady tap sound of the rope on the grass', 'Thunder in the sky', 'A whistle'],
        correctIndex: 0,
        encouragement: 'Yes! Listening to Tuki’s "Tap... hop!" beat helped Bobo find the rhythm!',
      },
      {
        question: 'How many bouncy jumps in a row did Bobo finish after not giving up?',
        options: ['Ten jumps in a row', 'Zero jumps', 'One jump'],
        correctIndex: 0,
        encouragement: 'Right! One through ten—all because Bobo didn’t quit after two tangles!',
      },
    ],
    activeMoveTitle: 'Tap-Hop Rhythm Jumps',
    activeMovePrompt:
      'Clap a slow steady "Tap... hop!" beat with your hands, or do 5 soft, quiet springy jumps in place like Bobo mastering the rope!',
    kindnessMission: [
      'Try one more time calmly if I stumble or make a mistake in a game tomorrow.',
      'Cheer loudly for a friend who is practicing something tricky.',
    ],
  },
  'benny-helps-milo-carry-his-berries': {
    quiz: [
      {
        question: 'What spilled out of Milo Hedgehog’s basket on Steep Acorn Path?',
        options: ['Plump wild blueberries for Mama’s muffins', 'Yellow bananas', 'Painted blocks'],
        correctIndex: 0,
        encouragement: 'Yes! Milo tripped on a round stone and blueberries rolled everywhere!',
      },
      {
        question: 'What did Benny do with his red plum snack before helping Milo?',
        options: ['Tucked it inside his mint scarf pocket so both paws could help', 'Threw it away', 'Ate it while watching Milo'],
        correctIndex: 0,
        encouragement: 'Right! Gentle Benny paused his snack and turned berry-picking into teamwork!',
      },
    ],
    activeMoveTitle: 'Helpful Berry Pickup Stretch',
    activeMovePrompt:
      'Pretend to bend down gently, scoop 5 imaginary rolling blueberries with both hands, and drop them safely into a friend’s basket!',
    kindnessMission: [
      'Help pick something up right away tomorrow if someone drops their things.',
      'Pause what I am doing for 1 minute to lend a friendly hand.',
    ],
  },
  'bobo-and-pinkys-lantern-walk': {
    quiz: [
      {
        question: 'Why was baby owl Pippa standing alone beneath the fern leaf?',
        options: ['Her paper lantern blew out and the dusk path felt dark in the back', 'She didn’t like apple cider', 'She lost her hat'],
        correctIndex: 0,
        encouragement: 'Yes! Pippa felt shy and worried until Bobo and Pinky slowed down to help!',
      },
      {
        question: 'How did Bobo and Pinky help Pippa enjoy the Lantern Walk?',
        options: ['Lit her lantern warmly and walked side by side beside her', 'Ran ahead to the cider cups', 'Told her to fly home'],
        correctIndex: 0,
        encouragement: 'Right! Walking side by side and sharing light made the finish celebration even sweeter!',
      },
    ],
    activeMoveTitle: 'Slow Side-by-Side Lantern March',
    activeMovePrompt:
      'Hold both hands softly as if carrying a glowing golden lantern, take 6 calm, gentle walking steps across the room beside someone you love, and smile!',
    kindnessMission: [
      'Slow down tomorrow so nobody gets left behind during playtime or walks.',
      'Invite someone shy to walk, sit, or play right beside me.',
    ],
  },
  'tuki-says-sorry-for-loud-singing': {
    quiz: [
      {
        question: 'Why did Tuki stop singing loudly outside Benny’s willow window?',
        options: ['He saw sleepy Benny waking up tired and realized he startled him', 'He lost his voice', 'It started raining'],
        correctIndex: 0,
        encouragement: 'Yes! Tuki noticed Benny needed rest, said sorry, and switched to a soft whisper!',
      },
      {
        question: 'What did Tuki hum at the end to help Benny feel cozy?',
        options: ['A whisper-quiet lullaby softer than falling leaves', 'A loud drumbeat', 'Nothing at all'],
        correctIndex: 0,
        encouragement: 'Right! Soft indoor voices show thoughtful care when friends are resting!',
      },
    ],
    activeMoveTitle: 'Loud Roar to Mouse Whisper',
    activeMovePrompt:
      'Stretch wide and whisper-hum a sleepy bird tune super softly—so quiet even a sleeping butterfly wouldn’t wake up!',
    kindnessMission: [
      'Use my calm indoor voice tomorrow whenever someone is resting, reading, or sleeping.',
      'Say sorry gently if my noise startles someone by mistake.',
    ],
  },
  'pinky-tells-the-truth-about-the-berry-pie': {
    quiz: [
      {
        question: 'What left a purple clue right on Pinky’s white cheek?',
        options: ['Tasting Mummy Bunny’s cooling blackberry pie early', 'Painting pebbles', 'Picking flowers'],
        correctIndex: 0,
        encouragement: 'Yes! Pinky hid her paw at first, then told Mummy the honest truth!',
      },
      {
        question: 'What did Mummy Bunny do after Pinky confessed honestly?',
        options: ['Gave her a warm bunny hug and handed her a washcloth', 'Threw the pie away', 'Sent her outside'],
        correctIndex: 0,
        encouragement: 'Right! Telling the truth lifted that prickly knot right out of Pinky’s heart!',
      },
    ],
    activeMoveTitle: 'Brave Truth Heart-Hug',
    activeMovePrompt:
      'Shake out any nervous tummy wiggles with a gentle wiggle dance, then give yourself or a grown-up a big honest hug!',
    kindnessMission: [
      'Tell the truth bravely right away tomorrow even if I sneak or spill something.',
      'Wait patiently when grown-ups ask us not to touch hot food yet.',
    ],
  },
  'bobo-waits-for-the-moonflower': {
    quiz: [
      {
        question: 'When does a silvery Moonflower open its glowing petals?',
        options: ['At twilight when the evening stars peek out', 'Right at breakfast', 'Only underground'],
        correctIndex: 0,
        encouragement: 'Yes! Trying to pry buds early can hurt them—waiting until twilight brings the magic!',
      },
      {
        question: 'How did Bobo pass the afternoon happily while waiting?',
        options: ['Watered the roots, counted dragonflies, and made daisy bracelets with Pinky', 'Stared angrily at the pot', 'Picked all the leaves'],
        correctIndex: 0,
        encouragement: 'Right! Quiet joyful activities make waiting feel easy and peaceful!',
      },
    ],
    activeMoveTitle: 'Slow Blooming Moonflower',
    activeMovePrompt:
      'Curl both hands tightly closed like a sleepy flower bud, breathe slowly 1-2-3, then gently open your fingers wide like a blooming moonflower!',
    kindnessMission: [
      'Pick a calm game or craft next time I have to wait for something special.',
      'Be gentle with plants, flowers, and living things around me.',
    ],
  },
  'freddy-is-brave-at-swimming-lessons': {
    quiz: [
      {
        question: 'Why did Freddy grip the grassy bank at Clear Creek?',
        options: ['He felt nervous floating out toward the deep lily-pad buoy', 'The water was frozen', 'He forgot his goggles'],
        correctIndex: 0,
        encouragement: 'Yes! Deep water felt scary at first, and Papa Frog stayed right beside him!',
      },
      {
        question: 'What helped Freddy swim all the way out to the buoy?',
        options: ['Slow belly breaths and calm steady kicks one stroke at a time', 'Closing his eyes and jumping wildly', 'Staying on shore'],
        correctIndex: 0,
        encouragement: 'Right! Calm breaths and steady practice turn wobbly nerves into proud courage!',
      },
    ],
    activeMoveTitle: 'Dry-Land Frog Floats & Kicks',
    activeMovePrompt:
      'Sit safely on the bed or rug, blow 3 soft imaginary pond bubbles, and do 6 gentle slow flutter kicks with your legs!',
    kindnessMission: [
      'Listen closely to my teacher or parent when learning a new active skill.',
      'Take one calm deep breath before trying something that feels unfamiliar.',
    ],
  },
  'benny-thanks-the-acorn-jar': {
    quiz: [
      {
        question: 'Why did Benny feel glum at bedtime?',
        options: ['His favorite striped marble pebble rolled into a burrow', 'He lost his scarf', 'Dinner was cold'],
        correctIndex: 0,
        encouragement: 'Yes! Losing a favorite treasure felt frustrating until Mummy started the Thankful Acorn Jar!',
      },
      {
        question: 'What did each shiny golden acorn in the jar stand for?',
        options: ['One kind or joyful moment from Benny’s day', 'A snack for breakfast', 'A bedtime rule'],
        correctIndex: 0,
        encouragement: 'Right! Naming five good moments turned Benny’s bedtime blues into warm smiles!',
      },
    ],
    activeMoveTitle: '5-Acorn Bedtime Count',
    activeMovePrompt:
      'Pretend to drop 5 invisible golden acorns into a cozy jar—clink, clink, clink—naming one happy thing from today on each finger!',
    kindnessMission: [
      'Share at least two things I am thankful for before going to sleep tomorrow.',
      'Encourage a friend if they lose a toy or have a tough day.',
    ],
  },
  'pinky-finishes-the-starry-puzzle': {
    quiz: [
      {
        question: 'Why did Pinky want to quit her thirty-piece wooden puzzle?',
        options: ['The dark blue sky pieces all looked alike and felt confusing', 'Pieces were missing', 'Bobo hid the box'],
        correctIndex: 0,
        encouragement: 'Yes! Grabbing random middle pieces made the puzzle feel too big at first!',
      },
      {
        question: 'What smart trick helped Pinky finish all thirty pieces?',
        options: ['Sorting straight border edges and colors first, step by step', 'Forcing pieces together', 'Starting over tomorrow'],
        correctIndex: 0,
        encouragement: 'Right! Breaking big jobs into small tidy steps makes hard tasks click right together!',
      },
    ],
    activeMoveTitle: 'Puzzle Piece Stretch & Snap',
    activeMovePrompt:
      'Reach wide left and right like gathering border puzzle pieces, bring both hands cleanly together with a gentle clap—SNAP!—and beam proudly!',
    kindnessMission: [
      'Break tricky schoolwork or chores into smaller steps before giving up.',
      'Offer a helpful sorting tip if a friend feels stuck on a puzzle or game.',
    ],
  },
  'freddy-helps-build-the-duckling-bridge': {
    quiz: [
      {
        question: 'Who needed help crossing swirling Little Brook?',
        options: ['Five tiny yellow ducklings trying to reach Mama Duck', 'Three giant hippos', 'Tuki the toucan'],
        correctIndex: 0,
        encouragement: 'Yes! Rain made Little Brook too wide for the baby ducklings to cross alone!',
      },
      {
        question: 'How did Freddy and his pals get the ducklings safely across?',
        options: ['Formed a Helping Hands Relay to build a sturdy stepping-stone bridge', 'Told them to swim fast', 'Built a treehouse'],
        correctIndex: 0,
        encouragement: 'Right! Active teamwork built a safe dry crossing straight into Mama Duck’s hug!',
      },
    ],
    activeMoveTitle: 'Stepping-Stone Helper Relay',
    activeMovePrompt:
      'Take 5 careful imaginary stepping-stone steps across your bedroom rug—1, 2, 3, 4, 5—pretending to guide fluffy ducklings safely home!',
    kindnessMission: [
      'Look for someone smaller or younger who needs a helping hand tomorrow.',
      'Team up joyfully with friends or siblings to finish a big job faster.',
    ],
  },
  'tuki-forgives-the-pine-cone-spill': {
    quiz: [
      {
        question: 'What accidentally scattered Tuki’s autumn rainbow craft table?',
        options: ['Bobo’s tossed moss ball landed sideways on the table', 'A sneaky fox', 'Heavy snow'],
        correctIndex: 0,
        encouragement: 'Yes! Bobo aimed too close by mistake and felt awful right away.',
      },
      {
        question: 'What helped Tuki let go of his puffed-up angry feathers?',
        options: ['Forgiving Bobo and rebuilding the mobile together as friends', 'Throwing away the leaves', 'Leaving the meadow'],
        correctIndex: 0,
        encouragement: 'Right! Forgiveness turned a spilled mess into an even brighter rainbow mobile!',
      },
    ],
    activeMoveTitle: 'Smooth Feathers Calm-Down',
    activeMovePrompt:
      'Puff your shoulders up tight for 2 seconds like grumpy Tuki, then drop them softly down—smooth, calm, and smiling!',
    kindnessMission: [
      'Accept sincere apologies kindly when someone spills or bumps something by accident.',
      'Help rebuild or clean up together right away.',
    ],
  },
  'benny-brushes-his-teeth-before-bed': {
    quiz: [
      {
        question: 'Why did Papa Sloth remind Benny to brush before jumping into bed?',
        options: ['To gently brush away sticky honey sugar bugs from supper', 'To stay awake till midnight', 'To wash his scarf'],
        correctIndex: 0,
        encouragement: 'Yes! Brushing in gentle circles chases sticky sugar bugs safely away!',
      },
      {
        question: 'How did Benny’s mouth feel after his thirty-second Sparkle Song brush?',
        options: ['Fresh as morning clover with a bright sparkling grin', 'Sticky with honey', 'Sad and grumpy'],
        correctIndex: 0,
        encouragement: 'Right! Healthy bedtime habits make our smiles sparkle for sweet sleep!',
      },
    ],
    activeMoveTitle: '30-Second Circle Brush Dance',
    activeMovePrompt:
      'Hold an invisible mint toothbrush and trace gentle tiny circles in the air—left, right, top, bottom—for 10 cheerful seconds, then flash your biggest grin!',
    kindnessMission: [
      'Brush my teeth cheerfully tonight and tomorrow morning without fussing.',
      'Remind myself that healthy habits keep my body strong and cozy.',
    ],
  },
  'bobo-shares-the-sunny-swing': {
    quiz: [
      {
        question: 'Why did Pinky and Benny stop cheering beneath the oak swing?',
        options: ['Bobo kept swinging past twenty pushes without sharing a turn', 'The swing rope broke', 'Lunchtime ended'],
        correctIndex: 0,
        encouragement: 'Yes! Bobo noticed his friends looked left out and hopped off to share turns!',
      },
      {
        question: 'What did Bobo do right after hopping off the swing for Pinky?',
        options: ['Gave Pinky ten joyful sky-high pushes while Benny counted', 'Ran away to hide', 'Climbed the roof'],
        correctIndex: 0,
        encouragement: 'Right! Sharing turns and pushing each other doubled everyone’s giggles!',
      },
    ],
    activeMoveTitle: 'Count 10 Gentle Swing Pushes',
    activeMovePrompt:
      'Stand safely and do 10 smooth forward arm-pushes as if gently pushing Pinky high toward the sunny clouds—1 through 10—and bow politely to trade turns!',
    kindnessMission: [
      'Trade turns cheerfully on swings, slides, or favorite toys tomorrow.',
      'Offer to push or cheer on a friend while waiting my turn.',
    ],
  },
  'benny-listens-to-the-whispering-trail': {
    quiz: [
      {
        question: 'Why did Benny almost step onto the prickly left path?',
        options: ['He was humming loudly and missed Tuki’s trail tip', 'It was pitch black', 'Freddy pushed him'],
        correctIndex: 0,
        encouragement: 'Yes! Pausing his humming let Benny hear the crystal brook and help a little turtle too!',
      },
      {
        question: 'What gentle creature did Benny help once he used his quiet listening ears?',
        options: ['A lost baby turtle behind a fern', 'A sleepy bear', 'A giant owl'],
        correctIndex: 0,
        encouragement: 'Right! Quiet listening ears help us stay safe and notice others needing care!',
      },
    ],
    activeMoveTitle: 'Trail Sound Freeze & Step',
    activeMovePrompt:
      'Take 4 slow, whisper-quiet hiking steps across your room, FREEZE cleanly with both hands beside your ears, and listen for the softest sound nearby!',
    kindnessMission: [
      'Pause talking or humming right away when a grown-up gives directions tomorrow.',
      'Keep my ears open for anyone who might need a small helper.',
    ],
  },
  'pinky-waits-for-the-golden-paint': {
    quiz: [
      {
        question: 'What happened when Pinky tried tugging the golden paint jar before Bobo finished?',
        options: ['A gold droplet splashed onto her sleeve', 'The table disappeared', 'She won a prize'],
        correctIndex: 0,
        encouragement: 'Yes! Reaching impatiently caused a splash—and sky-blue clouds made waiting fun!',
      },
      {
        question: 'What did Benny suggest Pinky paint while waiting politely?',
        options: ['Fluffy sky-blue clouds above her green hill', 'Nothing at all', 'Black scribbles'],
        correctIndex: 0,
        encouragement: 'Right! Painting clouds kept art time calm until Bobo happily shared the gold!',
      },
    ],
    activeMoveTitle: 'Fluffy Cloud Brush Swirls',
    activeMovePrompt:
      'Swirl both arms softly in the air like painting 3 giant fluffy sky-blue clouds, wait 3 calm seconds, then tap pretend shimmering gold stars everywhere!',
    kindnessMission: [
      'Find a calm activity while waiting my turn with shared crayons or toys tomorrow.',
      'Keep hands to myself instead of tugging things from a friend’s workspace.',
    ],
  },
  'tuki-tells-the-truth-about-the-map': {
    quiz: [
      {
        question: 'How did Grandpa Owl’s raspberry map blow down into the cattails?',
        options: ['Tuki did a playful midair flip-flop and the map slipped in the breeze', 'Bobo hid it', 'Rain washed it away'],
        correctIndex: 0,
        encouragement: 'Yes! Telling the honest truth let Freddy and his pals turn it into a fun map-making rescue!',
      },
      {
        question: 'How did Tuki’s friends react when he confessed honestly?',
        options: ['They encouraged him and helped draw a fresh trail map together', 'They went home angry', 'They stayed silent'],
        correctIndex: 0,
        encouragement: 'Right! Honest words invite helpful friends right into the rescue!',
      },
    ],
    activeMoveTitle: 'Bird’s-Eye Map Lookout',
    activeMovePrompt:
      'Flap wide gently like Tuki scanning the sunny valley, shade your eyes to spot an imaginary raspberry patch, and trace a big happy map in the air!',
    kindnessMission: [
      'Tell the truth bravely tomorrow if I misplace or drop something borrowed.',
      'Offer a helpful idea when a friend loses something by accident.',
    ],
  },
  'bobo-is-brave-at-the-checkup': {
    quiz: [
      {
        question: 'What helped Bobo feel less jittery about Dr. Owl’s cold stethoscope?',
        options: ['Testing it gently on his stuffed banana-bear first', 'Running back down the steps', 'Closing his eyes tightly'],
        correctIndex: 0,
        encouragement: 'Yes! Seeing how gently the stethoscope listened to his bear made Bobo smile!',
      },
      {
        question: 'What happy sound did Bobo hear through the silver-moon stethoscope?',
        options: ['His own strong, steady thump-thump heartbeat', 'Loud thunder', 'A frog croaking'],
        correctIndex: 0,
        encouragement: 'Right! Checkups show how wonderfully our healthy bodies are growing!',
      },
    ],
    activeMoveTitle: 'Strong Heartbeat & Tall Stretch',
    activeMovePrompt:
      'Place one gentle hand over your heart to feel its steady thump-thump beat, take one calm slow breath, and stretch super tall as if measuring your height!',
    kindnessMission: [
      'Take slow deep breaths and ask gentle questions if I feel nervous at a checkup.',
      'Celebrate how strong and healthy my growing body is tonight!',
    ],
  },
  'freddy-gives-thanks-for-raindrops': {
    quiz: [
      {
        question: 'Why did Papa Frog smile when fluffy gray rain clouds floated above Silver Pond?',
        options: ['The rain gave the dry pond and thirsty garden a cool refreshing drink', 'He wanted indoor snow', 'He lost his hat'],
        correctIndex: 0,
        encouragement: 'Yes! Soft raindrops refreshed the lily pads and fed Pinky’s garden!',
      },
      {
        question: 'What did Freddy say he felt thankful for at suppertime?',
        options: ['Cool pond water, yummy pea soup, and bouncy friends', 'Only noisy thunder', 'Being bored indoors'],
        correctIndex: 0,
        encouragement: 'Right! Counting everyday gifts fills our hearts with sunny joy!',
      },
    ],
    activeMoveTitle: 'Raindrop Finger Taps & Grateful Hop',
    activeMovePrompt:
      'Tap your fingertips softly on your knees like gentle silver raindrops—plink, plop, patter—then do one cheerful thankful frog hop!',
    kindnessMission: [
      'Say thank you for something in nature tomorrow (like cool water, trees, or sunshine).',
      'Thank whoever prepares my cozy meals and bedtime space tonight.',
    ],
  },
  'bobo-says-sorry-for-grabbing-the-ball': {
    quiz: [
      {
        question: 'Why did Pinky and Freddy pause the Pass-and-Bounce game?',
        options: ['Bobo snatched the ball right out of Benny’s paws instead of waiting', 'The ball popped', 'Dinner rang early'],
        correctIndex: 0,
        encouragement: 'Yes! Bobo saw grabbing hurt Benny’s feelings and apologized warmly.',
      },
      {
        question: 'How did Bobo fix things with Benny right away?',
        options: ['Handed the ball back gently with both paws and said sorry looking him in the eyes', 'Ran away with the ball', 'Blamed Freddy'],
        correctIndex: 0,
        encouragement: 'Right! Gentle hands and a real apology brought everyone’s cheering smiles back!',
      },
    ],
    activeMoveTitle: 'Gentle Two-Handed Pass',
    activeMovePrompt:
      'Pretend to catch an invisible big striped beach ball softly with both hands, pause calmly for 2 seconds, and roll-pass it kindly to a friend!',
    kindnessMission: [
      'Use gentle hands and wait for fair passes during games tomorrow.',
      'Look my friend in the eyes and say sorry right away if I ever grab too fast.',
    ],
  },
  'tuki-never-gives-up-on-the-nest': {
    quiz: [
      {
        question: 'Why did Tuki’s first twig porch keep sliding off the oak branches?',
        options: ['He laid the twigs straight side-by-side without weaving them around the branch', 'The twigs were invisible', 'Snow melted it'],
        correctIndex: 0,
        encouragement: 'Yes! Laying sticks loosely made them slide—until Benny’s criss-cross weaving tip!',
      },
      {
        question: 'What happened on Tuki’s third try when he criss-crossed the twigs tightly?',
        options: ['The sturdy twig porch stayed strong even in the evening breeze', 'It blew away faster', 'He stopped building'],
        correctIndex: 0,
        encouragement: 'Right! Trying a smarter way instead of quitting built a cozy porch!',
      },
    ],
    activeMoveTitle: 'Criss-Cross Weaver Arms',
    activeMovePrompt:
      'Cross your arms gently over and under—criss, cross, tuck—like Tuki weaving sturdy willow twigs, then fold your hands proudly like a finished cozy nest!',
    kindnessMission: [
      'Try a brand-new strategy instead of quitting if a craft or tower falls down tomorrow.',
      'Share a helpful building tip kindly with a friend.',
    ],
  },
  'pinky-helps-tidy-up-craft-day': {
    quiz: [
      {
        question: 'Why did Pinky turn around halfway out the door to recess?',
        options: ['She saw paper scraps and paint jars covering Miss Squirrel’s craft room', 'She forgot her straw hat', 'It started snowing'],
        correctIndex: 0,
        encouragement: 'Yes! Pinky stayed to help Miss Squirrel—and inspired Bobo and Freddy to help too!',
      },
      {
        question: 'What happened when Pinky, Bobo, and Freddy turned clean-up into a relay?',
        options: ['The whole craft room sparkled tidy in sixty seconds', 'Recess ended early', 'They spilled more glitter'],
        correctIndex: 0,
        encouragement: 'Right! Many helpful paws make big tidy-up jobs fast and fun!',
      },
    ],
    activeMoveTitle: '60-Second Helper Pickup',
    activeMovePrompt:
      'Look around right where you are and put 3 things neatly in their home—1, 2, 3—as fast and safely as Pinky’s craft-room team!',
    kindnessMission: [
      'Help clean up one shared mess at home or school tomorrow before running off to play.',
      'Notice grown-ups working hard and ask, "How can I help?"',
    ],
  },
  'freddy-forgives-the-muddy-kick': {
    quiz: [
      {
        question: 'How did the muddy soccer ball hit Freddy’s tummy?',
        options: ['Bobo’s shoe slipped on wet clover during a clearing kick by accident', 'Bobo aimed at him on purpose', 'Tuki dropped it'],
        correctIndex: 0,
        encouragement: 'Yes! Bobo slipped by pure accident and rushed straight over with a towel.',
      },
      {
        question: 'What let everyone finish the last five minutes of the match happily?',
        options: ['Freddy forgave Bobo, bumped fists gently, and kept playing smiling', 'Everyone left the field', 'They hid the soccer ball'],
        correctIndex: 0,
        encouragement: 'Right! Forgiveness turns accidental bumps into great teamwork!',
      },
    ],
    activeMoveTitle: 'Friendly Teammate Fist-Bump',
    activeMovePrompt:
      'Pretend to catch one gentle imaginary soccer pass, smile wide, and offer a warm high-five or gentle fist-bump to someone nearby!',
    kindnessMission: [
      'Forgive a teammate quickly if they bump or miss a pass during games tomorrow.',
      'Check on a friend right away if a ball or toy bumps someone by accident.',
    ],
  },
  'fifty-stars-over-whispering-woods': {
    quiz: [
      {
        question: 'How many glowing paper stars did the friends hang across the oak garland?',
        options: ['Fifty glowing golden stars', 'Five stars', 'Twelve stars'],
        correctIndex: 0,
        encouragement: 'Yes! Fifty shining stars celebrating fifty wonderful lessons together!',
      },
      {
        question: 'What lights up our own lives just like the fifty paper lanterns?',
        options: ['Every small choice to share, tell the truth, listen, forgive, and be kind', 'Keeping everything to ourselves', 'Staying grumpy all day'],
        correctIndex: 0,
        encouragement: 'Right! Fifty stories, fifty stars—kindness heals and love is ours!',
      },
    ],
    activeMoveTitle: 'Fifty Stars Goodnight Twinkle',
    activeMovePrompt:
      'Wiggle all ten fingers softly high overhead like twinkling stars five times—10, 20, 30, 40, 50 stars!—then drift gently down into your cozy pillow!',
    kindnessMission: [
      'Choose one kind lesson from Whispering Woods to shine brightly tomorrow.',
      'Whisper "Goodnight!" to Bobo, Pinky, Freddy, Benny, and Tuki before sleep.',
    ],
  },
  ...STORY_EXERCISES_BATCH_2,
  ...STORY_EXERCISES_BATCH_3,
  ...STORY_EXERCISES_BATCH_4,
};

export function getStoryExercises(story: Story & { exercises?: StoryExercises }): StoryExercises {
  if (story.exercises && (story.exercises.quiz?.length || story.exercises.activeMovePrompt)) {
    return story.exercises;
  }
  if (STORY_EXERCISES[story.id]) {
    return STORY_EXERCISES[story.id];
  }

  return {
    quiz: [
      {
        question: `What important lesson did ${story.title} teach us?`,
        options: [story.moral, 'Ignoring friends', 'Never tidying up'],
        correctIndex: 0,
        encouragement: `Great job! ${story.moral} is the heart of this story.`,
      },
    ],
    activeMoveTitle: 'Story Stretch & Chant',
    activeMovePrompt: `Stand tall, stretch your arms up to the stars, and chant together: "${story.repeatPhrase}"`,
    kindnessMission: [
      `Practice ${story.moral.toLowerCase()} with a friend or family member tomorrow.`,
      'Give someone a warm smile before bedtime.',
    ],
  };
}
