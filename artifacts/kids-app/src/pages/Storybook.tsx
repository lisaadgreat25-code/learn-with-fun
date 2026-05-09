import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Moon, Heart, Shield, Wand2, Ghost, ArrowLeft, X, Paintbrush, Eraser, Trash2, Check } from "lucide-react";

const CATEGORIES = [
  { id: "bedtime", name: "Bedtime", icon: Moon, color: "bg-indigo-400", bg: "from-indigo-100 to-indigo-50" },
  { id: "moral", name: "Moral", icon: Heart, color: "bg-rose-400", bg: "from-rose-100 to-rose-50" },
  { id: "adventure", name: "Adventure", icon: Shield, color: "bg-amber-400", bg: "from-amber-100 to-amber-50" },
  { id: "fairy", name: "Fairy Tales", icon: Wand2, color: "bg-purple-400", bg: "from-purple-100 to-purple-50" },
  { id: "horror", name: "Spooky", icon: Ghost, color: "bg-teal-500", bg: "from-teal-100 to-teal-50" },
];

const PAINT_COLORS = [
  "#EF4444","#F97316","#F59E0B","#84CC16","#10B981",
  "#06B6D4","#3B82F6","#8B5CF6","#D946EF","#EC4899",
  "#000000","#6B7280","#FFFFFF","#92400E","#1D4ED8",
];

