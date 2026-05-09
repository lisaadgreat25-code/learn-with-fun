import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Moon, Heart, Shield, Wand2, Ghost, ArrowLeft, X, Paintbrush, Eraser, Trash2, Check, Volume2, VolumeX } from "lucide-react";

const CATEGORIES = [
  { id: "bedtime", name: "Bedtime", icon: Moon, color: "bg-indigo-400", accent: "#6366F1" },
  { id: "moral", name: "Moral", icon: Heart, color: "bg-rose-400", accent: "#F43F5E" },
  { id: "adventure", name: "Adventure", icon: Shield, color: "bg-amber-400", accent: "#F59E0B" },
  { id: "fairy", name: "Fairy Tales", icon: Wand2, color: "bg-purple-400", accent: "#A855F7" },
  { id: "horror", name: "Spooky", icon: Ghost, color: "bg-teal-500", accent: "#14B8A6" },
];

const PAGE_BG = [
  "from-amber-300 to-yellow-100",
  "from-sky-300 to-blue-100",
  "from-emerald-300 to-green-100",
  "from-pink-300 to-rose-100",
  "from-purple-300 to-violet-100",
];

const PAINT_COLORS = [
  "#EF4444","#F97316","#F59E0B","#84CC16","#10B981",
  "#06B6D4","#3B82F6","#8B5CF6","#D946EF","#EC4899",
  "#000000","#6B7280","#FFFFFF","#92400E","#1D4ED8",
];

type StoryPage = { text: string; img: string; };
type Story = { id: number; title: string; cover: string; pages: StoryPage[]; };

const sp = (text: string, img: string): StoryPage => ({ text, img });

