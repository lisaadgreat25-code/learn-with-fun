import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { PenTool, Beaker, BookA, Palette, Puzzle, ArrowLeft, X } from "lucide-react";

const CATEGORIES = [
  { id: "math", name: "Math", icon: PenTool, color: "bg-blue-400", bg: "from-blue-100 to-blue-50" },
  { id: "science", name: "Science", icon: Beaker, color: "bg-green-400", bg: "from-green-100 to-green-50" },
  { id: "english", name: "English", icon: BookA, color: "bg-red-400", bg: "from-red-100 to-red-50" },
  { id: "art", name: "Art & Craft", icon: Palette, color: "bg-purple-400", bg: "from-purple-100 to-purple-50" },
  { id: "puzzles", name: "Puzzles", icon: Puzzle, color: "bg-yellow-500", bg: "from-yellow-100 to-yellow-50" },
];

const WORKBOOKS: Record<string, Array<{id:string; title:string; cover:string; pages:string[]}>> = {
  math: [
    { id:"m1", title:"Count to 10", cover:"1️⃣", pages:["Let's count together! 1, 2, 3, 4, 5 — use your fingers!", "6, 7, 8, 9, 10 — you did it! Can you count backwards now?", "Draw circles to count: draw 3 circles, then 4 circles. How many altogether?"] },
    { id:"m2", title:"Shapes Everywhere", cover:"⭕", pages:["Look around you — can you find a circle? Plates, wheels, and the sun are circles!", "Squares have 4 equal sides. Windows and picture frames are squares!", "Triangles have 3 sides. Can you spot a triangle in your home?", "Practice drawing: circle, square, triangle, rectangle."] },
    { id:"m3", title:"Simple Addition", cover:"➕", pages:["Addition means putting things together. 1 apple + 1 apple = 2 apples!", "2 + 3 = ? Draw 2 stars then 3 more stars. Count them all!", "Try these: 1+1=? 2+2=? 3+1=? 4+2=?", "Now use your fingers: hold up 3 fingers and 4 more. Count them all!"] },
    { id:"m4", title:"Subtraction Fun", cover:"➖", pages:["Subtraction means taking away. 5 cookies minus 2 cookies = 3 cookies!", "5 - 2 = ? Draw 5 circles, cross out 2. How many are left?", "Try these: 4-1=? 5-3=? 6-2=? 8-4=?", "Story problem: You had 7 balloons but 3 flew away. How many do you have?"] },
    { id:"m5", title:"Bigger & Smaller", cover:"📏", pages:["Which is bigger: an elephant or a mouse? Which is smaller: a book or a house?", "Circle the bigger number: 3 or 7? ... 12 or 5? ... 9 or 9?", "Put these in order from smallest to biggest: 5, 2, 8, 1, 6", "Draw two animals — one big, one small. Label them!"] },
    { id:"m6", title:"Number Patterns", cover:"🔢", pages:["Patterns repeat! Red, Blue, Red, Blue — what comes next?", "2, 4, 6, 8 — these are even numbers. Can you keep going?", "1, 3, 5, 7 — these are odd numbers! What comes next?", "Make your own pattern with shapes or numbers!"] },
    { id:"m7", title:"Telling Time", cover:"🕐", pages:["A clock has two hands — a short one for hours and a long one for minutes.", "When the long hand is at 12, we say 'o'clock'. 3 o'clock means... play time!", "When both hands point to 12, it's 12 o'clock — lunchtime!", "Practice: draw a clock showing 2 o'clock, 6 o'clock, and 9 o'clock."] },
    { id:"m8", title:"Money Math", cover:"💰", pages:["Coins have different values. A penny is 1 cent. A nickel is 5 cents.", "A dime is 10 cents! A quarter is 25 cents — that's a lot!", "2 pennies + 1 nickel = 7 cents. Can you add coins?", "If something costs 10 cents and you have a dime — you have exactly enough!"] },
  ],
  science: [
    { id:"s1", title:"The Water Cycle", cover:"💧", pages:["Water travels in a big circle called the water cycle!", "The sun warms water in oceans and lakes. It turns to vapour and rises — this is evaporation.", "Up in the sky, vapour cools and forms clouds — this is condensation.", "When clouds get heavy, water falls as rain or snow — this is precipitation. Then it starts again!"] },
    { id:"s2", title:"Animal Habitats", cover:"🐘", pages:["A habitat is the home where an animal lives. It has everything the animal needs!", "Fish live in water. Birds live in trees. Polar bears live in the icy Arctic.", "The rainforest is home to colourful frogs, monkeys, and jaguars!", "Draw an animal and its perfect habitat. What does your animal need to survive?"] },
    { id:"s3", title:"Plants & Flowers", cover:"🌱", pages:["Plants need 4 things: sunlight, water, soil, and air!", "A seed grows roots first, then a stem, then leaves, then flowers.", "Flowers make seeds so new plants can grow — it's a cycle!", "Grow your own: put a bean seed in a wet paper towel and watch it sprout!"] },
    { id:"s4", title:"Weather Watcher", cover:"🌤️", pages:["Weather tells us what the air is like outside. Is it sunny, cloudy, rainy, or windy?", "Clouds come in shapes: fluffy cumulus, flat stratus, and wispy cirrus.", "Thunder is the sound lightning makes! Lightning is electricity in the sky.", "Keep a weather diary for one week. Draw the weather each day!"] },
    { id:"s5", title:"Bugs & Insects", cover:"🐛", pages:["Insects have 6 legs and 3 body parts: head, thorax, and abdomen.", "Butterflies start as eggs, then caterpillars, then chrysalises, then butterflies!", "Ants live in colonies and work together. One queen lays all the eggs.", "Find a bug outside and draw it. Count its legs — is it an insect?"] },
    { id:"s6", title:"Space & Stars", cover:"⭐", pages:["Our solar system has 8 planets orbiting the sun. Earth is the third one!", "The sun is a star — a huge ball of burning gas that gives us light and warmth.", "The moon orbits Earth. It takes about 29 days to go all the way around!", "Stars are very far away. When you see a shooting star, make a wish!"] },
    { id:"s7", title:"My Body", cover:"🫀", pages:["Your body is amazing! You have over 200 bones holding you together.", "Your heart pumps blood around your body all day and night — even while you sleep!", "Your lungs breathe air in and out about 20,000 times every day.", "Your brain is in charge of everything — it never stops working, not even at night!"] },
    { id:"s8", title:"Sink or Float", cover:"⚗️", pages:["Some objects sink in water, some float! Can you guess which is which?", "A rubber duck floats! A coin sinks. A leaf floats. A rock sinks.", "Objects float when they are lighter than the water they push away.", "Try it: find 5 objects at home. Predict: sink or float? Then test them!"] },
  ],
  english: [
    { id:"e1", title:"ABC Safari", cover:"🔤", pages:["A is for Alligator! B is for Bear! C is for Cat! Can you say them all?", "D is for Dog, E is for Elephant, F is for Fox!", "G is for Giraffe, H is for Horse, I is for Iguana!", "J, K, L, M, N, O, P — sing the alphabet song to remember them all!"] },
    { id:"e2", title:"Sight Words", cover:"👁️", pages:["Some words are so common we learn to recognise them on sight!", "THE, AND, IS, IT, IN, ON, AT, HE, SHE — practice these!", "I CAN RUN. I CAN JUMP. I CAN READ.", "Practice reading: THE CAT SAT ON THE MAT."] },
    { id:"e3", title:"Rhyme Time", cover:"🎵", pages:["Rhyming words sound the same at the end! CAT rhymes with HAT!", "CAR — STAR — JAR. Can you think of more?", "PIG — BIG — DIG — FIG — WIG! All rhyme!", "Make up a rhyming poem: The sun is bright, it fills me with light..."] },
    { id:"e4", title:"Story Builder", cover:"📖", pages:["Every story has a beginning, middle, and end.", "Beginning: A girl named Luna found a magic hat.", "Middle: The hat made her float above her house!", "End: She landed safely and kept the hat for special days. Now you try!"] },
    { id:"e5", title:"Spelling Bee", cover:"🐝", pages:["Spelling means putting letters in the right order. C-A-T spells CAT!", "Short words: DOG, SUN, CUP, PEN, BED, TOP", "Longer words: HOUSE, JUMP, PLAY, FISH, BIRD, RAIN", "Can you spell your own name? Spell three things in your room!"] },
    { id:"e6", title:"Punctuation Park", cover:"❓", pages:["Punctuation marks help us read sentences correctly!", "A full stop (.) means the sentence is done. I like apples.", "A question mark (?) means we're asking something. Do you like apples?", "An exclamation mark (!) shows excitement. I love apples!"] },
    { id:"e7", title:"Reading Comprehension", cover:"📚", pages:["Ben went to the park. He saw a red kite flying high. He ran to fly his own kite.", "Questions: Where did Ben go? What did he see? What colour was the kite?", "Good readers ask: What happened? Why? What might happen next?", "Read a sentence then close your eyes and picture it. What do you see?"] },
    { id:"e8", title:"My Diary", cover:"✏️", pages:["A diary is a book where you write about your day and your feelings.", "Start with: Dear Diary, Today I...", "Write about something fun, something you learned, or something that made you happy.", "Draw a picture of your day next to your words. Diaries can have illustrations!"] },
  ],
  art: [
    { id:"a1", title:"Draw a Rainbow", cover:"🌈", pages:["Rainbows have 7 colours in order: Red, Orange, Yellow, Green, Blue, Indigo, Violet!", "Remember with: ROY G BIV", "Draw a big arch and colour each stripe. Start with red on the outside!", "Add clouds at each end and a sun peeking out. Beautiful!"] },
    { id:"a2", title:"Paper Folding", cover:"📄", pages:["Origami is the art of folding paper to make shapes — it comes from Japan!", "Start simple: fold a square diagonally to make a triangle.", "Fold the triangle again to make a smaller triangle. Now fold the corners up — it's a boat!", "Try making a paper hat: fold a rectangle in half, then fold the corners to the middle."] },
    { id:"a3", title:"Collage Art", cover:"✂️", pages:["Collage is art made by sticking different pieces together!", "Collect old magazines, tissue paper, fabric scraps, and leaves.", "Arrange them on a piece of card to make a picture. Glue them down.", "Try making a collage of your favourite animal or a sunny day!"] },
    { id:"a4", title:"Clay Shapes", cover:"🏺", pages:["Clay is soft and you can squish, roll, and press it into any shape!", "Roll clay into a ball — squeeze it gently. Roll it into a log shape.", "Flatten it into a pancake, then press shapes into it with objects.", "Make a mini bowl: press your thumb into a ball of clay and pinch the sides up."] },
    { id:"a5", title:"Nature Printing", cover:"🍂", pages:["Nature printing uses real leaves and flowers to make art!", "Collect leaves of different shapes. Lay them flat on paper.", "Cover with another piece of paper and rub a crayon or pencil over the top.", "The leaf's texture and veins will magically appear through the paper!"] },
    { id:"a6", title:"Watercolour Fun", cover:"🎨", pages:["Watercolour paint is mixed with water — the more water, the lighter the colour!", "Paint the paper first with plain water, then add paint — it spreads beautifully.", "Try wet-on-wet painting: paint blue and yellow while wet — they'll mix to green!", "Leave white spaces to look like sunlight on your watercolour painting."] },
    { id:"a7", title:"Mosaic Making", cover:"🟦", pages:["Mosaics are pictures made from tiny pieces of coloured material!", "Tear or cut coloured paper into small squares about 1cm each.", "Draw a simple shape — sun, fish, flower — on a piece of card.", "Fill in your shape by gluing the coloured squares inside it, leaving tiny gaps."] },
    { id:"a8", title:"Puppet Making", cover:"🎭", pages:["Make a sock puppet! Slip a sock over your hand and add button eyes.", "A paper bag puppet: draw a face on the folded bottom of a paper bag.", "Make a stick puppet: draw and cut out a character, then glue to a stick.", "Now put on a show! Make your puppet talk and tell a story to your family."] },
  ],
  puzzles: [
    { id:"p1", title:"Animal Puzzle", cover:"🦁", pages:["I have four legs, a mane, and I'm called the King of the Jungle. What am I? (Lion!)", "I have eight legs and make webs. What am I? (Spider!)", "I have a long neck and eat leaves from tall trees. What am I? (Giraffe!)", "I'm black and white and I love bamboo. What am I? (Panda!)"] },
    { id:"p2", title:"Number Maze", cover:"🔢", pages:["Start at 1 and find the path by following the numbers in order!", "1 → 2 → 3 → 4 → 5 → You made it to the treasure!", "Harder maze: 2 → 4 → 6 → 8 → 10 → Even numbers lead the way!", "Try counting backwards: 10 → 9 → 8 → 7 → 6 → 5 → 4 → 3 → 2 → 1 → Blast off!"] },
    { id:"p3", title:"Word Search", cover:"🔍", pages:["Look for hidden words going across or down!", "Find these words: CAT, DOG, SUN, HAT, RUN, FUN", "Words can hide inside longer words: the word 'HE' hides inside 'THERE'", "Can you create your own word search? Hide 3 words for a friend to find!"] },
    { id:"p4", title:"Pattern Match", cover:"🔴", pages:["Which shape comes next? Circle, Square, Circle, Square, Circle, ___?", "What continues this pattern? Red, Blue, Red, Blue, Red, ___?", "What's the rule? 1, 2, 4, 8, ___? (Double each time! Answer: 16)", "Make your own pattern using two colours and two shapes!"] },
    { id:"p5", title:"Connect the Dots", cover:"🔵", pages:["Start at dot number 1 and draw a line to dot 2, then 3, then 4...", "Keep going in order until you reach the last dot. A picture will appear!", "Try this: connect A to B to C to D to E to F. What shape do you see?", "Draw your own connect-the-dots picture for a friend to solve!"] },
    { id:"p6", title:"Shadow Match", cover:"🌑", pages:["Every object has a shadow that shows its shape. Can you match them?", "Look at the shadow: it has 4 legs, floppy ears, and a wagging tail. It's a... dog!", "Round shadow with a stem: apple! Triangle shadow with a base: mountain!", "Go outside on a sunny day and trace your own shadow on the pavement."] },
    { id:"p7", title:"Memory Match", cover:"🧠", pages:["Memory games make your brain stronger! Here's how to play:", "Lay cards face down in rows. Turn over two at a time.", "If they match, keep them! If not, turn them back over.", "Try to remember where cards are. The player with the most matches wins!"] },
    { id:"p8", title:"Riddle Time", cover:"🤔", pages:["I have hands but can't clap. I have a face but no nose. What am I? (A clock!)", "The more you take, the more you leave behind. What am I? (Footsteps!)", "I'm light as a feather but even the strongest person can't hold me for more than 5 minutes. (Breath!)", "What gets wetter the more it dries? (A towel!) Come up with your own riddle!"] },
  ],
};