const STORIES: Record<string, Array<{id:number; title:string; cover:string; pages:string[]}>> = {
  bedtime: [
    { id: 1, title: "The Sleepy Bear", cover: "🐻", pages: ["Once upon a time, in a cozy forest full of tall pine trees, lived a little bear named Bumble. Every night, when the stars came out to play, all the animals would curl up and go to sleep.", "But not Bumble. He tossed and turned. He counted bees — one, two, three — but his eyes stayed wide open. He tried a warm cup of honey tea. Still awake!", "Then his mother came and sang a soft, gentle lullaby. 'Close your eyes, my little bear, the moon is watching over you...' Slowly, Bumble's paws relaxed. His breathing slowed. And off he drifted, into the most wonderful dream."] },
    { id: 2, title: "Moon's Journey", cover: "🌙", pages: ["Every night, the moon rises high above the rooftops and peeks into windows to check on sleeping children. She has done this for thousands of years and loves her job very much.", "One night she spotted a boy named Leo sitting at his window, wide awake. 'Why aren't you sleeping?' the Moon asked softly. Leo said he was afraid of the dark.", "'But I am always here,' said the Moon. 'Even when clouds hide me, I shine on. I'll watch over you all night.' Leo smiled and pulled up his blanket.","The Moon smiled back. Leo closed his eyes, and the Moon continued her gentle journey across the sky, watching over every sleeping child."] },
    { id: 3, title: "The Drowsy Dragon", cover: "🐉", pages: ["Dino the Dragon had a problem — his fire breath kept waking him up every time he yawned! Whoooosh! Flames would shoot out and light up the whole cave.", "The other dragons suggested counting clouds instead of sheep. 'One fluffy cloud... two fluffy clouds... three fluffy clouds...' Dino tried it and felt his eyes getting heavy.", "By cloud number seven, Dino was fast asleep, curled up with his tail around his nose. No more fiery yawns! Just peaceful, dreamy snores that made little smoke rings float to the ceiling."] },
    { id: 4, title: "Counting Stars", cover: "⭐", pages: ["Little Stella could never sleep until she had counted all the stars. 'But there are too many!' said her dad. 'Let's count them together,' he said, wrapping her in a soft blanket.", "'One... two... three...' They counted and counted. By the time they reached twenty-seven, Stella's eyes had drooped to half-mast.", "By thirty, she was asleep on her dad's shoulder, dreaming of a sky where each star had a name, and they all called out 'Goodnight, Stella!' as she floated among them."] },
    { id: 5, title: "The Cloud Pillow", cover: "☁️", pages: ["High above the world, there was a special cloud — softer than cotton, fluffier than anything — called the Dream Cloud. Every night it floated down to pick up children who couldn't sleep.", "Maya felt it drift beneath her window. It was warm and smelled like vanilla. She climbed on and lay down. The cloud rocked her gently, like a boat on a still lake.", "As it carried her through the starry sky, Maya saw shooting stars and friendly owls waving. By the time it returned her to her bed, she was already deep in the most peaceful sleep she'd ever had."] },
    { id: 6, title: "Goodnight Forest", cover: "🌲", pages: ["In the deep, quiet forest, every creature had a bedtime routine. The rabbits fluffed their burrows. The foxes curled their bushy tails around their kits. The owls tucked their heads under their wings.", "One little firefly named Flick had forgotten how to make his light stop glowing. 'I'm keeping everyone awake!' he worried. The wise old frog said, 'Think of something peaceful. Close your eyes and breathe slowly.'", "Flick thought of lily pads, and gentle rain, and the sound of a babbling brook. His light dimmed... dimmed... and went out. And the whole forest said together: Goodnight."] },
    { id: 7, title: "The Sleepy Lighthouse", cover: "🏮", pages: ["Every lighthouse keeper tells stories about the lighthouse that fell asleep — the one on Rocky Point. Every night it blinked its light to warn the ships, but one night it felt so tired.", "'I just need five minutes,' it yawned, and its beam flickered low. The little fish saw this and swam up, splashing water on the light. 'Stay awake just a little longer!'", "The lighthouse agreed. It stayed bright until all the ships were safely to shore. Then, as dawn broke, it finally let its light rest — because even lighthouses need sleep."] },
    { id: 8, title: "Lullaby River", cover: "🎵", pages: ["The Lullaby River ran quietly through Dreamton village, and its water made the most soothing sound — not a rush or a roar, but a gentle hum like a song.", "Children who couldn't sleep would sit at its bank and listen. The river sang of green meadows, of butterflies, of warm sunshine on a lazy afternoon. One by one, their eyes would close.", "The river never stopped singing. It sang all through the night, carrying sleepy children gently into the land of sweet dreams, where tomorrow was always the best day yet."] },
  ],
  moral: [
    { id: 9, title: "The Helpful Turtle", cover: "🐢", pages: ["Tully the Turtle moved slowly — everyone knew that. But he never missed a chance to help. When the rabbit dropped her basket, Tully was there. When the bird's nest fell, Tully helped rebuild it.", "'You're so slow,' the rabbit said once. 'How do you get anything done?' Tully smiled. 'I get the right things done.'", "When a great storm trapped all the animals, it was Tully — slow, steady Tully — who had already built a safe shelter. 'He who prepares,' said the wise owl, 'is faster than he who rushes.'"] },
    { id: 10, title: "The Honest Fox", cover: "🦊", pages: ["Finn the Fox found a golden coin on the road. It wasn't his — he'd seen it fall from the old badger's pocket. He could keep it. No one would ever know.", "But Finn thought about the badger, who worked so hard. He ran all the way back. 'This is yours,' he said, dropping it into the badger's paw. The badger looked amazed.", "'I was going to buy medicine for my sick wife,' the badger said, with tears in his eyes. He gave Finn a warm loaf of bread in thanks. 'Honesty,' Finn thought, 'is the greatest treasure.'"] },
    { id: 11, title: "The Kind Giant", cover: "🏔️", pages: ["Everyone was scared of the giant on the hill. He was enormous — his footsteps made the ground shake. But no one had ever actually met him.", "One day, a small mouse fell into a deep hole. She called for help, but no one came. Then a giant hand reached down. It was him. He set her gently on the grass, then walked away without a word.", "Word spread. Animals who had been afraid came to thank him. They found he was lonely — never mean, just misunderstood. They invited him to their harvest feast, and he came, carrying all the food in one trip."] },
    { id: 12, title: "The Sharing Sunflower", cover: "🌻", pages: ["Sunny the Sunflower grew taller than all the others and got the most sunshine. The small flowers around her struggled to grow in her shadow.", "At first Sunny felt proud. But as the little flowers wilted, she felt sad. She began to bend her stem — just a little — so sunlight could reach the others too.", "The bees who visited said she was the wisest flower in the field. 'But you give up some sun,' said a daisy. 'I have more than enough,' said Sunny. 'Sharing makes us all grow.'"] },
    { id: 13, title: "Two Brothers and the Well", cover: "🏺", pages: ["Two brothers shared a well. The older brother took more than his share, leaving little for the younger. One dry summer, the well almost ran out.", "'If you had shared,' said the younger brother quietly, 'we'd have learned to conserve together and both had enough.' The older brother had no answer.", "They sat in silence. Then the older brother carried a bucket to the river — far away — for his younger brother. It was hard work. 'Now I understand,' he said. From that day on, they shared everything equally."] },
    { id: 14, title: "The Greedy Fish", cover: "🐟", pages: ["Flash was the fastest fish in the pond and always ate first — sometimes eating food meant for others. The other fish were often hungry.", "One day, Flash got stuck trying to fit through a small gap to reach more food. He was too full to squeeze through. He called for help, but the others hesitated.", "Then the kind old carp swam over and helped him free. 'Why?' asked Flash. 'Because kindness isn't just for those who deserve it,' said the carp. Flash never ate more than his share again."] },
    { id: 15, title: "The Patient Rabbit", cover: "🐰", pages: ["Rosa the Rabbit planted carrot seeds in spring. Every day her friends asked, 'Are they ready yet?' Every day she said, 'Not yet. Good things take time.'", "The fox tried to hurry his own seeds by watering too much — they drowned. The bear dug his up to check — they never grew. Rosa tended hers with patience.", "When autumn came, Rosa had a full basket of bright, beautiful carrots. She shared them with everyone — even those who had laughed at her waiting. 'Patience,' she said, 'is the best recipe.'"] },
    { id: 16, title: "The Brave Little Ant", cover: "🐜", pages: ["Pip the Ant was the smallest in the colony. When a great log blocked their path home, all the bigger ants gave up. 'It's impossible,' they said.", "'Let's try together,' said Pip. The ants laughed — she was so small! But Pip started pushing. One ant joined. Then another. Then all of them.", "Slowly, the log rolled away. 'How did you know we could do it?' they asked. 'I didn't,' said Pip. 'But doing something together is always worth trying.'"] },
  ],
  adventure: [
    { id: 17, title: "The Brave Knight", cover: "⚔️", pages: ["Sir Leo was the smallest knight in the kingdom. His armour was too big and his horse was a small pony. Everyone doubted him — but not Princess Zara.", "'The village is missing its laughter,' she told him. 'Someone has stolen the Golden Joke Book!' Leo set off at once on his pony, rattling bravely down the road.", "He found the trickster goblin who had taken the book, not to be mean — but because he'd never learned to laugh himself. Leo read him a joke. The goblin giggled. And then Leo gave him the book to keep, because the village's laughter had never really been in the pages."] },
    { id: 18, title: "The Treasure Map", cover: "🗺️", pages: ["Nina found the map in her grandmother's attic — yellow and crinkled, with a big red X at the end of a dotted trail. She grabbed her backpack and set off.", "The trail led through the rose garden (where thorns tried to stop her), across the wobbly bridge (where she had to step very carefully), and up the hill behind the library.", "Under the old oak tree she dug and found a tin box. Inside: a letter from her grandmother as a little girl, and a note that read: 'The real treasure is the adventure itself. Love, Gran.' Nina smiled and kept the map forever."] },
    { id: 19, title: "Jungle Explorer", cover: "🌴", pages: ["Marco had read every book about jungles and had always dreamed of exploring one. When his school trip went to the botanical gardens, he quietly slipped away from the group.", "'I'll be a real explorer!' he thought. But the paths twisted, and soon he was lost among tall ferns and giant flowers.", "Fortunately, he remembered what his books said: follow water downstream. He found a tiny stream and followed it back to the main path — where his teacher was very relieved to see him. Marco wrote about it in his journal that night, adding: 'Explorers also tell someone where they're going.'"] },
    { id: 20, title: "The Lost Key", cover: "🗝️", pages: ["The key to the Starlight Gate had been lost for one hundred years. Without it, the gate remained locked and the festival could not begin. Young Pip was given one day to find it.", "She searched the old clocktower (full of pigeons), the bottom of the well (full of echoes), and the baker's attic (full of old pies). Nothing.", "Finally she asked the oldest person in town — Grandma Bett, who said quietly, 'Have you checked your own heart?' Pip didn't understand — until she turned out her coat pocket and found a key she'd picked up weeks ago, not knowing what it was. The gate swung open. The festival began."] },
    { id: 21, title: "Ocean Voyage", cover: "⛵", pages: ["Captain Coral, age nine, built her raft from fallen branches and set off across the lake that everyone called the Endless Sea.", "A storm of wind (really just a big gust) nearly toppled her. A sea monster (really a very large catfish) bumped her from below. And the fog rolled in thick, hiding the far shore.", "Coral used the stars — just like her dad had taught her — to steer safely. She landed exactly where she'd planned. On the shore was her little brother, who had followed her adventure from the bank. 'You did it!' he cheered."] },
    { id: 22, title: "Mountain Quest", cover: "🏔️", pages: ["The summit of Mount Pebble was just a hill — but to six-year-old Sam, it was Everest. He had tried twice and turned back. Today, he was going all the way.", "His legs ached at the halfway point. The wind blew at three-quarters. He sat on a rock and almost quit. Then he saw a beetle, no bigger than a pea, slowly climbing the same rock. It didn't stop.", "'If you can do it,' Sam told the beetle, 'so can I.' He stood up and kept climbing. He reached the top just as the sun was setting. It was the most beautiful thing he'd ever seen."] },
    { id: 23, title: "The Magic Door", cover: "🚪", pages: ["Elsa found a small green door at the back of the library. It was only half her size. A sign on it read: 'Curious minds only.'", "She crouched and went through — and found herself in a room made entirely of books. The books floated. Pages fluttered like wings. Characters walked around between shelves, waving at her.", "A small girl made of words walked up. 'Welcome,' she said. 'Every story is a door. You just have to be curious enough to open it.' Elsa spent what felt like years inside — but when she came back out, not a minute had passed."] },
    { id: 24, title: "Space Rangers", cover: "🚀", pages: ["The Space Rangers were a team of three: Zara the navigator, Oli the engineer, and Jay the pilot. Their mission: rescue a lost satellite that was drifting toward the sun.", "Their ship's engine sputtered near Mars. Oli fixed it with a piece of chewing gum and a rubber band. Their map glitched past Jupiter. Zara drew a new one from memory.", "They found the satellite, guided it home, and made it back before dinner. 'Was it dangerous?' their mum asked. 'A little,' said Jay. 'But we had each other. That made it easy.'"] },
  ],
  fairy: [
    { id: 25, title: "The Golden Fish", cover: "🐠", pages: ["A fisherman caught a golden fish who could grant one wish. 'Please!' said the fish. 'Wish for something good!' The fisherman thought carefully.", "His neighbour had a sick child and no money for medicine. His friend's house had burned down. The village well had run dry. Three problems — but only one wish.", "'I wish that everyone in this village has what they truly need,' he said. The fish glowed, and disappeared. The sick child healed. The house rebuilt itself. The well filled with clear water.", "The fisherman went home with nothing extra — and everything he needed."] },
    { id: 26, title: "The Singing Bird", cover: "🐦", pages: ["The queen had heard of a bird whose song could cure sadness. She sent her best knights to capture it. One by one, they returned empty-handed.", "Then a young gardener's daughter went, alone, with no armour or weapon. She found the bird in a silver cage, already caught by someone else — a lonely old woman who didn't know the bird was magic.", "'Her loneliness is sadder than any sadness the bird can cure,' the girl thought. She stayed and talked with the old woman — for days, for weeks. When she left, the old woman was happy. And the bird sang so beautifully that even the trees danced."] },
    { id: 27, title: "The Wishing Well", cover: "🪙", pages: ["In the centre of town stood the wishing well, and everyone used it. 'I wish for gold!' 'I wish for fame!' 'I wish for beauty!' The well gave them all — and none of them were happy.", "One girl named Iris came and sat at the edge of the well for a long time. She didn't throw a coin. 'Don't you want to wish?' asked the well. 'I'm thinking about what I really want,' she said.", "'I wish for wisdom to know what truly matters,' she finally said. The well was silent for a moment — then glowed brighter than it ever had. 'That,' it said, 'is the first wish in a hundred years I was happy to grant.'"] },
    { id: 28, title: "Thumbelina's Journey", cover: "🌸", pages: ["Thumbelina was no bigger than a thumb, and she lived in a flower. One rainy night, a frog found her and wanted her to marry his son. She escaped on a lily pad, drifting downstream.", "She met a butterfly who carried her to a meadow, a mouse who gave her shelter through winter, and a mole who offered her a safe home underground — but also a life without sunlight.", "Just when things felt darkest, a tiny fairy prince found her. He was just her size. 'Where do you belong?' he asked. She looked at the sky, the flowers, the sunshine. 'Here,' she said. And she finally was."] },
    { id: 29, title: "The Glass Mountain", cover: "🏔️", pages: ["On top of the Glass Mountain sat a golden apple. Whoever reached the top could marry the princess. Knights in armour slid back down. Merchants tried with ropes and fell. None could climb it.", "A farm boy called Ash arrived with only a pair of old leather boots. He studied the mountain for three days, not trying to climb — just watching.", "He noticed the mountain grew warmer at noon, and the glass softened just slightly. He climbed at noon, gripping the soft glass, and reached the top. He left the apple there. 'I didn't come for the prize,' he told the princess. 'I came to see if I was brave enough to try.'"] },
    { id: 30, title: "The Three Tasks", cover: "✨", pages: ["The fairy queen set three tasks for those who wished to enter her realm. First: count every grain of sand on the shore. Second: weave cloth from moonlight. Third: find something that has no shadow.", "A boy named Tom thought carefully. He placed a jar of sand at the queen's feet. 'I counted one, and the rest are equal. Here is one of each.' He brought a moonlit night and her own reflection as the cloth. And for the last task, he brought kindness — which is everywhere and casts no shadow.", "The fairy queen smiled. 'You solved my tasks with wisdom instead of force. That is exactly who we need here.'"] },
    { id: 31, title: "The Enchanted Garden", cover: "🌷", pages: ["Lily's grandmother left her a key and a map to an enchanted garden. The garden had been sleeping for years — its flowers faded, its fountains dry, its colour gone.", "'To wake it,' the map said, 'bring what the garden has lost.' Lily thought: what does a garden lose? She remembered her grandmother saying, 'A garden without children's laughter is just an empty field.'", "Lily gathered her friends. They laughed and ran and played. With every laugh, a flower bloomed. With every footstep, the fountain began to trickle. By evening, the garden blazed with colour again — and it never fell asleep again."] },
    { id: 32, title: "The Silver Shoes", cover: "👟", pages: ["The silver shoes had been in the cobbler's window for years. Everyone wanted them — they were beautiful. But the cobbler said they could only be bought with a good deed, not gold.", "A rich merchant offered a sack of coins. No. A countess offered jewels. No. A little boy came in with muddy boots, having spent his day helping his neighbour plant her garden.", "The cobbler smiled and held out the shoes. 'These are yours.' The boy stared. 'But I have no money.' 'You already paid,' said the cobbler. 'And they'll fit perfectly — they always fit the right person.'"] },
  ],
  horror: [
    { id: 33, title: "The Friendly Ghost", cover: "👻", pages: ["Everyone in Spookyville was afraid of the old haunted house — except Maya. She walked right up to the front door and knocked. A ghost floated through the wall and screamed.", "Maya waved cheerfully. The ghost blinked. No one had ever waved at him before. He forgot to be scary.", "'I'm Boo,' he said, floating down to her level. 'I just want someone to play with.' Maya grinned. 'I know all the best games!' And from that day on, Boo spent his time being helpful instead of scary — though he kept the spooky house, because he loved it."] },
    { id: 34, title: "The Haunted Treehouse", cover: "🏚️", pages: ["Everyone said the old treehouse at the end of Oak Street was haunted. Strange lights. Weird sounds. Nobody went near it. Until Rafi did.", "He climbed up slowly. The stairs creaked. Inside: a collection of old jars, each one glowing softly with a captured firefly.", "A note on the wall said: 'Freed fireflies bring luck.' Rafi opened all the jars. The fireflies streamed out into the night sky, making patterns like tiny stars. Then the sounds and lights stopped forever. It hadn't been a haunting — just fireflies trying to get home."] },
    { id: 35, title: "The Pumpkin Town", cover: "🎃", pages: ["Pumpkin Town came alive every Halloween — but this year, the pumpkins were worried. The spiders' webs had blown away, the bats had gone south, and the cauldron had a crack.", "Head Pumpkin Percy called a meeting. 'Halloween is tomorrow and we're not ready!' But rather than panic, the pumpkins each took one job. Some carved new faces. Others strung up leaves for decorations.", "That Halloween was different — warmer, softer, and more beautiful. Children loved it even more. Percy learned that when things go wrong, working together makes them go wonderfully right."] },
    { id: 36, title: "The Shadow Puppet", cover: "🫥", pages: ["Every night, Sam's shadow would do something different from Sam. When Sam sat still, the shadow danced. When Sam waved, the shadow pointed. Sam was very confused.", "Sam's mum said, 'Maybe your shadow is showing you what you really want to do.' Sam thought about it. When he sat through a boring meeting, his shadow leapt and twirled — because Sam wished he was dancing.", "'Okay,' said Sam, 'I'll listen to you.' He started dancing more. His shadow and he matched perfectly again — and Sam was much, much happier."] },
    { id: 37, title: "The Dark Forest", cover: "🌑", pages: ["The Dark Forest was scary because of the shadows — they moved when the wind blew, and the sounds were all new and strange. Little Wolf had to cross it to get home.", "She stopped and listened: an owl, a cricket, a distant frog. All familiar sounds, just louder and closer. She looked at the shadows: trees, swaying branches, her own silhouette.", "'It's not the dark that's scary,' she realised, 'it's not knowing what's in it.' She walked slowly, learning the forest's sounds, and crossed safely. She named three stars she saw through the canopy and came back the next night just to look at them."] },
    { id: 38, title: "The Witch's Garden", cover: "🌿", pages: ["Everyone called her a witch because her garden was full of strange, twisty plants that smelled odd. But Cora had lost her ball in that garden and needed it back.", "She knocked on the gate. A tall woman with wild grey hair opened it. The garden was full of herbs and unusual flowers — beautiful, actually, up close.", "'That's my lavender,' the woman said proudly, showing Cora around. 'And that's valerian — it helps people sleep. And that's mint for upset tummies.' She was a healer, not a witch — just misunderstood. She gave Cora the ball and some dried lavender to help with bad dreams."] },
    { id: 39, title: "The Magic Mirror", cover: "🪞", pages: ["The mirror in Gran's attic showed something different every time you looked. Petra looked once and saw herself as a great explorer. She looked again and saw herself as a scientist.", "She showed her brother. He saw a chef in one look and a painter in the next. They argued about what it meant. Gran came upstairs.", "'It shows,' said Gran, 'not who you are, but who you could become — any of them, all of them, none of them. It reminds us we are not yet finished.' Petra looked one last time and this time just saw herself, smiling back."] },
    { id: 40, title: "The Halloween Parade", cover: "🕯️", pages: ["The Halloween Parade was the best night of the year — costumes, candy, lanterns, music. But this year it was cancelled because of rain. The children were heartbroken.", "A girl named Nora said, 'We do the parade inside, then.' She turned her hallway into the parade route with fairy lights and decorations. Every child on the street came in their costumes.", "They paraded through every room of her house, with music and lanterns. Her cat wore a tiny ghost hat. Her dad wore a banana costume. It was the best Halloween Parade ever — because they made it happen anyway."] },
  ],
};