const STORIES: Record<string, Story[]> = {
  bedtime: [
    { id:1, title:"The Sleepy Bear", cover:"🐻", pages:[
      sp("Once upon a time, in a cozy forest full of tall pine trees, lived a little bear named Bumble. Every night, when the stars came out to play, all the animals would curl up and go to sleep.", "🌲🌲🐻🌲🌲"),
      sp("But not Bumble! He tossed and turned. He counted bees — one, two, three — but his eyes stayed wide open. He tried a warm cup of honey tea. Still awake!", "🐝🐝🍵🐝🐝"),
      sp("Bumble put on his softest pyjamas and his fuzziest slippers and sat by the window watching the moon. The whole forest was quiet. Even the crickets had gone to sleep.", "🌙👀🦗💤✨"),
      sp("Then his mother came and sang a soft, gentle lullaby. 'Close your eyes, my little bear, the moon is watching over you...' Slowly, Bumble's paws relaxed.", "👩🐻🎵🎶🌙"),
      sp("His breathing slowed... and off he drifted into the most wonderful dream — a meadow full of honey flowers, where bees hummed lullabies and the clouds were made of marshmallow.", "💤🍯🌸🦋☁️"),
    ]},
    { id:2, title:"Moon's Journey", cover:"🌙", pages:[
      sp("Every night, the moon rises high above the rooftops and peeks into windows to check on sleeping children. She has done this for thousands of years and loves her job very much.", "🌙🏠🏠🌟✨"),
      sp("One night she spotted a boy named Leo sitting at his window, wide awake. 'Why aren't you sleeping?' the Moon asked softly. Leo said he was afraid of the dark.", "👦🌙💭😟🪟"),
      sp("'But I am always here,' said the Moon. 'Even when clouds hide me, I shine on. Every shadow in your room is just darkness playing pretend — there's nothing to fear.'", "🌙☁️💬✨🌟"),
      sp("'I'll watch over you all night,' the Moon promised. Leo smiled and pulled up his blanket, feeling safe and warm. He waved goodnight to the Moon.", "👦🛏️💛🌙👋"),
      sp("The Moon smiled back and continued her gentle journey across the sky, watching over every sleeping child in every city, village and home below.", "🌙🌍⭐⭐💤"),
    ]},
    { id:3, title:"The Drowsy Dragon", cover:"🐉", pages:[
      sp("Dino the Dragon had a problem — his fire breath kept waking him up every time he yawned! Whoooosh! Flames would shoot out and light up the whole cave.", "🐉🔥💥😮🌋"),
      sp("He tried sleeping with his mouth shut. He tried a pillow over his face. He tried lying on his tummy. Nothing worked. Every yawn — WHOOSH — another burst of fire!", "🐉😤🔥💨🛌"),
      sp("The other dragons suggested counting clouds instead of sheep. 'One fluffy cloud... two fluffy clouds... three fluffy clouds...' Dino tried it and felt his eyes getting heavy.", "🐉☁️☁️☁️💭"),
      sp("By cloud number seven, Dino felt his wings droop. The fire in his belly grew warm and sleepy instead of fiery and bouncy. One more cloud... eight... and...", "😴🐉☁️💤✨"),
      sp("Dino was fast asleep, curled up with his tail around his nose. No more fiery yawns! Just peaceful, dreamy snores that made little smoke rings float to the ceiling.", "💤🐉🌙💨⭕"),
    ]},
    { id:4, title:"Counting Stars", cover:"⭐", pages:[
      sp("Little Stella could never sleep until she had counted all the stars. 'But there are too many!' said her dad with a smile. 'Then let's count them together,' he said.", "👧⭐🌟✨🌙"),
      sp("He wrapped her in a soft blanket and carried her to the garden. The sky was a deep dark blue, sprinkled with millions of tiny sparkling lights.", "🌌🌟🌟🌟🌟"),
      sp("'One... two... three...' They counted and counted. By the time they reached twenty-seven, Stella's eyes had drooped to half-mast and she was leaning against his shoulder.", "⭐⭐⭐😴💛"),
      sp("By thirty, she was asleep, dreaming of a sky where each star had a name. There was Sparkle and Twinkle and Shimmer and Glow — all waving down at her.", "💤🌠✨🌙💭"),
      sp("Dad carried her gently back to bed and tucked her in. 'Goodnight, little stargazer,' he whispered. Above them, the stars kept on shining, just for her.", "👨🛏️🌙⭐💕"),
    ]},
    { id:5, title:"The Cloud Pillow", cover:"☁️", pages:[
      sp("High above the world, there was a special cloud — softer than cotton, fluffier than anything — called the Dream Cloud. Every night it floated down to visit children who couldn't sleep.", "☁️✨🌙🌟💫"),
      sp("Maya felt it drift beneath her window. It was warm and smelled like vanilla. She climbed on and lay down. The cloud rocked her gently, like a boat on a still lake.", "👧☁️🪟🌙🍦"),
      sp("As it carried her through the starry sky, she saw shooting stars zooming past like silver arrows. Friendly owls perched on passing clouds waved their wings at her.", "🌠🦉☁️⭐👋"),
      sp("The Dream Cloud sang a very quiet song — no words, just a soft humming that made her feel like she was wrapped in the warmest, safest hug in the world.", "☁️🎵💕😴🌙"),
      sp("By the time it returned her to her bed, she was already deep in the most peaceful sleep she'd ever had, dreaming of clouds and stars and friendly owls.", "🛏️💤🦉🌟☁️"),
    ]},
    { id:6, title:"Goodnight Forest", cover:"🌲", pages:[
      sp("In the deep, quiet forest, every creature had a bedtime routine. The rabbits fluffed their burrows. The foxes curled their bushy tails around their kits.", "🌲🐰🦊🌙🌲"),
      sp("The deer found soft patches of moss. The squirrels tucked acorns under their heads as pillows. The owls tucked their heads under their wings and tried not to hoot.", "🦌🐿️🦉💤🌲"),
      sp("But one little firefly named Flick had forgotten how to make his light stop glowing! It blinked on and off, keeping everyone awake. 'I'm sorry!' he cried.", "✨🪲💡😢🌙"),
      sp("The wise old frog said, 'Think of something peaceful. Close your eyes and breathe very slowly.' Flick thought of lily pads, and gentle rain, and the sound of a babbling brook.", "🐸💭🌿🌧️🌊"),
      sp("Flick's light dimmed... dimmed... and went out. A tiny sigh rippled through the forest. And all at once, in every burrow and nest and hollow tree, the whole forest whispered: Goodnight.", "🌲💤🌙✨🌲"),
    ]},
    { id:7, title:"The Sleepy Lighthouse", cover:"🏮", pages:[
      sp("Every lighthouse keeper tells stories about the lighthouse that fell asleep — the one on Rocky Point. Every single night, for one hundred years, it had blinked its light to warn the ships.", "🏮🌊⛵🌙⭐"),
      sp("One stormy night, the lighthouse felt so very tired. Its light had been blinking for so many hours. 'Just five minutes,' it yawned, and its beam began to flicker.", "🏮😴⚡🌊💤"),
      sp("The little fish in the water saw this and panicked. Ships were still out there! They swam up to the lighthouse base and began splashing water on it. 'Wake up! Wake up!'", "🐟🐟💦🏮🚨"),
      sp("The lighthouse blinked awake. 'Thank you, little friends,' it said. It stayed bright and strong until every last ship was safely to shore, the storm passed and the sea grew calm.", "🏮💛⛵🌊✅"),
      sp("Then, as dawn broke soft and pink over the sea, the lighthouse finally let its light rest — because even the bravest lighthouses deserve a little sleep sometimes.", "🌅🏮💤🌊🌸"),
    ]},
    { id:8, title:"Lullaby River", cover:"🎵", pages:[
      sp("The Lullaby River ran quietly through Dreamton village, and its water made the most soothing sound — not a rush or a roar, but a gentle hum, like a song.", "🌊🎵🌙🌿✨"),
      sp("Children who couldn't sleep would come and sit at its bank and dangle their feet in the cool water. The river always knew just what to sing.", "👦👧🌊🎶💛"),
      sp("It sang of green meadows full of buttercups, of butterflies dancing in sunshine, of warm lazy afternoons when there was nothing to do but dream.", "🌸🦋☀️🌾🎵"),
      sp("One by one, their eyes would close. Some children lay right down in the soft grass. Some leaned against each other like sleepy puppies.", "😴😴💤🌿🌊"),
      sp("The river never stopped singing. It sang all through the night, carrying every sleepy heart gently into the land of sweet dreams, where tomorrow was always the best day yet.", "🌊🌙⭐💭🌟"),
    ]},
  ],
  moral: [
    { id:9, title:"The Helpful Turtle", cover:"🐢", pages:[
      sp("Tully the Turtle moved slowly — everyone knew that. But he never missed a chance to help. When the rabbit dropped her basket, Tully was there. When the bird's nest fell, Tully helped rebuild it.", "🐢🐰🧺🌿💛"),
      sp("'You're so slow,' the rabbit said one day. 'How do you ever get anything done?' Tully smiled a gentle smile. 'I get the right things done,' he said quietly.", "🐢🐰💬🌞😊"),
      sp("One autumn, a great storm rolled in. The other animals ran around in a panic, bumping into each other. Only Tully was calm — because he had been quietly building a shelter for weeks.", "🌩️🐢🏠🌿⛈️"),
      sp("One by one, the animals came to Tully's shelter. There was room for all of them — he had planned for that too. They were dry and warm while the storm raged outside.", "🏠🐰🐦🦊🐢"),
      sp("'He who prepares,' said the wise old owl afterward, 'is faster than he who rushes.' And from that day on, nobody teased Tully for being slow ever again.", "🦉🐢🌟💬✨"),
    ]},
    { id:10, title:"The Honest Fox", cover:"🦊", pages:[
      sp("Finn the Fox found a golden coin on the road. It glinted in the sunlight. It wasn't his — he had seen it fall from the old badger's pocket just a minute ago.", "🦊🪙✨🛤️💛"),
      sp("He could keep it. It was shiny and beautiful. No one would know. But Finn thought about the badger, who worked so hard every single day just to have enough.", "🦊💭🪙😔🌿"),
      sp("Finn ran all the way back to the market. 'This is yours,' he said, dropping the coin into the badger's wrinkled paw. The badger looked up, completely amazed.", "🦊🦡🪙💛💨"),
      sp("'I was going to buy medicine for my sick wife,' the badger said, with tears in his eyes. He gave Finn a warm loaf of bread in thanks. It smelled wonderful.", "🦡🍞💕🦊😢"),
      sp("As Finn walked home with the warm bread, he thought: that coin would have bought me something small, but this — the badger's gratitude — feels like the biggest treasure in the world.", "🦊🍞🌟💭❤️"),
    ]},
    { id:11, title:"The Kind Giant", cover:"🏔️", pages:[
      sp("Everyone was scared of the giant on the hill. He was enormous — his footsteps made the ground shake. But no one had ever actually walked up and talked to him.", "🏔️👣😨🌲🏘️"),
      sp("One day, a small mouse fell into a deep hole while gathering seeds. She called for help but no one came. Then a huge shadow fell over the hole.", "🐭😱🕳️☀️💭"),
      sp("A giant hand reached down, gentle as a feather. It was him. He set her carefully on the soft grass, smiled, and walked away without saying a single word.", "🤲🐭🌿💛🏔️"),
      sp("Word spread through the village. The animals who had been afraid came to find him. They discovered he was just very lonely — never mean, just misunderstood and forgotten.", "🦊🐰🐦🏔️💕"),
      sp("They invited him to their harvest feast. He came carrying all the food in one trip, and he laughed so loudly the flowers shook. He was never lonely again.", "🎉🏔️🍎🌽😄"),
    ]},
    { id:12, title:"The Sharing Sunflower", cover:"🌻", pages:[
      sp("Sunny the Sunflower grew taller than all the others and soaked up the most sunshine. She liked being the tallest. She liked the warm golden light all to herself.", "🌻☀️🌼🌷🌿"),
      sp("But as the weeks passed, the small flowers around her began to wilt. They were living in her shadow. They couldn't reach the sunlight they needed to grow.", "🌻😟🌱🌱💧"),
      sp("Sunny began to feel sad. What good was all that sunshine if the friends around her were struggling? She started to lean her tall stem — just a little — to share.", "🌻💛☀️🌼🌺"),
      sp("Slowly, light reached the small flowers. They lifted their petals. Colour returned to the garden. The bees were happy, buzzing everywhere, collecting from every flower.", "🐝🌸🌻🌷☀️"),
      sp("'Sharing makes us all grow,' said Sunny. And the garden became the most beautiful in the whole valley — not because of Sunny alone, but because of all of them together.", "🌻🌸🌼🌺💕"),
    ]},
    { id:13, title:"Two Brothers and the Well", cover:"🏺", pages:[
      sp("Two brothers shared a well at the edge of their farm. The older brother always drew more than his share, leaving little for the younger. He thought: more for me is better.", "🏺👬💧🌾😤"),
      sp("One dry summer, the well began to fall dangerously low. The brothers looked at each other. If they kept taking without thinking, there would be nothing left for either of them.", "🏺😰💧🌵☀️"),
      sp("'If we had shared properly from the start,' said the younger brother quietly, 'we would have learned to be careful together, and both would always have had enough.'", "🏺💬💧🤝🌿"),
      sp("The older brother said nothing. But the next morning, he was up before sunrise, walking three miles to the river to fill extra buckets — for his brother, not himself.", "🌅👨🪣💪💦"),
      sp("It was hard, honest work. 'Now I understand,' he said when he returned, setting the buckets down. From that day on, they shared the well — and everything else — equally.", "🏺🤝💛👬🌟"),
    ]},
    { id:14, title:"The Greedy Fish", cover:"🐟", pages:[
      sp("Flash was the fastest fish in the pond and always ate first — darting ahead of the others and snapping up every tasty morsel before anyone else could reach it.", "🐟💨🍃🌊😤"),
      sp("The other fish were often hungry. They tried to ask Flash to share. He just flicked his tail and swam away. He didn't think it was a big deal.", "🐟🐠🐡💭😢"),
      sp("One day, Flash spotted a delicious piece of bread beyond a narrow gap between two rocks. He swam straight for it — but he was too full to squeeze through. He was stuck.", "🐟😱🪨🪨💥"),
      sp("He called for help. The other fish hesitated. Then the kind old carp swam over slowly and helped wriggle Flash free. 'Why did you help me?' Flash asked, astonished.", "🐡🐟💛🤝🌊"),
      sp("'Because kindness isn't only for those who deserve it,' said the carp. Flash was quiet for a long time. He never ate more than his share again, and he made many friends.", "🐟💕🐠🐡🌿"),
    ]},
    { id:15, title:"The Patient Rabbit", cover:"🐰", pages:[
      sp("Rosa the Rabbit planted carrot seeds on the first warm day of spring. She watered them every morning and evening. 'Are they ready yet?' her friends asked every single day.", "🐰🥕🌱💧🌸"),
      sp("'Not yet,' said Rosa. 'Good things take time.' The fox tried to hurry his own seeds by watering them ten times a day. They drowned in the soggy soil.", "🦊😭💧💧🌱"),
      sp("The bear dug his seeds up every few days to check if they were growing. Without roots in the ground, they never had a chance. He was left with nothing.", "🐻😢🕳️💧🌱"),
      sp("Rosa kept watching, waiting, and tending. She talked gently to her plants. She believed in them, even on cloudy days when nothing seemed to be happening underground.", "🐰🌦️🥕🌿💕"),
      sp("When autumn came, Rosa had a full basket of bright, beautiful carrots. She shared them warmly with everyone — even those who had laughed at her patience. 'The best things are worth waiting for,' she smiled.", "🐰🧺🥕🎉💛"),
    ]},
    { id:16, title:"The Brave Little Ant", cover:"🐜", pages:[
      sp("Pip the Ant was the smallest in the colony. When a great fallen log blocked the path home, all the bigger ants stood around it with their arms crossed. 'It's impossible,' they said.", "🐜🌲🚫😔🏠"),
      sp("'Let's try together,' said Pip. The ants looked at her and laughed. What could one tiny ant do? She was barely bigger than a raindrop!", "🐜💬😂😂😂"),
      sp("But Pip didn't wait for permission. She walked up to the log and started pushing with all her might. Her legs shook. Her antennae wobbled. She pushed and pushed.", "🐜💪🌲😤🔥"),
      sp("One ant joined her. Then another. Then three more. Then all of them were pushing together, straining and heaving with every bit of strength they had.", "🐜🐜🐜🐜🌲"),
      sp("Slowly, the log rolled aside. The whole colony cheered. 'How did you know we could do it?' they asked Pip. 'I didn't,' she said. 'But doing something together is always worth trying.'", "🐜🎉🌟💪🏠"),
    ]},
  ],
  adventure: [
    { id:17, title:"The Brave Knight", cover:"⚔️", pages:[
      sp("Sir Leo was the smallest knight in the kingdom. His armour was always a bit too big, his helmet wobbled, and his horse was actually a small but very loyal pony named Biscuit.", "⚔️🏰🐴😄🌟"),
      sp("Everyone doubted him — except Princess Zara. 'The village is missing its laughter,' she told him one morning. 'Someone has stolen the Golden Joke Book!' Leo set off at once on Biscuit.", "⚔️🐴💨🗺️👑"),
      sp("The trail led through the Whispering Woods, over the Rickety Bridge, and past the Grumpy Tollbear who asked a riddle before letting anyone pass. Leo answered it with a joke.", "🌲🌉🐻❓😂"),
      sp("He found the trickster goblin who had taken the book — not to be mean, but because he'd never learned to laugh himself. Leo sat down beside him and read him a joke.", "⚔️👺📖😂💛"),
      sp("The goblin giggled for the very first time in his life. Leo gave him the book to keep, because the village's laughter had never really been trapped in the pages — it had been in the people all along.", "👺📖😄🎉🌟"),
    ]},
    { id:18, title:"The Treasure Map", cover:"🗺️", pages:[
      sp("Nina found the map in her grandmother's attic — yellow and crinkled, with a big red X at the end of a dotted trail. Her heart beat fast. She grabbed her backpack and set off.", "🗺️📍👧🎒✨"),
      sp("The first challenge: the rose garden, where thorns grabbed at her sleeves and tried to slow her down. She moved carefully, finding the gaps between the branches.", "🌹🌹👧😤🌿"),
      sp("The wobbly bridge over the stream tested her balance. She had to step very slowly, arms out, not looking down at the rushing water below. One step. Then another.", "🌉💧👧⚖️😬"),
      sp("Up the steep hill behind the library she climbed, her legs burning. Under the old oak tree, she dug with a stick and found a small tin box, damp and heavy.", "🌳⛏️📦👧💪"),
      sp("Inside: a letter from her grandmother as a little girl, and a note: 'The real treasure is the adventure itself. Love, Gran.' Nina smiled, tucked the letter in her pocket, and kept the map forever.", "💌📜❤️👧🗺️"),
    ]},
    { id:19, title:"Jungle Explorer", cover:"🌴", pages:[
      sp("Marco had read every book about jungles and had always dreamed of exploring one. When his school trip went to the botanical gardens, he quietly slipped away from the group.", "🌴📚👦🎒🌿"),
      sp("'I'll be a real explorer!' he thought. The air was warm and green. Giant ferns towered over him. Colourful flowers he'd only seen in books bloomed at his feet.", "🌿🌺🌸👦😍"),
      sp("But the paths twisted and forked, and soon Marco was lost among the tall plants. His heart beat fast. He didn't recognise anything. Which way was out?", "🌿❓👦😰🌿"),
      sp("Then he remembered what his books said: water always flows downhill toward civilisation. Find a stream and follow it. He spotted a trickle between two stones and followed it downstream.", "💧👦🌿🔍✅"),
      sp("The stream led him back to the main path where his teacher stood, very relieved. That night Marco wrote in his journal: 'Real explorers always tell someone where they're going first.'", "👦📔✏️🌴💛"),
    ]},
    { id:20, title:"The Lost Key", cover:"🗝️", pages:[
      sp("The key to the Starlight Gate had been lost for one hundred years. Without it, the great gate remained locked and the festival of light could not begin. Young Pip was given one day to find it.", "🗝️🚪⭐👧🕯️"),
      sp("She searched the old clocktower — full of pigeons who kept flying into her face. She searched the bottom of the well — full of echoes and cold air. Nothing.", "🗼🕊️🕳️👧😤"),
      sp("She searched the baker's attic — full of old pies and cobwebs and a very startled cat. She searched the library — every drawer, every forgotten shelf. Still nothing.", "🏠🐱🍞📚👧"),
      sp("Finally, exhausted, she sat down with the oldest person in town — Grandma Bett. 'Have you checked your own heart?' the old woman said quietly. Pip frowned. What did that mean?", "👵👧💬💭🌙"),
      sp("She turned out her coat pocket. And there it was — a small key she had picked up weeks ago from the street, not knowing what it was. The gate swung open. The festival blazed to life.", "🗝️🎉🌟🚪💛"),
    ]},
    { id:21, title:"Ocean Voyage", cover:"⛵", pages:[
      sp("Captain Coral, age nine, had spent three weeks building her raft from fallen branches. On the morning of the voyage, she tied on her lucky rope and pushed off from the shore.", "⛵👧🌊🌅🪢"),
      sp("A sudden gust of wind — what she called a 'storm' — nearly toppled her. She gripped the mast, leaned into the wind, and steered hard. The raft held. She held on.", "⛵💨🌊😤💪"),
      sp("A large shadow below the raft made her gasp. A sea monster! (Actually a very large catfish, but it looked enormous from above.) It bumped the raft gently and swam on.", "⛵🐟👀😱🌊"),
      sp("Then the fog rolled in. She couldn't see the shore. She couldn't see anything. But she remembered: the stars don't move. She found the north star above the mist and steered by it.", "🌫️⭐👧🧭🌟"),
      sp("She landed exactly where she'd planned. Her little brother on the bank was jumping up and down. 'You did it!' he yelled. Captain Coral pulled up the anchor and grinned. 'Of course I did.'", "⛵🏖️👦🎉😄"),
    ]},
    { id:22, title:"Mountain Quest", cover:"🏔️", pages:[
      sp("The summit of Mount Pebble was just a hill — but to six-year-old Sam, it was Everest. He had tried twice before and turned back. Today, he told himself, was different.", "🏔️👦🎒🌤️💪"),
      sp("His legs ached at the halfway point. The wind blew harder at three-quarters. He sat on a rock and almost quit. He looked down at how far he'd come. He looked up at how far to go.", "🏔️😮‍💨👦💭🪨"),
      sp("Then he noticed a tiny beetle, no bigger than a pea, slowly and steadily climbing the same rock. It didn't stop. It didn't look down. It just kept going, one tiny leg at a time.", "🪲🪨🌿💛🔍"),
      sp("'If you can do it,' Sam told the beetle, 'so can I.' He stood up, adjusted his pack, and started climbing again. Step by step, breath by breath, all the way to the top.", "🏔️👦💪⬆️🌤️"),
      sp("He reached the summit just as the sun was setting, painting the sky orange and gold. The world stretched out below him in every direction. It was the most beautiful thing he had ever seen.", "🌅🏔️👦🌟😭"),
    ]},
    { id:23, title:"The Magic Door", cover:"🚪", pages:[
      sp("Elsa found a small green door at the very back of the old library, hidden behind a shelf of dusty encyclopedias. The door was only half her size. A sign read: 'Curious minds only.'", "🚪📚👧🔍✨"),
      sp("She crouched down, turned the little copper handle, and went through. Inside was a room that stretched impossibly far — and every single thing in it was made of books.", "🚪📖📚🌟😲"),
      sp("The books floated slowly in mid-air. Pages fluttered open like butterfly wings. Characters walked between the shelves — pirates, queens, dragons, astronauts — all waving at her.", "📖🏴‍☠️👑🐉🚀"),
      sp("A small girl made entirely of golden letters walked up to Elsa. 'Welcome,' she said in a voice like pages turning. 'Every story is a door. You just have to be curious enough to open it.'", "✨👧💬📖🗝️"),
      sp("Elsa spent what felt like years inside — talking to characters, reading worlds, living adventures. But when she came back out, not a single minute had passed. She smiled and went back to find a good book.", "📚👧🌟😊💕"),
    ]},
    { id:24, title:"Space Rangers", cover:"🚀", pages:[
      sp("The Space Rangers were a team of three: Zara the navigator who never got lost, Oli the engineer who could fix anything, and Jay the pilot who had nerves of steel.", "🚀⭐👩‍🚀👨‍🚀🌌"),
      sp("Their mission: rescue a lost satellite drifting toward the sun. They launched at dawn, engines roaring, stars blurring past the windows like white streaks of light.", "🚀🌅🌌⭐💨"),
      sp("Trouble struck near Mars. The engine coughed and sputtered. Oli dove under the panel and fixed it with a piece of chewing gum and a rubber band. 'Good as new,' she said calmly.", "🔧🪛⚙️😤✅"),
      sp("Their map glitched past Jupiter. Zara pulled out her notebook and drew a new one from memory — every planet, every moon, every asteroid belt. Perfect.", "🗺️📝✏️🪐💛"),
      sp("They found the satellite, guided it safely home, and made it back before dinner. 'Was it dangerous?' their mum asked. 'A little,' said Jay. 'But we had each other. That made it easy.'", "🛰️🚀🏠🌍👨‍👩‍👧"),
    ]},
  ],
  fairy: [
    { id:25, title:"The Golden Fish", cover:"🐠", pages:[
      sp("A poor fisherman cast his net one morning and pulled it up to find not fish, but a single glowing golden fish. 'Please!' said the fish. 'Wish for something truly good, not just for yourself!'", "🎣🐠✨💛🌊"),
      sp("The fisherman sat and thought for a very long time. His neighbour had a sick child and no money for medicine. His friend's house had burned down. The village well had run dry.", "🤔👨‍🦳💭🏚️💧"),
      sp("Three problems — but only one wish. He couldn't fix them all separately. So he thought of something bigger. Something that would reach further than any single thing.", "💭🌟✨🤲❓"),
      sp("'I wish that everyone in this village has what they truly need,' he said. The fish glowed brighter than the sun — and then was gone. The sick child healed. The house rebuilt. The well filled.", "🐠✨💛🌟🏠"),
      sp("The fisherman went home with nothing extra in his net — and yet he was the richest man in the village. Because a village full of well, happy neighbours is worth more than any gold.", "🏘️🌟❤️👨‍🦳💛"),
    ]},
    { id:26, title:"The Singing Bird", cover:"🐦", pages:[
      sp("The queen had heard of a magical bird whose song could cure any sadness. She sent her best knights, her smartest scholars, and her fleetest messengers. All returned empty-handed.", "🐦👑🏰⚔️❓"),
      sp("Then a young gardener's daughter went alone, with no armour or weapons — just a kind heart and a bag of bread for the journey. She found the bird in a silver cage.", "👧🌿🍞🐦🔒"),
      sp("But the cage belonged to a very lonely old woman who didn't know the bird was magical. She just liked hearing it sing. It was her only company.", "👵🐦❤️🏠🌿"),
      sp("'Her loneliness is sadder than anything,' the girl thought. She stayed and talked with the old woman — for days, for weeks. She listened. She laughed. She helped in the garden.", "👧👵🌺💕🌿"),
      sp("When she finally left, the old woman was truly happy. And the bird sang so beautifully that day — freely, joyfully — that even the trees began to dance. The girl understood: love is the real magic.", "🐦🎶🌳🕺💛"),
    ]},
    { id:27, title:"The Wishing Well", cover:"🪙", pages:[
      sp("In the centre of town stood the wishing well, and everyone used it constantly. 'Gold!' 'Fame!' 'Beauty!' 'Power!' Coins clinked down all day long. The well gave them all their wishes.", "🪙🏛️💰⭐🌟"),
      sp("But none of them were happy. The rich man wanted more riches. The famous woman wanted more fame. The beautiful boy worried about losing his looks. Wishes made them hungry for more wishes.", "💰😔⭐😔👑"),
      sp("One girl named Iris came and sat at the edge of the well for a long, quiet time. She didn't throw a coin. She just sat and thought with her chin in her hands.", "👧🪙💭🌸🌿"),
      sp("'Don't you want to wish?' asked the well. Iris looked up. 'I'm thinking carefully about what I truly want,' she said. The well was so surprised it forgot to make its usual echo.", "🪙💬👧💭✨"),
      sp("'I wish for wisdom to know what truly matters,' she finally said. The well glowed brighter than it ever had. 'That,' it said warmly, 'is the first wish in a hundred years that I was truly happy to grant.'", "🪙✨💛👧🌟"),
    ]},
    { id:28, title:"Thumbelina's Journey", cover:"🌸", pages:[
      sp("Thumbelina was no bigger than a thumb and lived inside a tulip flower. She loved her tiny world — but one rainy night a frog found her and decided she should marry his son.", "🌸🐸👧🌧️💐"),
      sp("She escaped on a lily pad, drifting downstream as fast as the current would take her. A friendly butterfly carried her to a sunny meadow where it was warm and dry.", "🦋🌸💨🌊🌼"),
      sp("A kind mouse gave her shelter through the long cold winter, and a mole who lived underground offered her a safe home. But underground there was no sunlight, no birdsong, no sky.", "🐭🏠❄️🦔🌑"),
      sp("Just when things felt darkest, she heard tiny wings above. A fairy prince — just her size — found her. He had been looking for her across seven meadows. His wings glimmered like dewdrops.", "🧚✨👧💛🌟"),
      sp("'Where do you belong?' he asked. Thumbelina looked at the open sky, the flowers, the sunlight. 'Here,' she said. 'In the light. In the living world.' And she finally, truly was.", "🌸☀️🦋🧚💕"),
    ]},
    { id:29, title:"The Glass Mountain", cover:"🏔️", pages:[
      sp("On top of the Glass Mountain sat a golden apple that shone like a tiny sun. Whoever reached the top could marry the princess — but the mountain's surface was perfectly smooth glass.", "🏔️🍎✨👑💛"),
      sp("Knights in silver armour slid back down before they were halfway up, landing in heaps at the bottom. Merchants tried ropes and ladders — they slid back too. Nobody could do it.", "⚔️😤💨🏔️😅"),
      sp("A farm boy called Ash arrived with nothing but his worn leather boots. While everyone else rushed to try, he sat and studied the mountain for three full days, just watching.", "👦🥾🏔️👀💭"),
      sp("He noticed the mountain grew warmer at midday, and the glass softened ever so slightly in the heat. He waited until noon exactly, then walked slowly up, gripping the warm soft glass.", "☀️🏔️👦💪🕛"),
      sp("He reached the top and left the golden apple right where it was. 'I didn't come for the prize,' he told the princess. 'I came to see if I was brave enough to try.' She smiled and walked down with him.", "🍎👦👑💛🏔️"),
    ]},
    { id:30, title:"The Three Tasks", cover:"✨", pages:[
      sp("The fairy queen set three impossible tasks for anyone wishing to enter her magical realm. The first: count every grain of sand on the shore. Hundreds had tried and failed.", "✨👑🏖️🌊❓"),
      sp("A boy named Tom thought carefully. He placed a single jar of sand at the queen's feet. 'I counted one grain. All the others are equal in number to this one jar. Here — one of each.'", "👦🫙🏖️💬💡"),
      sp("The second task: weave cloth from moonlight. Tom captured a reflection of the moon in a bowl of still water, then lifted it gently. 'Here is moonlight, held still,' he said.", "🌙💧🪣✨👦"),
      sp("For the third task — find something with no shadow — Tom smiled and reached into his pocket. He held out nothing at all: just an open hand. 'Kindness,' he said. 'It is everywhere and casts no shadow.'", "🤲💛✨💬👦"),
      sp("The fairy queen was silent for a long moment. Then she smiled wider than she ever had. 'You solved my tasks with wisdom instead of force,' she said. 'That is exactly who we need here.' She opened the gate.", "✨👑🌟🚪💛"),
    ]},
    { id:31, title:"The Enchanted Garden", cover:"🌷", pages:[
      sp("Lily's grandmother left her a brass key and a hand-drawn map to an enchanted garden that had been sleeping for many years. Its flowers were grey, its fountains dry, its colours faded to dust.", "🌷🗝️🗺️👧🌫️"),
      sp("The map said: 'To wake the garden, bring what it has lost.' Lily read it three times. What could a garden lose? She looked around her own garden at home, thinking hard.", "🌷💭👧🌿🔍"),
      sp("Then she remembered her grandmother saying: 'A garden without children's laughter is just an empty field.' She understood. She ran to tell all her friends.", "👧💬👦👧🎉"),
      sp("They came to the garden together — ten children — and they ran and laughed and played hide-and-seek among the grey bushes. With every laugh, a flower bloomed. With every footstep, the fountain trickled.", "👧👦🌸💧🌺"),
      sp("By evening, the garden blazed with colour — roses and bluebells and sunflowers and jasmine. It glowed like a living painting. And from that day on, it never fell asleep again.", "🌷🌸🌻💐🌟"),
    ]},
    { id:32, title:"The Silver Shoes", cover:"👟", pages:[
      sp("The silver shoes sat in the cobbler's window and sparkled like captured starlight. Everyone in town wanted them — they were the most beautiful shoes anyone had ever seen.", "👟✨🪟🌟😍"),
      sp("But the cobbler had a strange rule: the shoes could only be earned with a good deed, never bought with money. A rich merchant offered a sack of gold. The cobbler shook his head.", "👟💰👨‍🦯❌💰"),
      sp("A countess offered diamonds and pearls. No. A prince offered his finest horse. No. Each time, the cobbler just smiled politely and went back to his work.", "💎👑🐴❌🧵"),
      sp("Then a little boy came in with muddy boots, having spent his whole day helping his neighbour plant her garden because she was too old to do it alone.", "👦👟🌱👵💛"),
      sp("The cobbler smiled and held out the silver shoes without a word. 'But I have no money,' said the boy. 'You already paid,' said the cobbler. 'And they'll fit perfectly — they always know the right person.'", "👟💛👦✨❤️"),
    ]},
  ],
  horror: [
    { id:33, title:"The Friendly Ghost", cover:"👻", pages:[
      sp("Everyone in Spookyville was afraid of the old haunted house on the hill — everyone except Maya. While other children ran past, she walked straight up to the front door and knocked.", "👻🏚️👧🌙🍂"),
      sp("A ghost floated through the wall and opened his mouth to scream. But Maya waved cheerfully at him. The ghost blinked. His scream got stuck in his throat. No one had ever waved at him before.", "👻😮👧👋✨"),
      sp("He forgot to be scary. He just floated there, looking confused. 'I'm Boo,' he finally said, drifting down to her level. 'I'm supposed to be terrifying.' 'You seem nice,' said Maya.", "👻💬👧😊🌟"),
      sp("'I just want someone to play with,' said Boo quietly. 'No one comes here anymore. I've been alone for a hundred years.' Maya's heart felt soft. 'I know all the best games!' she said.", "👻💕👧🎮🌙"),
      sp("From that day on, Boo spent his time being the most helpful, friendliest ghost in town — fixing leaky roofs and scaring away bad weather. Though he kept the spooky house. He liked it.", "👻🏚️💛🌟👧"),
    ]},
    { id:34, title:"The Haunted Treehouse", cover:"🏚️", pages:[
      sp("Everyone said the old treehouse at the end of Oak Street was haunted. Strange lights blinked in its windows at night. Weird humming sounds drifted down. Nobody dared to go near. Until Rafi did.", "🏚️🌳🌙✨👦"),
      sp("He climbed the creaky rope ladder slowly. Each step made a groan that echoed through the dark neighbourhood. He pushed open the little wooden door and stepped inside.", "🪜🌙👦😬🔦"),
      sp("Inside: rows and rows of old glass jars, each one glowing softly with a warm golden light. Not ghosts. Not magic spells. Just fireflies — dozens of them — trapped inside the jars.", "🫙🪲✨💛🌿"),
      sp("A note on the wall in faded handwriting said: 'FREED FIREFLIES BRING LUCK.' Rafi opened every single jar, one by one. The fireflies streamed out the window into the night sky.", "📝🫙🪲💨🌙"),
      sp("They swirled and danced above the treehouse in spirals and patterns, like tiny living stars. Then the strange lights and sounds stopped — forever. It had never been a haunting. Just fireflies trying to go home.", "✨🪲🌙🌳💛"),
    ]},
    { id:35, title:"The Pumpkin Town", cover:"🎃", pages:[
      sp("Pumpkin Town came alive every Halloween — glowing lanterns, cobwebs, cauldrons bubbling. But this year, disaster! The spider webs had blown away, the bats had gone south early, and the cauldron had a crack.", "🎃🕷️🦇💥😱"),
      sp("Head Pumpkin Percy called an emergency meeting in the town square. 'Halloween is tomorrow and nothing is ready!' The pumpkins murmured and worried. Some wanted to cancel the whole thing.", "🎃📢💬😤🌙"),
      sp("Then little Pip Pumpkin raised her hand. 'Instead of panicking, what if each of us just does one small thing?' The others looked at her. Then slowly, they nodded.", "🎃🤚💡✅😊"),
      sp("Some carved new funny faces. Others wove leaf chains for decorations. Some baked pumpkin cookies. Some told spooky stories to practice. And one very small pumpkin made lanterns from acorns.", "🎃🌟🍂🕯️😄"),
      sp("That Halloween was softer, warmer, and more magical than any before. Children loved it even more. Percy said, 'When things go wrong, working together makes them go wonderfully right.'", "🎃🎉🌟💛🏘️"),
    ]},
    { id:36, title:"The Shadow Puppet", cover:"🫥", pages:[
      sp("Every night, Sam noticed something strange: his shadow was doing different things from him. When Sam sat perfectly still, the shadow tapped its foot. When Sam yawned, the shadow danced.", "🫥👦💡🌙😮"),
      sp("Sam tried to catch it doing something normal. He stood still for five whole minutes. The shadow shrugged. He waved his left hand — the shadow waved its right foot. Very confusing.", "🫥😤👦💭🔍"),
      sp("'Maybe,' said his mum, 'your shadow is showing you what you truly want to do, deep down.' Sam thought hard about that. When he sat still, he always secretly wished he was moving.", "🫥👩💬👦💭"),
      sp("He started paying attention. At boring moments, his shadow leapt and spun — because Sam wished he was dancing. During quiet dinners, the shadow pointed at the door — Sam wanted to run outside.", "🫥💃🌟👦😲"),
      sp("So Sam started doing what his shadow showed him. He danced when he felt like dancing. He ran when he felt like running. And from that day on, his shadow matched him perfectly — and Sam was much happier.", "🫥👦💛😄🌟"),
    ]},
    { id:37, title:"The Dark Forest", cover:"🌑", pages:[
      sp("The Dark Forest was feared by every creature in the valley. The shadows moved strangely. The sounds were unfamiliar. The path was crooked and hard to follow at night.", "🌑🌲😱🌙🌲"),
      sp("But Little Wolf had to cross it to get home before the rain came. She stood at the edge, her tail low, listening. An owl. A cricket. A distant frog. All familiar — just louder.", "🐺🌑🦉🦗🐸"),
      sp("She looked at the shadows. Trees swaying in the wind. Branches like long fingers. Her own silhouette, short and wobbly, walking beside her. None of them were frightening on their own.", "🌲🌑🐺💡🌿"),
      sp("'It's not the dark that's scary,' Little Wolf thought slowly. 'It's not knowing what's in it.' So she slowed down. She named every sound: owl, leaf, rain on stone, her own footsteps.", "🐺💭🌙📝🌿"),
      sp("She crossed safely. She sat at the other side and looked back. She could see three stars through the canopy above the forest. She named them. She came back the next night just to see them again.", "🐺⭐⭐⭐🌙"),
    ]},
    { id:38, title:"The Witch's Garden", cover:"🌿", pages:[
      sp("Everyone in the village called her a witch. Her garden was full of strange, twisted plants with unusual smells, and at night the windows of her cottage glowed a peculiar green.", "🌿🏠🌙✨😨"),
      sp("Cora had lost her ball in that garden and was desperate to get it back. For three days she stood outside the gate, trying to work up the courage to knock.", "👧🌿⚽🚪💭"),
      sp("She knocked. A tall woman with wild grey hair opened the gate. The garden up close was extraordinary — not frightening at all, but beautiful and fascinating. Strange flowers everywhere.", "🌿🌺👩‍🦳👧✨"),
      sp("'That's lavender,' the woman said proudly, showing Cora around. 'And valerian — it helps people sleep. And mint for upset tummies. And rosemary for remembering things.' She was a healer, not a witch.", "🌿🌸💜🌱👩‍🦳"),
      sp("She gave Cora her ball back and a small pouch of dried lavender. 'For bad dreams,' she said with a warm smile. Cora went home understanding something important: strange doesn't mean dangerous.", "⚽🌿💛👧❤️"),
    ]},
    { id:39, title:"The Magic Mirror", cover:"🪞", pages:[
      sp("The mirror in Gran's attic showed something different every time you looked into it. Petra looked once and saw herself as a great explorer. She looked again and saw a scientist.", "🪞✨👧🔭🌍"),
      sp("She called her brother in. He looked and saw a chef in a tall white hat. He looked again — a painter covered in colourful splashes. He looked a third time — an astronaut.", "🪞👦🍳🎨🚀"),
      sp("They argued about what the mirror meant. Did it show who you really were? Did it show the future? Could it only show one true answer? They couldn't agree.", "🪞💬👧👦💭"),
      sp("Gran came upstairs and looked into the mirror herself. She smiled at what she saw. 'What does it show you?' Petra asked. 'Myself,' said Gran simply. 'Smiling back.'", "🪞👵😊💕💭"),
      sp("'It shows who you could become,' Gran said, 'not who you must become. Any version of them. All of them. None of them. It just reminds us: we are not yet finished.' Petra looked once more and smiled.", "🪞✨👧🌟💛"),
    ]},
    { id:40, title:"The Halloween Parade", cover:"🕯️", pages:[
      sp("The Halloween Parade was the most beloved night in the whole village — costumes, lanterns, music, candy, and the whole community together in the autumn dark. This year: it was raining hard.", "🎃🌧️😢🕯️💔"),
      sp("The organisers put up a sign: PARADE CANCELLED. The children stood at their windows watching the rain fall. They had spent weeks on their costumes. Everything felt ruined.", "🌧️😭🚫🎃👗"),
      sp("Then a girl named Nora had an idea. She called every family on the street. 'We do the parade inside,' she said. 'Through our homes. All of us. Every house. Together.'", "📞👧💡🏠🎉"),
      sp("They hung fairy lights in hallways. They put jack-o-lanterns on every stair. They played spooky music. Every child put on their costume. They paraded through every single house on the street.", "✨🏠🎃🎵🕯️"),
      sp("Her cat wore a tiny ghost hat. Her dad wore a banana costume and tripped over himself twice. It was the best Halloween Parade ever — because they had made it happen anyway, together, inside the rain.", "🐱👻🍌😂🎉"),
    ]},
  ],
};

