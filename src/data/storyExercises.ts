import { Story } from './stories';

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