export default function Storybook() {
  const [activeCategory, setActiveCategory] = useState("bedtime");
  const [readingStory, setReadingStory] = useState<any>(null);
  const [currentPage, setCurrentPage] = useState(0);
  const [coloringMode, setColoringMode] = useState(false);

  const stories = STORIES[activeCategory] || [];
  const category = CATEGORIES.find(c => c.id === activeCategory)!;

  const openStory = (story: any) => {
    setReadingStory(story);
    setCurrentPage(0);
    setColoringMode(false);
  };

  const closeStory = () => {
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
            <div className={`bg-gradient-to-br ${category.bg} rounded-[1.5rem] aspect-square flex items-center justify-center text-6xl mb-4 group-hover:scale-105 transition-transform`}>
              {story.cover}
            </div>
            <h3 className="text-base font-black text-center text-gray-800 leading-tight">{story.title}</h3>
            <p className="text-xs text-center text-gray-400 font-semibold mt-1">{story.pages.length} pages</p>
          </motion.div>
        ))}
      </motion.div>

      <AnimatePresence>
        {readingStory && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 md:p-8"
          >
            <motion.div
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              className="bg-[#FFF9E6] w-full max-w-4xl max-h-[92vh] rounded-[3rem] shadow-2xl overflow-hidden flex flex-col border-8 border-white relative"
            >
              <div className="p-4 bg-white/70 backdrop-blur-md border-b-4 border-white flex justify-between items-center sticky top-0 z-10 shrink-0">
                <button onClick={closeStory} className="p-3 bg-white rounded-full hover:bg-gray-100 text-gray-600 shadow-sm">
                  <ArrowLeft size={26} />
                </button>
                <h2 className="text-xl md:text-2xl font-black text-center flex-1 mx-2">{readingStory.title}</h2>
                <button
                  onClick={() => setColoringMode(!coloringMode)}
                  className={`p-3 rounded-full shadow-sm transition-all mr-2 ${coloringMode ? 'bg-pink-500 text-white scale-110' : 'bg-white text-gray-600 hover:bg-pink-50'}`}
                  title={coloringMode ? "Back to Reading" : "Colouring Mode"}
                >
                  <Paintbrush size={22} />
                </button>
                <button onClick={closeStory} className="p-3 bg-white rounded-full hover:bg-gray-100 text-gray-600 shadow-sm">
                  <X size={26} />
                </button>
              </div>

              {coloringMode ? (
                <ColourCanvas story={readingStory} onClose={() => setColoringMode(false)} />
              ) : (
                <div className="flex-1 overflow-y-auto p-8 md:p-12">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={currentPage}
                      initial={{ opacity: 0, x: 40 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -40 }}
                      transition={{ duration: 0.3 }}
                    >
                      <div className="flex justify-center mb-8">
                        <div className={`w-36 h-36 bg-gradient-to-br ${category.bg} rounded-[2rem] flex items-center justify-center text-7xl shadow-md border-4 border-white`}>
                          {readingStory.cover}
                        </div>
                      </div>
                      <p className="text-xl md:text-2xl leading-relaxed text-gray-800 font-medium text-center">
                        {readingStory.pages[currentPage]}
                      </p>
                    </motion.div>
                  </AnimatePresence>

                  <div className="flex items-center justify-between mt-10">
                    <button
                      onClick={() => setCurrentPage(p => Math.max(0, p - 1))}
                      disabled={currentPage === 0}
                      className="px-8 py-4 rounded-full font-black text-lg bg-white shadow-md disabled:opacity-30 hover:bg-gray-50 transition-all"
                    >
                      ← Back
                    </button>
                    <div className="flex gap-2">
                      {readingStory.pages.map((_: any, i: number) => (
                        <button
                          key={i}
                          onClick={() => setCurrentPage(i)}
                          className={`w-3 h-3 rounded-full transition-all ${i === currentPage ? 'bg-primary scale-125' : 'bg-gray-300'}`}
                        />
                      ))}
                    </div>
                    <button
                      onClick={() => setCurrentPage(p => Math.min(readingStory.pages.length - 1, p + 1))}
                      disabled={currentPage === readingStory.pages.length - 1}
                      className="px-8 py-4 rounded-full font-black text-lg bg-primary text-white shadow-md disabled:opacity-30 hover:opacity-90 transition-all"
                    >
                      Next →
                    </button>
                  </div>
                </div>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function ColourCanvas({ story, onClose }: { story: any; onClose: () => void }) {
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
    <div className="flex flex-col h-full">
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