export default function Storybook() {
  const [activeCategory, setActiveCategory] = useState("bedtime");
  const [readingStory, setReadingStory] = useState<Story | null>(null);
  const [currentPage, setCurrentPage] = useState(0);
  const [coloringMode, setColoringMode] = useState(false);

  const stories = STORIES[activeCategory] || [];
  const category = CATEGORIES.find(c => c.id === activeCategory)!;

  const openStory = (story: Story) => {
    setReadingStory(story);
    setCurrentPage(0);
    setColoringMode(false);
  };

  const closeStory = () => {
    window.speechSynthesis?.cancel();
    setReadingStory(null);
    setColoringMode(false);
  };

  return (
    <div className="p-6 max-w-5xl mx-auto w-full min-h-screen">
      <div className="flex items-center gap-4 mb-8">
        <div className="p-4 bg-primary text-white rounded-full">
          <Wand2 size={32} />
        </div>
        <h1 className="text-4xl md:text-5xl font-black text-foreground">Magical Library</h1>
      </div>

      <div className="flex overflow-x-auto pb-4 gap-4 no-scrollbar mb-8">
        {CATEGORIES.map((cat) => (
          <button
            key={cat.id}
            onClick={() => setActiveCategory(cat.id)}
            className={`flex-shrink-0 flex items-center gap-2 px-6 py-4 rounded-full font-bold text-lg transition-all border-4 ${
              activeCategory === cat.id
                ? `${cat.color} text-white border-white shadow-lg scale-105`
                : "bg-white text-muted-foreground border-transparent hover:bg-gray-50"
            }`}
          >
            <cat.icon size={22} />
            {cat.name}
          </button>
        ))}
      </div>

      <motion.div
        key={activeCategory}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-5"
      >
        {stories.map((story, i) => (
          <motion.div
            key={story.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.06 }}
            whileHover={{ y: -8, scale: 1.03 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => openStory(story)}
            className="bg-white rounded-[2rem] p-5 shadow-xl border-4 border-white cursor-pointer group"
          >
            <div className={`bg-gradient-to-br ${PAGE_BG[i % 5]} rounded-[1.5rem] aspect-square flex items-center justify-center text-6xl mb-4 group-hover:scale-105 transition-transform`}>
              {story.cover}
            </div>
            <h3 className="text-base font-black text-center text-gray-800 leading-tight">{story.title}</h3>
            <p className="text-xs text-center text-gray-400 font-semibold mt-1">5 pages</p>
          </motion.div>
        ))}
      </motion.div>

      <AnimatePresence>
        {readingStory && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-black/80 flex items-center justify-center"
          >
            {coloringMode ? (
              <motion.div
                initial={{ scale: 0.9 }}
                animate={{ scale: 1 }}
                exit={{ scale: 0.9 }}
                className="w-full h-full flex flex-col bg-white"
              >
                <div className="p-3 bg-white/90 border-b-4 border-purple-100 flex items-center gap-3 shrink-0">
                  <button onClick={() => setColoringMode(false)} className="p-2 bg-purple-100 rounded-full text-purple-700">
                    <ArrowLeft size={22} />
                  </button>
                  <span className="font-black text-purple-700 text-lg">🎨 Colour {readingStory.title}</span>
                </div>
                <ColourCanvas story={readingStory} onClose={() => setColoringMode(false)} />
              </motion.div>
            ) : (
              <StoryReader
                story={readingStory}
                currentPage={currentPage}
                setCurrentPage={setCurrentPage}
                category={category}
                onClose={closeStory}
                onColour={() => setColoringMode(true)}
              />
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function StoryReader({
  story,
  currentPage,
  setCurrentPage,
  category,
  onClose,
  onColour,
}: {
  story: Story;
  currentPage: number;
  setCurrentPage: (p: number) => void;
  category: (typeof CATEGORIES)[0];
  onClose: () => void;
  onColour: () => void;
}) {
  const [speaking, setSpeaking] = useState(false);
  const page = story.pages[currentPage];

  useEffect(() => {
    window.speechSynthesis?.cancel();
    setSpeaking(false);
  }, [currentPage, story]);

  useEffect(() => {
    return () => { window.speechSynthesis?.cancel(); };
  }, []);

  const toggleSpeak = () => {
    if (!window.speechSynthesis) return;
    if (speaking) {
      window.speechSynthesis.cancel();
      setSpeaking(false);
    } else {
      const u = new SpeechSynthesisUtterance(page.text);
      u.rate = 0.82;
      u.pitch = 1.1;
      u.volume = 1;
      u.onend = () => setSpeaking(false);
      u.onerror = () => setSpeaking(false);
      window.speechSynthesis.speak(u);
      setSpeaking(true);
    }
  };

  const goNext = () => {
    if (currentPage < story.pages.length - 1) setCurrentPage(currentPage + 1);
  };
  const goPrev = () => {
    if (currentPage > 0) setCurrentPage(currentPage - 1);
  };

  return (
    <motion.div
      key={story.id}
      initial={{ scale: 0.95, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      exit={{ scale: 0.95, opacity: 0 }}
      className="w-full h-full flex flex-col bg-[#FFFDF5]"
    >
      {/* Header */}
      <div className="flex items-center justify-between px-5 py-3 bg-white/80 backdrop-blur border-b-2 border-white shrink-0">
        <button onClick={onClose} className="p-2.5 bg-gray-100 hover:bg-gray-200 rounded-full transition-colors">
          <ArrowLeft size={22} className="text-gray-600" />
        </button>
        <h2 className="text-lg md:text-xl font-black text-gray-800 truncate mx-3">{story.title}</h2>
        <div className="flex items-center gap-2">
          <button
            onClick={onColour}
            className="p-2.5 bg-pink-100 hover:bg-pink-200 rounded-full transition-colors"
            title="Colouring mode"
          >
            <Paintbrush size={20} className="text-pink-600" />
          </button>
          <button onClick={onClose} className="p-2.5 bg-gray-100 hover:bg-gray-200 rounded-full transition-colors">
            <X size={22} className="text-gray-600" />
          </button>
        </div>
      </div>

      {/* Main book area */}
      <div className="flex-1 flex flex-col overflow-hidden">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentPage}
            initial={{ opacity: 0, x: 60 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -60 }}
            transition={{ duration: 0.28 }}
            className="flex-1 flex flex-col overflow-hidden"
          >
            {/* Illustration */}
            <div className={`bg-gradient-to-br ${PAGE_BG[currentPage]} shrink-0 flex items-center justify-center`}
              style={{ minHeight: "38vh", maxHeight: "45vh" }}>
              <div className="flex flex-col items-center justify-center py-6 px-4">
                <div className="text-[7rem] md:text-[9rem] leading-none select-none drop-shadow-lg">
                  {page.img}
                </div>
              </div>
            </div>

            {/* Text */}
            <div className="flex-1 overflow-y-auto px-6 md:px-12 pt-6 pb-2 flex items-start justify-center">
              <p className="text-xl md:text-2xl lg:text-3xl leading-relaxed text-gray-800 font-medium text-center max-w-2xl">
                {page.text}
              </p>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Footer controls */}
      <div className="shrink-0 px-5 py-4 bg-white/70 backdrop-blur border-t-2 border-white flex items-center justify-between gap-4">
        <button
          onClick={goPrev}
          disabled={currentPage === 0}
          className="px-6 py-3 rounded-full font-black text-base bg-white shadow-md border-2 border-gray-100 disabled:opacity-30 hover:bg-gray-50 transition-all active:scale-95"
        >
          ← Back
        </button>

        {/* Page dots + speaker */}
        <div className="flex flex-col items-center gap-2">
          <div className="flex gap-2">
            {story.pages.map((_, i) => (
              <button
                key={i}
                onClick={() => setCurrentPage(i)}
                className={`rounded-full transition-all ${
                  i === currentPage
                    ? "w-6 h-3 bg-primary"
                    : "w-3 h-3 bg-gray-300 hover:bg-gray-400"
                }`}
              />
            ))}
          </div>
          <button
            onClick={toggleSpeak}
            className={`flex items-center gap-2 px-4 py-2 rounded-full font-bold text-sm transition-all active:scale-95 ${
              speaking
                ? "bg-amber-400 text-white shadow-md animate-pulse"
                : "bg-amber-100 text-amber-700 hover:bg-amber-200"
            }`}
          >
            {speaking ? <VolumeX size={18} /> : <Volume2 size={18} />}
            {speaking ? "Stop" : "Read to me"}
          </button>
        </div>

        <button
          onClick={goNext}
          disabled={currentPage === story.pages.length - 1}
          className="px-6 py-3 rounded-full font-black text-base bg-primary text-white shadow-md disabled:opacity-30 hover:opacity-90 transition-all active:scale-95"
        >
          Next →
        </button>
      </div>
    </motion.div>
  );
}

function ColourCanvas({ story, onClose }: { story: Story; onClose: () => void }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [isDrawing, setIsDrawing] = useState(false);
  const [color, setColor] = useState(PAINT_COLORS[0]);
  const [brushSize, setBrushSize] = useState(14);
  const [isEraser, setIsEraser] = useState(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    canvas.width = rect.width * 2;
    canvas.height = rect.height * 2;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    ctx.scale(2, 2);
    ctx.fillStyle = "#FFFEF0";
    ctx.fillRect(0, 0, rect.width, rect.height);
    ctx.font = `bold ${rect.width / 5}px serif`;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(story.cover, rect.width / 2, rect.height / 2);
  }, [story.cover]);

  const getCoords = (e: React.MouseEvent | React.TouchEvent) => {
    const canvas = canvasRef.current;
    if (!canvas) return null;
    const rect = canvas.getBoundingClientRect();
    if ("touches" in e) {
      return { x: e.touches[0].clientX - rect.left, y: e.touches[0].clientY - rect.top };
    }
    return { x: (e as React.MouseEvent).clientX - rect.left, y: (e as React.MouseEvent).clientY - rect.top };
  };

  const startDraw = (e: React.MouseEvent | React.TouchEvent) => {
    const coords = getCoords(e);
    if (!coords) return;
    const ctx = canvasRef.current?.getContext("2d");
    if (!ctx) return;
    setIsDrawing(true);
    ctx.beginPath();
    ctx.moveTo(coords.x, coords.y);
    ctx.strokeStyle = isEraser ? "#FFFEF0" : color;
    ctx.lineWidth = brushSize;
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    ctx.lineTo(coords.x + 0.1, coords.y + 0.1);
    ctx.stroke();
  };

  const draw = (e: React.MouseEvent | React.TouchEvent) => {
    if (!isDrawing) return;
    const coords = getCoords(e);
    if (!coords) return;
    const ctx = canvasRef.current?.getContext("2d");
    if (!ctx) return;
    ctx.lineTo(coords.x, coords.y);
    ctx.stroke();
  };

  const stopDraw = () => {
    setIsDrawing(false);
    canvasRef.current?.getContext("2d")?.closePath();
  };

  const clearCanvas = () => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;
    const rect = canvas.getBoundingClientRect();
    ctx.fillStyle = "#FFFEF0";
    ctx.fillRect(0, 0, rect.width, rect.height);
    ctx.font = `bold ${rect.width / 5}px serif`;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(story.cover, rect.width / 2, rect.height / 2);
  };

  return (
    <div className="flex flex-col flex-1 overflow-hidden">
      <div className="p-3 bg-pink-50 border-b-4 border-pink-100 flex flex-wrap items-center gap-3 shrink-0">
        <div className="flex flex-wrap gap-2">
          {PAINT_COLORS.map(c => (
            <button
              key={c}
              onClick={() => { setColor(c); setIsEraser(false); }}
              className={`w-8 h-8 rounded-full border-4 transition-transform ${color === c && !isEraser ? "scale-125 border-gray-400" : "border-white hover:scale-110"}`}
              style={{ backgroundColor: c }}
            />
          ))}
        </div>
        <div className="flex items-center gap-2 ml-auto">
          <input type="range" min="4" max="40" value={brushSize} onChange={e => setBrushSize(+e.target.value)} className="w-24 accent-pink-500" />
          <button onClick={() => setIsEraser(!isEraser)} className={`p-2 rounded-xl ${isEraser ? "bg-pink-500 text-white" : "bg-white text-gray-600"}`}><Eraser size={20} /></button>
          <button onClick={clearCanvas} className="p-2 bg-white rounded-xl text-red-500"><Trash2 size={20} /></button>
          <button onClick={onClose} className="p-2 bg-green-500 text-white rounded-xl flex items-center gap-1 font-bold px-4"><Check size={18} /> Done</button>
        </div>
      </div>
      <div className="flex-1 relative cursor-crosshair touch-none overflow-hidden">
        <canvas
          ref={canvasRef}
          onMouseDown={startDraw}
          onMouseMove={draw}
          onMouseUp={stopDraw}
          onMouseLeave={stopDraw}
          onTouchStart={startDraw}
          onTouchMove={draw}
          onTouchEnd={stopDraw}
          className="absolute inset-0 w-full h-full block"
        />
      </div>
    </div>
  );
}