export default function Workbook() {
  const [activeCategory, setActiveCategory] = useState("math");
  const [viewingItem, setViewingItem] = useState<any>(null);
  const [currentPage, setCurrentPage] = useState(0);
  const [uploads, setUploads] = useState<any[]>([]);

  useEffect(() => {
    const saved = localStorage.getItem("kids_app_uploads");
    if (saved) {
      try { setUploads(JSON.parse(saved)); } catch {}
    }
    const onStorage = () => {
      const s = localStorage.getItem("kids_app_uploads");
      if (s) { try { setUploads(JSON.parse(s)); } catch {} }
    };
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, []);

  const category = CATEGORIES.find(c => c.id === activeCategory)!;
  const items = WORKBOOKS[activeCategory] || [];

  const openItem = (item: any) => { setViewingItem(item); setCurrentPage(0); };

  return (
    <div className="p-6 max-w-5xl mx-auto w-full min-h-screen">
      <div className="flex items-center gap-4 mb-8">
        <div className="p-4 bg-secondary text-white rounded-full">
          <PenTool size={32} />
        </div>
        <h1 className="text-4xl md:text-5xl font-black text-foreground">Workbook Room</h1>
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
        {items.map((item, i) => (
          <motion.div
            key={item.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.06 }}
            whileHover={{ y: -8, scale: 1.03 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => openItem(item)}
            className="bg-white rounded-[2rem] p-5 shadow-xl border-4 border-white cursor-pointer group"
          >
            <div className={`bg-gradient-to-br ${category.bg} rounded-[1.5rem] aspect-square flex items-center justify-center text-6xl mb-4 group-hover:scale-105 transition-transform`}>
              {item.cover}
            </div>
            <h3 className="text-base font-black text-center text-gray-800 leading-tight">{item.title}</h3>
            <p className="text-xs text-center text-gray-400 font-semibold mt-1">{item.pages.length} pages</p>
          </motion.div>
        ))}

        {uploads.length > 0 && activeCategory !== "puzzles" && uploads.slice(0, 2).map((item: any) => (
          <motion.div
            key={item.id}
            whileHover={{ y: -8, scale: 1.03 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => openItem({ ...item, pages: [item.title] })}
            className="bg-white rounded-[2rem] p-5 shadow-xl border-4 border-dashed border-purple-300 cursor-pointer group"
          >
            <div className="bg-purple-50 rounded-[1.5rem] aspect-square flex items-center justify-center mb-4 overflow-hidden">
              {item.type === "image" && item.dataUrl
                ? <img src={item.dataUrl} className="object-cover w-full h-full" alt={item.title} />
                : <span className="text-5xl">📄</span>}
            </div>
            <h3 className="text-base font-black text-center text-gray-800 leading-tight truncate">{item.title}</h3>
            <p className="text-xs text-center text-purple-400 font-semibold mt-1">My Upload</p>
          </motion.div>
        ))}
      </motion.div>

      <AnimatePresence>
        {viewingItem && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-black/70 backdrop-blur-sm flex items-center justify-center p-4 md:p-8"
          >
            <motion.div
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              className="bg-[#FFF9E6] w-full max-w-3xl max-h-[90vh] rounded-[3rem] shadow-2xl flex flex-col border-8 border-white overflow-hidden"
            >
              <div className="p-4 bg-white/70 border-b-4 border-white flex justify-between items-center shrink-0">
                <button onClick={() => setViewingItem(null)} className="p-3 bg-white rounded-full hover:bg-gray-100 text-gray-600 shadow-sm"><ArrowLeft size={26} /></button>
                <h2 className="text-xl font-black text-center flex-1 mx-2">{viewingItem.title}</h2>
                <button onClick={() => setViewingItem(null)} className="p-3 bg-white rounded-full hover:bg-gray-100 text-gray-600 shadow-sm"><X size={26} /></button>
              </div>
              <div className="flex-1 overflow-y-auto p-8">
                {viewingItem.type === "image" && viewingItem.dataUrl ? (
                  <img src={viewingItem.dataUrl} alt={viewingItem.title} className="max-w-full max-h-full object-contain rounded-2xl mx-auto" />
                ) : viewingItem.pages ? (
                  <>
                    <AnimatePresence mode="wait">
                      <motion.p
                        key={currentPage}
                        initial={{ opacity: 0, x: 40 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -40 }}
                        className="text-xl md:text-2xl leading-relaxed text-gray-800 font-medium text-center"
                      >
                        {viewingItem.pages[currentPage]}
                      </motion.p>
                    </AnimatePresence>
                    <div className="flex items-center justify-between mt-8">
                      <button onClick={() => setCurrentPage(p => Math.max(0, p - 1))} disabled={currentPage === 0} className="px-6 py-3 rounded-full font-black bg-white shadow-md disabled:opacity-30">← Back</button>
                      <div className="flex gap-2">
                        {viewingItem.pages.map((_: any, i: number) => (
                          <button key={i} onClick={() => setCurrentPage(i)} className={`w-3 h-3 rounded-full transition-all ${i === currentPage ? "bg-primary scale-125" : "bg-gray-300"}`} />
                        ))}
                      </div>
                      <button onClick={() => setCurrentPage(p => Math.min(viewingItem.pages.length - 1, p + 1))} disabled={currentPage === viewingItem.pages.length - 1} className="px-6 py-3 rounded-full font-black bg-primary text-white shadow-md disabled:opacity-30">Next →</button>
                    </div>
                  </>
                ) : null}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
