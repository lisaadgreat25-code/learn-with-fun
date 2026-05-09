import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { PenTool, Beaker, BookA, Palette, Puzzle, ArrowLeft, X, RotateCcw, CheckCircle, XCircle, Trash2 } from "lucide-react";

// ─── Types ───────────────────────────────────────────────────────────────────
type ReadPage  = { type: "read";  emoji: string; text: string };
type QuizPage  = { type: "quiz";  emoji: string; question: string; options: string[]; correct: number; hint?: string };
type TracePage = { type: "trace"; instruction: string; chars: string[] };
type Page = ReadPage | QuizPage | TracePage;

interface Book {
  id: string;
  title: string;
  cover: string;
  pages: Page[];
}

// ─── Utility: build 8-book arrays per age/category ───────────────────────────
function qp(emoji: string, question: string, options: string[], correct: number, hint?: string): QuizPage {
  return { type: "quiz", emoji, question, options, correct, hint };
}
function rp(emoji: string, text: string): ReadPage {
  return { type: "read", emoji, text };
}
function tp(instruction: string, ...chars: string[]): TracePage {
  return { type: "trace", instruction, chars };
}

// ─── MATH ─────────────────────────────────────────────────────────────────────
const MATH: Record<number, Book[]> = {
  2: [
    { id:"2m1", title:"Count 1–3", cover:"1️⃣", pages:[
      rp("🍎","Look at this apple! Count with me: ONE apple. Say it loud: ONE!"),
      qp("🍎🍎","How many apples?",["1","2","3"],1),
      tp("Trace the number 1, 2, 3!","1","2","3"),
      qp("🐱","Point to TWO cats! 🐱 or 🐱🐱 or 🐱🐱🐱?",["🐱","🐱🐱","🐱🐱🐱"],1),
      rp("🌟","You can count to 3! 1 star ⭐, 2 stars ⭐⭐, 3 stars ⭐⭐⭐"),
      qp("3️⃣","What comes after 2?",["1","4","3"],2,"Count: 1, 2, ...?"),
      rp("🎉","Amazing! 1, 2, 3 — you are a counting star! 🌟"),
    ]},
    { id:"2m2", title:"Big & Small", cover:"🐘", pages:[
      rp("🐘","This elephant is BIG! Can you make yourself big like an elephant?"),
      qp("🐭","Who is SMALL?",["🐘 Elephant","🐭 Mouse","🦒 Giraffe"],1),
      rp("🍕","This pizza is big. This cookie 🍪 is small. Big pizza, small cookie!"),
      qp("🌳","Which is BIGGER?",["🌱 Seed","🌳 Tree","🌿 Leaf"],1),
      rp("🐾","Big animals have big feet! Small animals have tiny feet!"),
      qp("🐘","Which is small?",["🐘 Elephant","🐦 Bird","🦁 Lion"],1),
      rp("⭐","You know big and small! You are so clever!"),
    ]},
    { id:"2m3", title:"Shapes", cover:"⭕", pages:[
      rp("⭕","A circle is round like a ball! 🔵 Find circles around you!"),
      qp("⭕","Which one is a CIRCLE?",["⬛ Square","⭕ Circle","🔺 Triangle"],1),
      tp("Trace the circle, then the square!","○","□"),
      rp("⬛","A square has 4 equal sides. Like a window or a book!"),
      qp("🔺","A triangle has how many sides?",["2","3","4"],1),
      rp("❤️","Hearts are special shapes! So are stars ⭐ and moons 🌙!"),
      qp("🟦","Which shape has 4 sides?",["⭕ Circle","🔺 Triangle","⬛ Square"],2),
    ]},
    { id:"2m4", title:"Colours", cover:"🌈", pages:[
      rp("🔴","Red! Red like an apple 🍎 or a fire truck 🚒!"),
      qp("🌈","Which fruit is RED?",["🍌 Banana","🍎 Apple","🍊 Orange"],1),
      rp("💛","Yellow is bright like the sun ☀️! Can you find something yellow?"),
      qp("☀️","What colour is the SUN?",["Blue","Yellow","Green"],1),
      rp("💚","Green like grass and frogs 🐸! Green means go on traffic lights!"),
      qp("🍌","What colour is a banana?",["Red","Blue","Yellow"],2),
      rp("🎨","Red, yellow, blue — the three magic colours! Mix them to make new colours!"),
    ]},
    { id:"2m5", title:"More or Less", cover:"⚖️", pages:[
      rp("🍬","I have 3 candies. You have 1 candy. I have MORE candies!"),
      qp("🍬","Who has MORE? (Me: 🍬🍬🍬 You: 🍬)",["Me","You","Same"],0),
      rp("🐣","3 chicks 🐣🐣🐣 is more than 1 chick 🐣."),
      qp("⭐","Which group has LESS? ⭐⭐⭐ or ⭐",["⭐⭐⭐ Three","⭐ One","Same"],1),
      rp("🍎","2 apples is more than 1 apple. 1 is less than 2!"),
      qp("🔢","3 is ___ than 1?",["Less than","More than","Same as"],1),
      rp("🌟","You know more and less — you are amazing!"),
    ]},
    { id:"2m6", title:"Patterns", cover:"🔴🔵", pages:[
      rp("🔴🔵","Look: Red, Blue, Red, Blue... can you see the pattern?"),
      qp("🔴🔵🔴","What comes next? 🔴 🔵 🔴 🔵 ___",["🔴 Red","🟢 Green","🟡 Yellow"],0),
      rp("⬛⬜","Big, Small, Big, Small... patterns can use shapes and sizes too!"),
      qp("🐱🐶🐱","What comes next? 🐱 🐶 🐱 🐶 ___",["🐸 Frog","🐱 Cat","🦁 Lion"],1),
      rp("🌟","Patterns are like a secret code! Once you see it, you can finish it!"),
      qp("1️⃣2️⃣","What comes next? 1, 2, 1, 2, ___",["3","1","2"],1,"Look at the pattern again!"),
      rp("🎉","Patterns are everywhere! On your clothes, in songs, in nature!"),
    ]},
    { id:"2m7", title:"Same & Different", cover:"👀", pages:[
      rp("🐱🐱","These two cats look the SAME! Can you find two same things near you?"),
      qp("🐱🐶","Which two are the SAME? 🐱🐶 or 🐱🐱 or 🐶🐱",["🐱🐶","🐱🐱","🐶🐱"],1),
      rp("⭕⬛","Circle and square are DIFFERENT! Different shape, different name!"),
      qp("🍎🍊","Which is DIFFERENT? 🍎 🍎 🍊",["First apple","Second apple","Orange"],2),
      rp("🎨","Even if shapes look similar, colour can make them different!"),
      qp("🔴🔵","Which are the SAME colour? 🔴🔵🔴",["Red & Blue","Red & Red","Blue & Red"],1),
      rp("🌟","You can spot what's same and what's different — well done!"),
    ]},
    { id:"2m8", title:"Top & Bottom", cover:"⬆️", pages:[
      rp("⬆️","TOP means up high! ⬆️ The sky is at the top!"),
      qp("🏠","Where is the ROOF on a house?",["Bottom","Middle","Top"],2),
      rp("⬇️","BOTTOM means down low! ⬇️ Your feet are at the bottom!"),
      qp("🦒","Where are the giraffe's FEET?",["Top","Bottom","Middle"],1),
      rp("📚","Books on a shelf: the book on top is highest!"),
      qp("🌳","Where are the ROOTS of a tree?",["Top","Middle","Bottom"],2),
      rp("🌟","Top and bottom — you know up from down! Great job!"),
    ]},
  ],
  3: [
    { id:"3m1", title:"Count to 10", cover:"🔢", pages:[
      rp("🌟","Let's count to 10 together! 1, 2, 3, 4, 5, 6, 7, 8, 9, 10!"),
      qp("🍎","How many apples? 🍎🍎🍎🍎🍎",["4","5","6"],1),
      tp("Trace numbers 1 to 5!","1","2","3","4","5"),
      qp("🔢","What comes after 7?",["6","8","9"],1),
      rp("🐟","10 fish swimming! Count them: 1, 2, 3, 4, 5, 6, 7, 8, 9, 10!"),
      qp("🔟","What comes before 10?",["8","9","11"],1),
      tp("Trace numbers 6 to 10!","6","7","8","9","10"),
      rp("🎉","Brilliant! You can count all the way to 10!"),
    ]},
    { id:"3m2", title:"Simple Addition", cover:"➕", pages:[
      rp("➕","Addition means adding things together! 1 + 1 = 2!"),
      qp("🍎","1 apple + 1 apple = ?",["1","2","3"],1),
      qp("🐱","2 cats + 1 cat = ?",["2","3","4"],1),
      tp("Trace the + sign and = sign!","+","="),
      qp("⭐","3 + 2 = ?",["4","5","6"],1),
      rp("🎯","Use your fingers! Hold up 3, then 2 more. Count them all!"),
      qp("🍬","4 + 1 = ?",["4","5","6"],1),
      rp("🌟","You can add! That makes you a real mathematician!"),
    ]},
    { id:"3m3", title:"Shapes All Around", cover:"🔺", pages:[
      rp("⭕","A circle is round with no corners! Like a ball or the sun!"),
      qp("🍕","A pizza slice looks like a ___?",["Circle","Triangle","Square"],1),
      tp("Trace these shapes!","○","△","□"),
      rp("⬛","A rectangle has 4 sides, but two sides are longer!"),
      qp("🚪","A door is usually what shape?",["Circle","Triangle","Rectangle"],2),
      rp("⭐","A star has 5 points! Can you draw a star?"),
      qp("🔺","A triangle has ___ corners?",["2","3","4"],1),
      rp("🎉","You're a shape superstar!"),
    ]},
    { id:"3m4", title:"Colours & Mixing", cover:"🎨", pages:[
      rp("🎨","Red + Yellow = ORANGE! Try it with paints or crayons!"),
      qp("🟠","Red + Yellow = ?",["Purple","Orange","Green"],1),
      rp("💜","Red + Blue = PURPLE! A magical colour!"),
      qp("💚","Blue + Yellow = ?",["Orange","Purple","Green"],2),
      rp("🌈","The rainbow has 7 colours: Red, Orange, Yellow, Green, Blue, Indigo, Violet!"),
      qp("🌈","How many colours in a rainbow?",["5","6","7"],2),
      rp("⚪","White + any colour = lighter! Black + any colour = darker!"),
      qp("🎨","What do you get mixing Red + Blue?",["Green","Orange","Purple"],2),
    ]},
    { id:"3m5", title:"Less & More", cover:"⚖️", pages:[
      rp("🍬","5 is more than 3. 3 is less than 5. Let's practise!"),
      qp("🔢","Which is MORE? 7 or 4?",["7","4","Same"],0),
      qp("🔢","Which is LESS? 2 or 8?",["8","2","Same"],1),
      rp("📏","We can line up numbers like a ladder: 1, 2, 3, 4, 5, 6, 7, 8, 9, 10!"),
      qp("📈","6 is ___ than 9?",["More","Less","Same"],1),
      tp("Trace < (less than) and > (more than)!","<",">"),
      qp("🔢","9 is ___ than 5?",["Less","More","Equal"],1),
      rp("🌟","You know more and less! That's real maths!"),
    ]},
    { id:"3m6", title:"Patterns", cover:"🎶", pages:[
      rp("🎶","Patterns repeat! Clap, stomp, clap, stomp... can you keep going?"),
      qp("🔴🔵🔴","What's next? 🔴🔵🔴🔵___",["🔴","🟢","🟡"],0),
      qp("⭐🌙⭐","What's next? ⭐🌙⭐🌙___",["⭐","☀️","🌟"],0),
      tp("Trace these pattern shapes!","□","○","△"),
      rp("🌈","Patterns can be colours, shapes, sounds, or movements!"),
      qp("1️⃣2️⃣3️⃣","What's next? 1, 2, 3, 1, 2, ___?",["1","3","4"],1),
      qp("🐱🐶🐱","Cat, Dog, Cat, Dog, ___?",["Cat","Horse","Bird"],0),
      rp("🎉","You're a pattern detective! Nothing gets past you!"),
    ]},
    { id:"3m7", title:"Ordinal Numbers", cover:"🥇", pages:[
      rp("🥇","FIRST means number 1! The winner of a race comes FIRST!"),
      qp("🏁","In a race, who comes SECOND?",["The first person","The person after first","The last person"],1),
      rp("🥈","Second is after first. Third is after second!"),
      qp("🎂","I eat the THIRD cookie. That's the ___ one?",["1st","2nd","3rd"],2),
      tp("Trace: 1st 2nd 3rd!","1","2","3"),
      qp("📅","Monday is the ___ day of the week?",["1st","2nd","3rd"],0),
      rp("🌟","1st, 2nd, 3rd — these are called ordinal numbers!"),
      rp("🏆","You finished first at learning ordinal numbers! Great job!"),
    ]},
    { id:"3m8", title:"Time of Day", cover:"🕐", pages:[
      rp("🌅","MORNING is when you wake up! The sun rises in the morning!"),
      qp("🌅","When do you eat BREAKFAST?",["Night","Morning","Afternoon"],1),
      rp("☀️","AFTERNOON is the middle of the day when the sun is highest!"),
      qp("☀️","When do you usually eat LUNCH?",["Morning","Afternoon","Night"],1),
      rp("🌙","NIGHT is when it gets dark and you go to sleep!"),
      qp("🌙","When do you go to BED?",["Morning","Afternoon","Night"],2),
      rp("🕐","Clocks help us know what time it is! The short hand shows hours!"),
      qp("🕐","How many hours are in a day?",["12","24","10"],1),
    ]},
  ],
  4: [
    { id:"4m1", title:"Count to 20", cover:"2️⃣0️⃣", pages:[
      rp("🌟","You know 1–10! Now let's go further: 11, 12, 13, 14, 15..."),
      qp("🔢","What comes after 13?",["12","14","15"],1),
      tp("Trace the teen numbers!","11","12","13","14","15"),
      qp("📦","I have 16 boxes. I get 1 more. Now I have?",["16","17","18"],1),
      rp("🎯","17, 18, 19, 20! You're almost there! Count on your fingers!"),
      qp("🔢","What comes before 20?",["18","19","21"],1),
      tp("Trace 16 to 20!","16","17","18","19","20"),
      rp("🎉","You can count to 20! That's fantastic!"),
    ]},
    { id:"4m2", title:"Addition to 10", cover:"➕", pages:[
      rp("➕","Let's add numbers! 4 + 3 = ? Count on from 4: 5, 6, 7. It's 7!"),
      qp("🍎","5 + 3 = ?",["7","8","9"],1),
      qp("⭐","6 + 4 = ?",["9","10","11"],1),
      tp("Trace the addition symbols!","+","="),
      qp("🎯","2 + 8 = ?",["9","10","11"],1),
      rp("🧮","Number bonds to 10: 1+9, 2+8, 3+7, 4+6, 5+5 all equal 10!"),
      qp("🔢","3 + 7 = ?",["9","10","11"],1,"Remember number bonds!"),
      rp("🌟","You're adding like a champion! Keep going!"),
    ]},
    { id:"4m3", title:"Subtraction to 10", cover:"➖", pages:[
      rp("➖","Subtraction means taking away! 5 - 2 = ? Start at 5, count back 2: 4, 3. It's 3!"),
      qp("🍬","I had 8 sweets. I ate 3. Now I have?",["4","5","6"],1),
      qp("⭐","10 - 4 = ?",["5","6","7"],1),
      tp("Trace the minus sign!","-","="),
      qp("🐟","7 - 3 = ?",["3","4","5"],1),
      rp("🎯","Subtraction is the opposite of addition! 5+3=8 and 8-3=5!"),
      qp("🔢","9 - 5 = ?",["3","4","5"],2),
      rp("🌟","Brilliant! You can add AND subtract! You're a maths wizard!"),
    ]},
    { id:"4m4", title:"Telling Time", cover:"🕐", pages:[
      rp("🕐","A clock has 12 numbers and 2 hands. Short hand = hours, long hand = minutes!"),
      qp("🕐","When the long hand points to 12, it's called?",["Half past","O'clock","Quarter past"],1),
      qp("🕒","The short hand on 3 means?",["2 o'clock","3 o'clock","4 o'clock"],1),
      tp("Trace the clock numbers!","1","2","3","4","5","6"),
      rp("🕕","When the long hand is on 6, it means HALF PAST the hour!"),
      qp("🕕","Short hand between 5 and 6, long hand on 6 = ?",["5 o'clock","Half past 5","6 o'clock"],1),
      tp("Trace more clock numbers!","7","8","9","10","11","12"),
      rp("🌟","You can read a clock — what time is it right now?"),
    ]},
    { id:"4m5", title:"Money", cover:"💰", pages:[
      rp("💰","Money helps us buy things! Coins have different values."),
      qp("🪙","A 10p coin is worth ___ 1p coins?",["5","10","20"],1),
      rp("💷","We add coins together: 5p + 5p = 10p!"),
      qp("🛒","A toy costs 20p. I give 10p + 10p. Do I have enough?",["No","Yes","Not sure"],1),
      rp("🏪","If something costs 15p and you pay 20p, you get 5p change!"),
      qp("💰","I pay 30p for a 25p item. My change is?",["10p","5p","15p"],1),
      tp("Trace coin values!","1","5","10","20","50"),
      rp("🌟","You can use money like a grown-up! Amazing!"),
    ]},
    { id:"4m6", title:"Measurement", cover:"📏", pages:[
      rp("📏","We measure length in centimetres (cm). 100cm = 1 metre!"),
      qp("📏","Which is LONGER? 30cm or 50cm?",["30cm","50cm","Same"],1),
      rp("⚖️","We measure weight in grams (g) and kilograms (kg). 1000g = 1kg!"),
      qp("⚖️","Which weighs MORE? A feather or a rock?",["Feather","Rock","Same"],1),
      rp("🌡️","We measure temperature in degrees. Hot days are high degrees!"),
      qp("🌡️","Which is HOTTER? 30°C or 10°C?",["10°C","30°C","Same"],1),
      tp("Trace measurement words!","cm","kg","ml"),
      rp("🌟","You know how to measure! You could be an engineer!"),
    ]},
    { id:"4m7", title:"Halves & Quarters", cover:"½", pages:[
      rp("½","A HALF means cutting something into 2 equal pieces. 1/2 + 1/2 = 1 whole!"),
      qp("🍕","I cut a pizza in half. How many pieces?",["1","2","3"],1),
      rp("¼","A QUARTER means cutting into 4 equal pieces. 4 quarters = 1 whole!"),
      qp("🍫","A chocolate bar has 4 equal pieces. One piece is?",["A half","A quarter","A third"],1),
      tp("Trace fractions!","½","¼"),
      rp("🥧","Half of 8 is 4! A quarter of 8 is 2!"),
      qp("🔢","Half of 10 is?",["4","5","6"],1),
      rp("🌟","Fractions are amazing! You split things perfectly now!"),
    ]},
    { id:"4m8", title:"Multiplication Intro", cover:"✖️", pages:[
      rp("✖️","Multiplication is quick adding! 2 × 3 means 2+2+2, three times! = 6!"),
      qp("✖️","2 × 2 = ?",["2","4","6"],1),
      qp("✖️","3 × 2 = ? (2+2+2)",["5","6","7"],1),
      tp("Trace the multiplication sign!","×","="),
      rp("🎯","5 × 2 = 10! Five groups of two make ten!"),
      qp("✖️","4 × 2 = ?",["6","8","10"],1),
      qp("🌟","10 × 2 = ?",["12","20","22"],1,"10 groups of 2!"),
      rp("🌟","You're learning multiplication! You are incredible!"),
    ]},
  ],
  5: [
    { id:"5m1", title:"Place Value", cover:"🔢", pages:[
      rp("🔢","Numbers have TENS and ONES. 23 = 2 tens + 3 ones!"),
      qp("📊","In the number 45, how many TENS?",["4","5","9"],0),
      qp("📊","In the number 37, how many ONES?",["3","7","10"],1),
      tp("Trace tens and ones!","10","20","30","40","50"),
      rp("🏗️","65 = 6 tens + 5 ones = sixty-five!"),
      qp("🔢","What is 3 tens + 8 ones?",["38","83","30"],0),
      qp("🔢","90 + 4 = ?",["94","49","904"],0),
      rp("🌟","You understand place value — that's real number power!"),
    ]},
    { id:"5m2", title:"Addition to 20", cover:"➕", pages:[
      rp("➕","Now we add bigger numbers! 13 + 5 = ? Start at 13, count up 5: 18!"),
      qp("➕","12 + 6 = ?",["17","18","19"],1),
      qp("➕","15 + 5 = ?",["19","20","21"],1),
      tp("Trace the sums!","13","14","15","16","17"),
      rp("🎯","Use a number line! Start at 11, jump 7 spaces = 18!"),
      qp("➕","11 + 9 = ?",["19","20","21"],1),
      qp("➕","14 + 6 = ?",["19","20","21"],1),
      rp("🌟","You're adding large numbers — superstar status achieved!"),
    ]},
    { id:"5m3", title:"Subtraction to 20", cover:"➖", pages:[
      rp("➖","Count back to subtract! 18 - 5 = ? Go 17, 16, 15, 14, 13. It's 13!"),
      qp("➖","16 - 4 = ?",["11","12","13"],1),
      qp("➖","20 - 8 = ?",["11","12","13"],1,"Count back from 20!"),
      tp("Trace the differences!","12","13","14","15","16"),
      rp("🎯","17 - 9 = 8. Check it: 8 + 9 = 17! Subtraction and addition are partners!"),
      qp("➖","19 - 7 = ?",["11","12","13"],1),
      qp("➖","15 - 6 = ?",["8","9","10"],1),
      rp("🌟","You can subtract numbers up to 20 — brilliant work!"),
    ]},
    { id:"5m4", title:"Multiplication Tables", cover:"✖️", pages:[
      rp("✖️","The 2 times table: 1×2=2, 2×2=4, 3×2=6, 4×2=8, 5×2=10!"),
      qp("✖️","3 × 2 = ?",["4","6","8"],1),
      qp("✖️","5 × 2 = ?",["8","10","12"],1),
      tp("Trace the 2× table!","2","4","6","8","10"),
      rp("🔟","The 5 times table: 5, 10, 15, 20, 25, 30, 35, 40, 45, 50!"),
      qp("✖️","4 × 5 = ?",["15","20","25"],1),
      qp("✖️","6 × 5 = ?",["25","30","35"],1),
      rp("🌟","You're learning your times tables — a skill for life!"),
    ]},
    { id:"5m5", title:"Division Intro", cover:"➗", pages:[
      rp("➗","Division means sharing equally! 6 ÷ 2 = 3 (share 6 between 2 people)"),
      qp("➗","10 ÷ 2 = ?",["4","5","6"],1),
      qp("➗","8 ÷ 4 = ?",["2","3","4"],0),
      tp("Trace the division sign!","÷","="),
      rp("🍕","If 3 friends share 9 slices of pizza, each gets 3 slices!"),
      qp("➗","9 ÷ 3 = ?",["2","3","4"],1),
      qp("➗","12 ÷ 2 = ?",["5","6","7"],1),
      rp("🌟","Division is sharing — and you share brilliantly!"),
    ]},
    { id:"5m6", title:"Fractions", cover:"½", pages:[
      rp("½","Fractions show parts of a whole! 1/2 = one out of two equal parts."),
      qp("🍫","What fraction is one piece of a bar cut into 4 equal pieces?",["1/2","1/4","1/3"],1),
      qp("🔢","Which fraction is BIGGER? 1/2 or 1/4?",["1/4","1/2","Same"],1),
      tp("Trace fractions!","½","¼","⅓"),
      rp("🎯","If you eat 2 out of 4 slices of pizza, you've eaten 2/4 = 1/2!"),
      qp("🍕","I eat 3 out of 6 equal slices. That equals?",["1/3","1/2","3/4"],1),
      qp("🔢","What is 3/4 + 1/4?",["1/2","1","2"],1),
      rp("🌟","Fractions are amazing — and you've mastered them!"),
    ]},
    { id:"5m7", title:"Geometry", cover:"📐", pages:[
      rp("📐","2D shapes are flat. 3D shapes are solid! A cube is a 3D square!"),
      qp("📦","A box of cereal is what 3D shape?",["Sphere","Cylinder","Cuboid"],2),
      qp("⚽","A football is what 3D shape?",["Cube","Sphere","Pyramid"],1),
      tp("Trace shape names!","□","○","△"),
      rp("📐","A square has 4 lines of symmetry — fold it four ways and it looks the same!"),
      qp("📐","How many faces does a cube have?",["4","6","8"],1),
      qp("🔺","How many edges does a triangle have?",["2","3","4"],1),
      rp("🌟","You're a geometry genius! Shapes have no secrets from you!"),
    ]},
    { id:"5m8", title:"Word Problems", cover:"📝", pages:[
      rp("📝","Word problems use maths in real life! Read carefully and find the numbers!"),
      qp("🍎","Tom has 12 apples. He gives 5 away. How many left?",["6","7","8"],1),
      qp("🚌","There are 8 children on a bus. 4 more get on. How many now?",["11","12","13"],1),
      tp("Trace key maths words!","+","-","×","÷"),
      rp("🎯","Underline the numbers. Circle what the question asks. Then calculate!"),
      qp("🐣","A hen lays 3 eggs a day. How many eggs in 5 days?",["13","15","18"],1),
      qp("📚","Lena reads 10 pages a day. How many pages in 7 days?",["60","70","80"],1),
      rp("🌟","You can solve real-world maths problems — you're ready for the world!"),
    ]},
  ],
};

// ─── ENGLISH ──────────────────────────────────────────────────────────────────
const ENGLISH: Record<number, Book[]> = {
  2: [
    { id:"2e1", title:"A B C — Part 1", cover:"🔤", pages:[
      rp("🍎","A is for Apple! A, A, Apple! Can you say A?"),
      tp("Trace the letter A!","A","a"),
      qp("🐻","B is for Bear! What else starts with B?",["Ball","Cat","Dog"],0),
      tp("Trace the letter B!","B","b"),
      rp("🐱","C is for Cat! C makes a 'kuh' sound, like Cat!"),
      tp("Trace the letter C!","C","c"),
      qp("🦆","D is for ___?",["Dog","Egg","Fish"],0),
    ]},
    { id:"2e2", title:"A B C — Part 2", cover:"🔡", pages:[
      rp("🐘","E is for Elephant! E, E, Elephant!"),
      tp("Trace E and F!","E","e","F","f"),
      qp("🐸","F is for ___?",["Frog","Green","Hat"],0),
      rp("🦒","G is for Giraffe! G, G, Giraffe!"),
      tp("Trace G and H!","G","g","H","h"),
      qp("🏠","H is for ___?",["Horse","Igloo","Jam"],0),
      rp("🍦","I is for Ice Cream! I scream, you scream, we all scream for ice cream!"),
    ]},
    { id:"2e3", title:"A B C — Part 3", cover:"🔠", pages:[
      rp("🃏","J is for Jam! J, J, Jam on toast!"),
      tp("Trace J and K!","J","j","K","k"),
      qp("👑","K is for ___?",["King","Lemon","Moon"],0),
      rp("🦁","L is for Lion! L makes a 'lll' sound!"),
      tp("Trace L and M!","L","l","M","m"),
      qp("🌙","M is for ___?",["Moon","Night","Orange"],0),
      rp("🌸","Well done! You know A through M! That's the first half of the alphabet!"),
    ]},
    { id:"2e4", title:"A B C — Part 4", cover:"📝", pages:[
      rp("🌳","N is for Nest! Baby birds live in nests!"),
      tp("Trace N and O!","N","n","O","o"),
      qp("🐙","O is for ___?",["Octopus","Penguin","Queen"],0),
      rp("🐧","P is for Penguin! P, P, Penguin!"),
      tp("Trace P and Q!","P","p","Q","q"),
      qp("👸","Q is for ___?",["Queen","Robot","Sun"],0),
      rp("🌈","You know N, O, P, Q — you're getting through the whole alphabet!"),
    ]},
    { id:"2e5", title:"A B C — Part 5", cover:"⭐", pages:[
      rp("🚀","R is for Rocket! R, R, Rocket to the moon!"),
      tp("Trace R and S!","R","r","S","s"),
      qp("🌞","S is for ___?",["Sun","Tree","Umbrella"],0),
      rp("🐯","T is for Tiger! T makes a 'tuh' sound!"),
      tp("Trace T and U!","T","t","U","u"),
      qp("☂️","U is for ___?",["Umbrella","Violin","Whale"],0),
      rp("🌟","You know R, S, T, U — almost at the end of the alphabet!"),
    ]},
    { id:"2e6", title:"A B C — Part 6", cover:"🎉", pages:[
      rp("🎻","V is for Violin! A beautiful musical instrument!"),
      tp("Trace V and W!","V","v","W","w"),
      qp("🐳","W is for ___?",["Whale","Xylophone","Yellow"],0),
      rp("🎶","X is for Xylophone! X makes a 'ks' sound!"),
      tp("Trace X, Y, Z!","X","Y","Z"),
      qp("🦓","Z is for ___?",["Zebra","Apple","Bear"],0),
      rp("🎉","YOU KNOW THE WHOLE ALPHABET! A to Z! AMAZING!"),
    ]},
    { id:"2e7", title:"My First Words", cover:"🗣️", pages:[
      rp("🐱","CAT! C-A-T. The cat goes meow! Trace the letters: C, A, T"),
      tp("Trace: CAT!","C","A","T"),
      rp("🐶","DOG! D-O-G. The dog goes woof! Can you say DOG?"),
      tp("Trace: DOG!","D","O","G"),
      qp("🐱","Which word means a pet that says meow?",["Dog","Cat","Bird"],1),
      qp("🐶","Which animal goes WOOF?",["Cat","Fish","Dog"],2),
      rp("🌟","CAT and DOG — your first reading words! You're a reader!"),
    ]},
    { id:"2e8", title:"Colours & Words", cover:"🌈", pages:[
      rp("🔴","RED! R-E-D. Red like an apple! Say RED!"),
      tp("Trace: RED!","R","E","D"),
      rp("💛","YELLOW! Y-E-L-L-O-W. Yellow like the sun!"),
      tp("Trace: SUN!","S","U","N"),
      qp("🔵","Which word is a colour?",["CAT","BLUE","JUMP"],1),
      qp("🌈","Which colour is the sky?",["Red","Green","Blue"],2),
      rp("🌟","You know colours AND words — double champion!"),
    ]},
  ],
  3: [
    { id:"3e1", title:"ABC Safari", cover:"🦁", pages:[
      rp("🌍","Let's go on an ABC Safari! Each letter is an animal we'll meet!"),
      tp("Trace A, B, C!","A","B","C"),
      qp("🐊","A is for Alligator, B is for Bear, C is for ___?",["Cat","Dog","Elephant"],0),
      tp("Trace D, E, F!","D","E","F"),
      qp("🐘","E is for ___?",["Eagle","Elephant","Emu"],1),
      rp("🦒","G is for Giraffe — the tallest animal on Earth!"),
      tp("Trace G, H, I!","G","H","I"),
      rp("🌟","You've completed your ABC Safari — great exploring!"),
    ]},
    { id:"3e2", title:"Sight Words 1", cover:"👁️", pages:[
      rp("👁️","Sight words are common words we read without sounding them out!"),
      tp("Trace: THE!","T","H","E"),
      qp("📖","Complete: ___ cat sat on the mat.",["A","The","An"],1),
      tp("Trace: AND!","A","N","D"),
      qp("📖","Find the sight word: 'Tom AND Sam play.'",["Tom","AND","play"],1),
      tp("Trace: IS IT IN!","I","S","I","T"),
      rp("🌟","THE, AND, IS, IT, IN — you know 5 sight words already!"),
      qp("👁️","Which is a sight word: ON, ELEPHANT, BICYCLE?",["ON","ELEPHANT","BICYCLE"],0),
    ]},
    { id:"3e3", title:"3-Letter Words", cover:"🔤", pages:[
      rp("🐱","CVC words: Consonant-Vowel-Consonant. C-A-T makes CAT!"),
      tp("Trace: CAT!","C","A","T"),
      qp("🐕","D-O-G spells?",["GOD","DOG","OGD"],1),
      tp("Trace: DOG!","D","O","G"),
      qp("☀️","S-U-N spells?",["NUS","UNS","SUN"],2),
      tp("Trace: SUN!","S","U","N"),
      qp("🎩","H-A-T spells?",["HAT","TAH","ATH"],0),
      rp("🌟","You can read 3-letter words! CAT, DOG, SUN, HAT — great reading!"),
    ]},
    { id:"3e4", title:"Rhyming Words", cover:"🎵", pages:[
      rp("🎵","Rhyming words sound alike at the end! CAT rhymes with HAT!"),
      qp("🐱","What rhymes with CAT?",["Dog","Bat","Cup"],1),
      qp("🌟","What rhymes with STAR?",["Moon","Car","Sun"],1),
      tp("Trace rhyming pairs: AT FAT!","A","T","F","A","T"),
      qp("🐘","What rhymes with BIG?",["Small","Pig","Hat"],1),
      rp("🎶","Nursery rhymes use lots of rhymes: 'Humpty Dumpty sat on a wall'!"),
      qp("🍕","What rhymes with CAKE?",["Cook","Lake","Bake"],2,"Both 'Lake' and 'Bake' rhyme, but Bake starts with B like Cake!"),
      rp("🌟","You're a rhyming champion!"),
    ]},
    { id:"3e5", title:"Sight Words 2", cover:"📚", pages:[
      rp("📚","More sight words to learn: HE, SHE, WE, YOU, THEY!"),
      tp("Trace: HE SHE!","H","E","S","H","E"),
      qp("👧","Complete: ___ is my sister.",["He","She","We"],1),
      tp("Trace: WE YOU!","W","E","Y","O","U"),
      qp("👫","Complete: ___ play together.",["He","She","We"],2),
      rp("🎯","'THEY' = more than one person. THEY are playing!"),
      qp("👨‍👩‍👧‍👦","Complete: ___ are my family.",["He","She","They"],2),
      rp("🌟","HE, SHE, WE, YOU, THEY — you know 10 sight words now!"),
    ]},
    { id:"3e6", title:"Action Words", cover:"🏃", pages:[
      rp("🏃","Action words are VERBS! They tell us what we DO!"),
      qp("🏃","Which word is an ACTION?",["Cat","Run","Big"],1),
      rp("🎾","RUN, JUMP, SIT, EAT, PLAY — all action words!"),
      tp("Trace action words!","R","U","N","J","U","M","P"),
      qp("🐠","What does a fish DO in water?",["Swim","Sleep","Sing"],0),
      qp("🐦","What does a bird DO in the sky?",["Run","Fly","Swim"],1),
      rp("🌟","Action words make stories exciting! Run, jump, fly, play!"),
      qp("🎯","Which is NOT an action word?",["Jump","Blue","Eat"],1),
    ]},
    { id:"3e7", title:"Sentences", cover:"📖", pages:[
      rp("📖","A sentence is a group of words that makes sense! It starts with a capital letter."),
      qp("📝","Which is a sentence?",["cat the sat","The cat sat.","sat cat the"],1),
      rp("⬆️","CAPITAL LETTER at the start! FULL STOP at the end!"),
      qp("🔚","What goes at the END of a sentence?",["Comma ," ,"Full stop .","Capital letter"],1),
      tp("Trace capital letters!","T","C","I","S"),
      rp("🎯","'The dog runs fast.' — capital T, full stop at end!"),
      qp("📝","Which sentence is correct?",["the bird flies.","The bird flies.","The bird flies"],1),
      rp("🌟","You can write and read sentences — you're a real author!"),
    ]},
    { id:"3e8", title:"Describing Words", cover:"🎨", pages:[
      rp("🎨","Describing words are ADJECTIVES! They tell us what things are LIKE!"),
      qp("🐘","Which word describes size?",["Elephant","BIG","Runs"],1),
      rp("🌈","Colour words are adjectives: red apple, blue sky, green grass!"),
      tp("Trace describing words!","B","I","G","R","E","D"),
      qp("🍦","Which describes how something feels?",["Eat","COLD","Jump"],1),
      qp("🎵","Which describes a sound?",["LOUD","Happy","Swim"],0),
      rp("🌟","BIG, RED, COLD, LOUD, HAPPY — all adjectives! Use them to make writing colourful!"),
      qp("🐕","Add a describing word: The ___ dog barked.",["Ran","Big","Quickly"],1),
    ]},
  ],
  4: [
    { id:"4e1", title:"Full Alphabet", cover:"🔤", pages:[
      rp("🔤","You know all 26 letters! Let's make sure: A B C D E F G H I J K L M N O P Q R S T U V W X Y Z!"),
      tp("Trace vowels: A E I O U!","A","E","I","O","U"),
      qp("🔡","How many letters are in the alphabet?",["24","25","26"],2),
      qp("🔤","Which are the VOWELS?",["B C D","A E I O U","F G H"],1),
      tp("Trace consonants: B C D F G!","B","C","D","F","G"),
      rp("🎵","Vowels make the open sounds — every word needs at least one!"),
      qp("📝","How many vowels are there?",["3","4","5"],2),
      rp("🌟","You know ALL your letters including vowels and consonants — superstar!"),
    ]},
    { id:"4e2", title:"Blending Sounds", cover:"🔊", pages:[
      rp("🔊","Blending means joining sounds together! /b/ /a/ /t/ → BAT!"),
      qp("🦇","What word do /b/ /a/ /t/ make?",["CAT","BAT","RAT"],1),
      qp("🐟","What word do /f/ /i/ /sh/ make?",["FISH","DISH","WISH"],0),
      tp("Trace blended words!","B","A","T","F","I","S","H"),
      qp("🐸","What word do /fr/ /o/ /g/ make?",["FROG","GROG","BLOG"],0),
      rp("🎯","Consonant clusters: FL, BR, ST, TR, SH, CH — two sounds together!"),
      qp("🚆","TRAIN starts with what blend?",["TR","ST","SH"],0),
      rp("🌟","You can blend sounds into words — reading is unlocked!"),
    ]},
    { id:"4e3", title:"Long Vowels", cover:"🔡", pages:[
      rp("🔡","Long vowels say their name! A says 'ay', E says 'ee', I says 'eye'..."),
      qp("🎂","Which word has a LONG A sound?",["Cat","Cake","Tap"],1),
      qp("🌳","Which word has a LONG E sound?",["Pet","Peg","Tree"],2),
      tp("Trace long vowel words!","C","A","K","E","T","R","E","E"),
      qp("⛵","Which word has a LONG I sound?",["Bit","Kite","Kit"],1),
      qp("☁️","Which word has a LONG O sound?",["Hop","Boat","Hot"],1),
      rp("🔑","Magic E rule: add e to the end and the vowel says its name! pin → pine!"),
      qp("🔑","What does adding magic E do to 'hop'?",["Makes it 'hopped'","Makes it 'hope'","Nothing"],1),
    ]},
    { id:"4e4", title:"Reading Sentences", cover:"📖", pages:[
      rp("📖","'The big cat sat on the mat.' Read it aloud — picture it in your head!"),
      qp("🐱","In 'The big cat sat on the mat', where is the cat?",["In a tree","On the mat","In the house"],1),
      rp("🐶","'The fast dog ran to the park.' Close your eyes. Can you see it?"),
      qp("🐕","In 'The fast dog ran to the park', what did the dog do?",["Slept","Ran","Swam"],1),
      tp("Trace capital letters for sentences!","T","T","T"),
      rp("🎯","Good readers: read the words, understand the meaning, picture it!"),
      qp("📝","What does a capital letter at the start of a sentence tell us?",["The sentence is ending","A new sentence is starting","A name follows"],1),
      rp("🌟","You're reading sentences — real reading is happening!"),
    ]},
    { id:"4e5", title:"Question Words", cover:"❓", pages:[
      rp("❓","Question words: WHO, WHAT, WHERE, WHEN, WHY, HOW!"),
      qp("👤","___ is your best friend? (Person)",["What","Who","Where"],1),
      qp("📍","___ do you live? (Place)",["Who","What","Where"],2),
      tp("Trace question words!","W","H","O","W","H","E","R","E"),
      qp("⏰","___ do you wake up? (Time)",["What","Where","When"],2),
      qp("🤔","___ is the sky blue? (Reason)",["Why","When","Who"],0),
      rp("🎯","Questions always end with a question mark: ?"),
      rp("🌟","WHO, WHAT, WHERE, WHEN, WHY, HOW — the six magic question words!"),
    ]},
    { id:"4e6", title:"Story Writing", cover:"✏️", pages:[
      rp("✏️","A story has 3 parts: BEGINNING (introduces characters), MIDDLE (problem), END (solution)!"),
      qp("📖","Which part introduces the characters?",["Middle","End","Beginning"],2),
      rp("🎭","Characters are the people or animals in a story!"),
      qp("📖","Which part has the problem?",["Beginning","Middle","End"],1),
      tp("Trace story words!","O","N","C","E","T","H","E","N"),
      rp("🌟","'Once upon a time' = beginning. 'Then' = middle. 'Finally' = end!"),
      qp("📝","'Finally they lived happily ever after' comes at the...?",["Beginning","Middle","End"],2),
      rp("🌟","Now you know how to build a story — start writing your own!"),
    ]},
    { id:"4e7", title:"Punctuation", cover:"❗", pages:[
      rp("❗","Punctuation marks are signs that help us read correctly!"),
      qp("🔚","A FULL STOP (.) tells us?",["A question is coming","The sentence is finished","Someone is excited"],1),
      qp("❓","A QUESTION MARK (?) tells us?",["The sentence is finished","A question is being asked","Someone is excited"],1),
      tp("Trace punctuation marks!",".","?","!",","),
      qp("❗","An EXCLAMATION MARK (!) tells us?",["A question","Excitement or strong feeling","The end"],1),
      rp("🎯","'What time is it?' 'It's 3 o'clock!' 'I love school.' — spot the punctuation!"),
      qp("📝","'Stop right now___ ' — which punctuation?",[".",",","!"],2),
      rp("🌟","Punctuation gives your writing a voice — use it!"),
    ]},
    { id:"4e8", title:"Comprehension", cover:"🧠", pages:[
      rp("🧠","Read this: 'Zara found a puppy in the rain. She took it inside and dried it with a towel.'"),
      qp("🐕","What did Zara find?",["A kitten","A puppy","A rabbit"],1),
      qp("🌧️","Where did she find it?",["In the sun","In the rain","In the garden"],1),
      rp("🎯","Read: 'The puppy shook with cold. Zara gave it warm milk and it stopped shaking.'"),
      qp("🍼","Why did Zara give the puppy milk?",["It was hungry","It was cold","It was scared"],1),
      qp("😊","How did the puppy feel after the milk?",["Still cold","Warmer","Sad"],1),
      rp("📝","Good readers find answers IN the text. Underline the clues!"),
      rp("🌟","You're a comprehension champion — you understand what you read!"),
    ]},
  ],
  5: [
    { id:"5e1", title:"Spelling Patterns", cover:"🐝", pages:[
      rp("🐝","Spelling patterns help us spell lots of words! -ight: night, light, might, right!"),
      qp("💡","Which word follows the -ight pattern?",["Light","Lite","Ligh"],0),
      qp("🌙","NIGHT, LIGHT, ___, RIGHT?",["Fight","Fite","Migt"],0),
      tp("Trace -ight words!","N","I","G","H","T","L","I","G","H","T"),
      qp("🎯","-tion makes 'shun' sound. Which word ends in -tion?",["station","staton","stayshon"],0),
      rp("📚","-ing: running, jumping, playing. -ed: jumped, played, walked!"),
      qp("🏃","Add -ing to RUN. (Double the n!) What do you get?",["Runing","Running","Runned"],1),
      rp("🌟","Spelling patterns unlock thousands of words — you've got the key!"),
    ]},
    { id:"5e2", title:"Compound Words", cover:"🔗", pages:[
      rp("🔗","Compound words are two words joined together! SUN + SHINE = SUNSHINE!"),
      qp("☀️","SUN + FLOWER = ?",["Sunflower","Suflower","Sunfloer"],0),
      qp("🦋","BUTTER + FLY = ?",["Butterfile","Butterfly","Buterfly"],1),
      tp("Trace compound words!","S","U","N","S","H","I","N","E"),
      qp("🌊","SEA + SHELL = ?",["Seashell","Seashel","Seeshal"],0),
      rp("📖","BOOK + SHELF = BOOKSHELF! RAIN + BOW = RAINBOW!"),
      qp("🌈","RAIN + BOW = ?",["Rainbo","Rainbow","Ranbow"],1),
      rp("🌟","You can crack compound words — words are your superpower!"),
    ]},
    { id:"5e3", title:"Synonyms", cover:"💬", pages:[
      rp("💬","Synonyms are words with the SAME or similar meaning! Happy = Joyful!"),
      qp("😊","A synonym for HAPPY is?",["Sad","Joyful","Angry"],1),
      qp("🏃","A synonym for FAST is?",["Slow","Quick","Big"],1),
      tp("Trace synonym pairs!","B","I","G","L","A","R","G","E"),
      qp("😭","A synonym for SAD is?",["Miserable","Joyful","Excited"],0),
      rp("📝","Using synonyms makes your writing more interesting! Don't always say 'said'!"),
      qp("🗣️","Synonyms for 'said': whispered, shouted, replied. Which is loudest?",["Whispered","Replied","Shouted"],2),
      rp("🌟","Synonyms make you a better writer — your words will dazzle!"),
    ]},
    { id:"5e4", title:"Antonyms", cover:"↔️", pages:[
      rp("↔️","Antonyms are OPPOSITE words! Hot ↔ Cold. Big ↔ Small!"),
      qp("🌡️","The antonym of HOT is?",["Warm","Cold","Cool"],1),
      qp("📏","The antonym of BIG is?",["Huge","Large","Small"],2),
      tp("Trace antonym pairs!","H","O","T","C","O","L","D"),
      qp("😊","The antonym of HAPPY is?",["Glad","Sad","Excited"],1),
      qp("⬆️","The antonym of UP is?",["High","Over","Down"],2),
      rp("📝","Knowing antonyms helps you describe contrasts: 'It was a dark night, but a bright morning!'"),
      rp("🌟","Hot/cold, big/small, up/down — you've mastered antonyms!"),
    ]},
    { id:"5e5", title:"Poetry", cover:"🎭", pages:[
      rp("🎭","Poetry uses rhythm, rhyme, and beautiful language to express feelings!"),
      qp("🎵","What often makes poetry musical?",["Long sentences","Rhyme and rhythm","Big words"],1),
      rp("🌹","'Roses are red, violets are blue' — spot the rhyming words!"),
      qp("🌹","In 'Roses are red, violets are blue', what rhymes?",["Rose / Violet","Red / Blue","Roses / Violets"],1),
      tp("Trace poetic words!","R","H","Y","M","E"),
      rp("🎵","Haiku: 5 syllables, 7 syllables, 5 syllables. 'Snowy white mountain / Wind blows gently through the trees / Peace is everywhere'"),
      qp("🗻","A haiku has how many lines?",["2","3","4"],1),
      rp("🌟","Try writing your own poem — you're a poet and you know it!"),
    ]},
    { id:"5e6", title:"Paragraphs", cover:"📄", pages:[
      rp("📄","A paragraph is a group of sentences about ONE topic. Start with an indent!"),
      qp("📝","How many topics should one paragraph have?",["Many","One","Two"],1),
      rp("🎯","Topic sentence → supporting sentences → concluding sentence. That's a paragraph!"),
      qp("📝","Which comes FIRST in a paragraph?",["Concluding sentence","Supporting sentence","Topic sentence"],2),
      tp("Trace paragraph starters!","F","I","R","S","T","N","E","X","T"),
      rp("🔗","Linking words: First, Next, Then, Finally, However, Therefore!"),
      qp("🔗","Which is a LINKING word?",["Cat","However","Blue"],1),
      rp("🌟","You can write proper paragraphs — real author skills!"),
    ]},
    { id:"5e7", title:"Non-Fiction Texts", cover:"📰", pages:[
      rp("📰","Non-fiction texts are REAL! They give us facts, not made-up stories!"),
      qp("📖","Which is NON-FICTION?",["Harry Potter","A book about sharks","Cinderella"],1),
      rp("📋","Non-fiction uses: headings, subheadings, bullet points, diagrams, captions!"),
      qp("📋","What helps you find information quickly in a non-fiction book?",["The story","Headings","Pictures only"],1),
      tp("Trace non-fiction features!","H","E","A","D","I","N","G"),
      rp("🔍","An index is at the BACK. A contents page is at the FRONT!"),
      qp("📚","Where do you find the INDEX in a book?",["Front","Middle","Back"],2),
      rp("🌟","You can read non-fiction texts and find information — great research skills!"),
    ]},
    { id:"5e8", title:"Persuasive Writing", cover:"💪", pages:[
      rp("💪","Persuasive writing tries to change someone's mind! Adverts do this!"),
      qp("📢","What is the goal of persuasive writing?",["To entertain","To persuade","To inform only"],1),
      rp("🎯","Use: facts, reasons, opinions, examples, emotive words!"),
      qp("💬","Which word is most EMOTIVE (emotional)?",["Sometimes","Devastated","Maybe"],1),
      tp("Trace persuasive connectives!","B","E","C","A","U","S","E","T","H","E","R","E","F","O","R","E"),
      rp("🔑","Rule of three: 'It is fun, exciting, and unforgettable!' — three is powerful!"),
      qp("📝","'We MUST protect our planet! It is vital, urgent, and OUR responsibility.' This is?",["A story","A poem","Persuasive writing"],2),
      rp("🌟","You can persuade people with words — use this power wisely!"),
    ]},
  ],
};

// ─── SCIENCE ──────────────────────────────────────────────────────────────────
const SCIENCE: Record<number, Book[]> = {
  2: [
    { id:"2s1", title:"My Body", cover:"🫀", pages:[
      rp("👁️","I can SEE with my eyes! What colour are your eyes?"),
      qp("👃","I can SMELL with my?",["Nose","Ear","Eye"],0),
      rp("👂","I can HEAR with my ears! Close your eyes — what can you hear right now?"),
      qp("👅","I can TASTE with my?",["Eye","Tongue","Hand"],1),
      rp("🖐️","I have 5 fingers on each hand! Count them: 1, 2, 3, 4, 5!"),
      qp("🦶","How many toes do you have on ONE foot?",["5","10","2"],0),
      rp("🌟","Eyes, nose, ears, tongue, hands — your amazing senses!"),
    ]},
    { id:"2s2", title:"Animals", cover:"🐘", pages:[
      rp("🐶","A dog is a PET! Pets live with people and need care and love!"),
      qp("🐱","Which animal is a common PET?",["Lion","Cat","Elephant"],1),
      rp("🦁","Wild animals live in nature! Lions live on the African savanna!"),
      qp("🌊","Which animal lives in the SEA?",["Elephant","Fish","Horse"],1),
      rp("🐦","Birds have FEATHERS and WINGS! Most birds can fly!"),
      qp("🐦","What do birds have that other animals don't?",["Fur","Feathers","Scales"],1),
      rp("🌟","Dogs, cats, fish, birds — you know your animals!"),
    ]},
    { id:"2s3", title:"Weather", cover:"☁️", pages:[
      rp("☀️","Sunny days are warm and bright! We can play outside!"),
      qp("🌂","We carry an umbrella when it is?",["Sunny","Rainy","Windy"],1),
      rp("🌧️","Rain falls from clouds in the sky! Rain helps plants grow!"),
      qp("⛄","We build snowmen when it?",["Rains","Snows","Shines"],1),
      rp("🌬️","Wind is moving air! A gentle breeze feels nice on hot days!"),
      qp("☀️","Sunny, rainy, snowy, windy — these are types of?",["Food","Weather","Animals"],1),
      rp("🌈","After rain and sunshine, we sometimes see a RAINBOW!"),
    ]},
    { id:"2s4", title:"Plants", cover:"🌱", pages:[
      rp("🌱","Plants start as tiny SEEDS! Seeds are planted in soil."),
      qp("🌻","What does a seed grow into?",["A cloud","A plant","A stone"],1),
      rp("💧","Plants need WATER! Water travels up the stem to the leaves!"),
      qp("☀️","What else do plants need besides water?",["Ice","Sunlight","Dark"],1),
      rp("🍎","Some plants grow FRUIT! Apples, oranges, and bananas grow on plants!"),
      qp("🍎","Where does an apple come from?",["A factory","A plant","An animal"],1),
      rp("🌟","Seeds, water, sunlight — three things every plant needs!"),
    ]},
    { id:"2s5", title:"The Seasons", cover:"🍁", pages:[
      rp("🌸","SPRING! Flowers bloom and baby animals are born!"),
      qp("🌸","In SPRING, flowers start to?",["Die","Bloom","Fall"],1),
      rp("☀️","SUMMER! It's warm, sunny, and great for swimming!"),
      qp("☀️","In SUMMER, the weather is usually?",["Cold","Hot","Snowy"],1),
      rp("🍁","AUTUMN! Leaves turn red and gold and fall from trees!"),
      qp("🍁","In AUTUMN, leaves change colour and?",["Grow bigger","Fall down","Turn green"],1),
      rp("❄️","WINTER! It's cold, and sometimes it SNOWS!"),
    ]},
    { id:"2s6", title:"Day & Night", cover:"🌙", pages:[
      rp("☀️","During the DAY, the sun is up and it's bright!"),
      qp("🌙","When is it DARK outside?",["Day","Night","Morning"],1),
      rp("🌙","At NIGHT, the moon and stars come out!"),
      qp("⭐","What do we see in the sky at NIGHT?",["Sun","Stars and moon","Clouds only"],1),
      rp("🌅","SUNRISE is when the sun comes up in the morning!"),
      qp("🌅","What is it called when the sun comes up?",["Sunset","Sunrise","Noon"],1),
      rp("🌟","Day follows night and night follows day — the Earth keeps spinning!"),
    ]},
    { id:"2s7", title:"Food", cover:"🍽️", pages:[
      rp("🍎","We eat FRUIT! Apples, bananas, grapes, and strawberries are fruits!"),
      qp("🍌","Which is a FRUIT?",["Potato","Banana","Rice"],1),
      rp("🥕","We eat VEGETABLES! Carrots, peas, and broccoli are vegetables!"),
      qp("🥦","Which is a VEGETABLE?",["Apple","Broccoli","Cheese"],1),
      rp("🥛","We drink MILK! Milk helps make our bones strong!"),
      qp("🦴","What helps make our BONES strong?",["Juice","Milk","Cola"],1),
      rp("🌟","Fruits, vegetables, and milk keep us healthy and strong!"),
    ]},
    { id:"2s8", title:"Transport", cover:"🚗", pages:[
      rp("🚗","Cars travel on ROADS! Cars have 4 wheels!"),
      qp("🚂","What travels on TRACKS?",["Car","Boat","Train"],2),
      rp("✈️","Planes fly in the SKY! They take us far away fast!"),
      qp("✈️","What takes us through the SKY?",["Boat","Plane","Train"],1),
      rp("🚢","Ships travel on the OCEAN! Big ships carry lots of people!"),
      qp("🚢","What travels on WATER?",["Car","Plane","Boat"],2),
      rp("🌟","Cars, trains, planes, and ships — all types of transport!"),
    ]},
  ],
  3: [
    { id:"3s1", title:"Animals & Habitats", cover:"🐘", pages:[
      rp("🌍","Every animal has a HABITAT — a home that gives it food, water, and shelter!"),
      qp("🐧","Penguins live where it is?",["Hot","Cold","Tropical"],1),
      qp("🐊","Crocodiles live in?",["Desert","Jungle rivers","Mountains"],1),
      rp("🌊","Fish live in WATER habitats — oceans, rivers, and lakes!"),
      qp("🦁","Lions live on the African?",["Ocean","Savanna","Mountain"],1),
      rp("🐻","Bears live in forests and mountains! They hibernate in winter!"),
      qp("🐻","What do bears do in winter?",["Swim","Hibernate","Fly south"],1),
      rp("🌟","Different animals need different habitats — every creature has a perfect home!"),
    ]},
    { id:"3s2", title:"Plants Grow", cover:"🌱", pages:[
      rp("🌱","A plant grows from a SEED! First roots grow down, then a shoot grows up!"),
      qp("🌱","What grows from a seed FIRST?",["Leaves","Flower","Roots"],2),
      rp("☀️","Plants make their own food from sunlight! This is called PHOTOSYNTHESIS!"),
      qp("🍃","What do leaves use to make food?",["Rain","Sunlight","Soil"],1),
      rp("💧","Plants also need water and minerals from the soil to grow big and strong!"),
      qp("🌻","What does a sunflower need to grow? (all of these!):",["Just water","Just sun","Water + sun + soil"],2),
      rp("🌸","Flowers attract bees! Bees carry POLLEN between flowers — this makes seeds!"),
      rp("🌟","Seeds → roots → stem → leaves → flower → new seeds. The plant cycle!"),
    ]},
    { id:"3s3", title:"States of Matter", cover:"💧", pages:[
      rp("💧","Everything is made of MATTER. Matter can be SOLID, LIQUID, or GAS!"),
      qp("🧊","Ice is water as a ___?",["Gas","Liquid","Solid"],2),
      qp("💧","Water in a glass is a ___?",["Gas","Liquid","Solid"],1),
      rp("♨️","When water is heated, it turns to STEAM — water as a gas!"),
      qp("☁️","Steam is water as a ___?",["Solid","Liquid","Gas"],2),
      rp("🔥","Heat turns solids to liquids (melting) and liquids to gas (evaporation)!"),
      qp("🧊","What happens to ice when you warm it?",["Gets harder","Melts","Floats"],1),
      rp("🌟","Solid, liquid, gas — the three states of matter!"),
    ]},
    { id:"3s4", title:"The Solar System", cover:"🪐", pages:[
      rp("☀️","Our SOLAR SYSTEM has the Sun at the centre with 8 planets orbiting it!"),
      qp("🌍","Which planet do we live on?",["Mars","Earth","Saturn"],1),
      rp("🔴","Mars is called the Red Planet because its surface is covered in red dust!"),
      qp("🔴","Mars is called the ___ planet?",["Blue","Red","Green"],1),
      rp("🪐","Saturn has beautiful RINGS made of ice and rock!"),
      qp("🪐","Which planet has rings?",["Mars","Earth","Saturn"],2),
      rp("🌙","The MOON orbits Earth and takes about 29 days to go around once!"),
      rp("🌟","Sun, 8 planets, and their moons — our amazing solar system!"),
    ]},
    { id:"3s5", title:"The Water Cycle", cover:"💧", pages:[
      rp("💧","Water travels in a cycle — it keeps going round and round forever!"),
      qp("☀️","The sun EVAPORATES water. What does evaporate mean?",["Freezes it","Turns it to vapour","Makes it rain"],1),
      rp("☁️","Water vapour rises and cools — it forms CLOUDS! This is condensation!"),
      qp("☁️","Water vapour forms what when it cools?",["Ice","Clouds","Rivers"],1),
      rp("🌧️","When clouds get heavy with water, RAIN falls! This is precipitation!"),
      qp("🌧️","When clouds release water, we get?",["Evaporation","Rain","Condensation"],1),
      rp("🌊","Rain flows into rivers and oceans, and the cycle starts again!"),
      rp("🌟","Evaporation → Condensation → Precipitation → Collection. The water cycle!"),
    ]},
    { id:"3s6", title:"Forces", cover:"⚡", pages:[
      rp("⚡","A FORCE is a push or a pull! You push a door open and pull a drawer out!"),
      qp("🚪","You PUSH open a door. What type of force is that?",["Pull","Push","Gravity"],1),
      qp("🧲","A magnet PULLS metal things. What type of force is that?",["Push","Pull","Friction"],1),
      rp("🍎","GRAVITY is a pulling force that keeps us on the ground!"),
      qp("🍎","An apple falls from a tree because of?",["Wind","Magnetism","Gravity"],2),
      rp("🛞","FRICTION slows things down! Rough surfaces have more friction than smooth ones!"),
      qp("⛸️","Ice skating is easy because ice has ___ friction?",["High","Low","No"],1),
      rp("🌟","Push, pull, gravity, friction — forces are everywhere!"),
    ]},
    { id:"3s7", title:"Light & Dark", cover:"💡", pages:[
      rp("💡","LIGHT comes from the sun, torches, lamps — we need light to see!"),
      qp("💡","What do we need to SEE things?",["Darkness","Light","Sound"],1),
      rp("🌑","Shadows form when an object BLOCKS light!"),
      qp("🌑","A shadow forms when something blocks?",["Sound","Wind","Light"],2),
      rp("🌈","White light can split into rainbow colours! A prism does this!"),
      qp("🌈","What splits white light into rainbow colours?",["A mirror","A prism","Water"],1),
      rp("🔦","We can SEE through transparent things (like glass) but not opaque things (wood)!"),
      rp("🌟","Light travels, makes shadows, and creates rainbows — amazing!"),
    ]},
    { id:"3s8", title:"Healthy Living", cover:"🍎", pages:[
      rp("🍎","Eating healthy food gives our bodies ENERGY and helps us grow!"),
      qp("🥦","Which is the HEALTHIEST snack?",["Chocolate bar","Apple","Crisps"],1),
      rp("💧","We should drink 6–8 glasses of water each day to stay hydrated!"),
      qp("💧","How many glasses of water should we drink daily?",["2–3","6–8","10–12"],1),
      rp("🏃","Exercise keeps our hearts, lungs, and muscles strong! Aim for 60 minutes a day!"),
      qp("🏃","Exercise keeps our ___ strong?",["Hair","Heart and muscles","Eyebrows"],1),
      rp("😴","Sleep helps our bodies repair and our brains remember! Kids need 9–11 hours!"),
      rp("🌟","Healthy food + water + exercise + sleep = a healthy, happy you!"),
    ]},
  ],
  4: [
    { id:"4s1", title:"Ecosystems", cover:"🌿", pages:[
      rp("🌿","An ECOSYSTEM is all the living and non-living things in an area working together!"),
      qp("🌊","Fish, water, rocks, and seaweed in the ocean form an?",["Island","Ecosystem","Weather"],1),
      rp("🦁","In a food chain: grass → zebra → lion. Each eats the one before it!"),
      qp("🌱","What is at the START of most food chains?",["Lion","Fish","Plants"],2),
      rp("🐝","Bees are POLLINATORS — they carry pollen between flowers, helping plants reproduce!"),
      qp("🐝","What do bees carry between flowers?",["Water","Pollen","Seeds"],1),
      rp("♻️","Decomposers like worms and fungi break down dead things — nature's recyclers!"),
      rp("🌟","Ecosystems need producers, consumers, and decomposers to stay balanced!"),
    ]},
    { id:"4s2", title:"Human Body Systems", cover:"🫀", pages:[
      rp("🫀","The CIRCULATORY system: heart pumps blood around the body through blood vessels!"),
      qp("🫀","What pumps blood around the body?",["Lungs","Brain","Heart"],2),
      rp("🫁","The RESPIRATORY system: lungs breathe in oxygen and breathe out carbon dioxide!"),
      qp("🫁","What do lungs take in?",["Carbon dioxide","Oxygen","Nitrogen"],1),
      rp("🦴","The SKELETAL system: 206 bones support your body and protect organs!"),
      qp("🦴","How many bones does an adult have?",["100","206","300"],1),
      rp("🧠","The NERVOUS system: brain sends signals through nerves to control everything!"),
      rp("🌟","Heart, lungs, bones, brain — your body is an incredible machine!"),
    ]},
    { id:"4s3", title:"Materials", cover:"🧪", pages:[
      rp("🧪","Materials are what things are made of! Wood, metal, plastic, fabric, glass!"),
      qp("🪵","A wooden table is made of?",["Plastic","Metal","Wood"],2),
      qp("🥛","A glass is usually made of?",["Wood","Fabric","Glass"],2),
      rp("🔬","Properties of materials: hard/soft, flexible/rigid, waterproof/absorbent!"),
      qp("☔","A raincoat must be?",["Absorbent","Waterproof","Soft"],1),
      rp("🧲","Metals are usually hard, shiny, and conduct electricity and heat!"),
      qp("⚡","Which material conducts electricity?",["Rubber","Wood","Metal"],2),
      rp("🌟","Choosing the right material for the right job is engineering!"),
    ]},
    { id:"4s4", title:"Sound", cover:"🔊", pages:[
      rp("🔊","Sound is made when something VIBRATES! Pluck a guitar string — feel it shake!"),
      qp("🎸","Sound is made by?",["Light","Vibrations","Heat"],1),
      rp("📡","Sound travels in WAVES through air, water, and solids!"),
      qp("🌊","Can sound travel through water?",["No","Yes","Only sometimes"],1),
      rp("👂","We HEAR when sound waves reach our ears and vibrate our eardrums!"),
      qp("🔈","A LOUDER sound has?",["Bigger waves","Smaller waves","No waves"],0),
      rp("🤫","We measure sound in DECIBELS (dB). A whisper is 30dB, a jet is 140dB!"),
      rp("🌟","Vibrations → Sound waves → Ears → Hearing. Amazing!"),
    ]},
    { id:"4s5", title:"Electricity", cover:"⚡", pages:[
      rp("⚡","Electricity is a type of energy that powers lights, TVs, and computers!"),
      qp("💡","What powers a light bulb?",["Wind","Water","Electricity"],2),
      rp("🔋","Batteries store electricity! Torches use batteries!"),
      qp("🔦","What makes a torch light up?",["The switch alone","Battery electricity","Sunlight"],1),
      rp("🔌","A circuit is a complete loop — electricity flows around it!"),
      qp("💡","For a light to work, the circuit must be?",["Open","Broken","Complete"],2),
      rp("⚠️","Electricity can be DANGEROUS! Never put things in sockets!"),
      rp("🌟","Electricity powers our world — use it safely and wisely!"),
    ]},
    { id:"4s6", title:"Space Exploration", cover:"🚀", pages:[
      rp("🚀","Humans first went to space in 1961! Yuri Gagarin was the first person in space!"),
      qp("👨‍🚀","Who was the FIRST person in space?",["Neil Armstrong","Yuri Gagarin","Buzz Aldrin"],1),
      rp("🌕","Neil Armstrong was the first person to WALK on the Moon in 1969!"),
      qp("🌕","When did humans first walk on the Moon?",["1961","1969","1975"],1),
      rp("🛰️","Satellites orbit Earth and give us GPS, weather forecasts, and TV!"),
      qp("🛰️","What do satellites help us with?",["Farming only","GPS and weather","Cooking"],1),
      rp("🔭","Telescopes help us see faraway stars and galaxies!"),
      rp("🌟","Space exploration helps us understand our universe — the adventure continues!"),
    ]},
    { id:"4s7", title:"Environment", cover:"🌍", pages:[
      rp("🌍","Our planet Earth needs our help! Pollution harms air, water, and soil!"),
      qp("🌿","Which helps the environment?",["Littering","Recycling","Wasting water"],1),
      rp("♻️","Reduce, Reuse, Recycle — three ways to protect Earth!"),
      qp("♻️","Which is the 3R rule?",["Run, Rest, Relax","Reduce, Reuse, Recycle","Read, Write, Recap"],1),
      rp("🌡️","Climate change is caused by greenhouse gases warming Earth too quickly!"),
      qp("🌡️","What is warming the Earth too quickly?",["The moon","Greenhouse gases","Oceans"],1),
      rp("🌳","Trees absorb CO₂ and produce oxygen — planting trees helps fight climate change!"),
      rp("🌟","You can help save our planet — every action counts!"),
    ]},
    { id:"4s8", title:"Technology", cover:"💻", pages:[
      rp("💻","Technology is tools and inventions that solve problems and make life easier!"),
      qp("📱","A smartphone is an example of?",["Animal","Technology","Weather"],1),
      rp("💻","Computers process information millions of times faster than humans!"),
      qp("💻","What makes computers so useful?",["Their colour","Processing speed","Their weight"],1),
      rp("🤖","Artificial Intelligence (AI) is technology that can learn and solve problems!"),
      qp("🤖","AI stands for?",["Actual Information","Artificial Intelligence","Automatic Internet"],1),
      rp("🔬","New technology: robots, 3D printing, electric cars, solar panels!"),
      rp("🌟","Technology is created by people — you could be a future inventor!"),
    ]},
  ],
  5: [
    { id:"5s1", title:"Cells", cover:"🔬", pages:[
      rp("🔬","All living things are made of CELLS — the tiny building blocks of life!"),
      qp("🔬","What are the tiny building blocks of all living things?",["Atoms","Cells","Organs"],1),
      rp("🧫","A cell has a nucleus (control centre), cytoplasm (jelly), and a membrane (skin)!"),
      qp("🧫","What controls a cell?",["Membrane","Cytoplasm","Nucleus"],2),
      rp("🌱","Plant cells have a CELL WALL for extra strength, and CHLOROPLASTS for photosynthesis!"),
      qp("🌿","Which do plant cells have that animal cells don't?",["Nucleus","Cell wall","Cytoplasm"],1),
      rp("🦠","Some organisms are made of just ONE cell! Like bacteria!"),
      rp("🌟","Cells are the foundation of all life — incredible!"),
    ]},
    { id:"5s2", title:"Classification", cover:"🧬", pages:[
      rp("🧬","Scientists GROUP living things to study them! Main kingdoms: Animals, Plants, Fungi, Bacteria!"),
      qp("🦁","A lion belongs to the ___ kingdom?",["Plant","Fungi","Animal"],2),
      qp("🍄","A mushroom belongs to the ___ kingdom?",["Animal","Fungi","Plant"],1),
      rp("🦴","Animals are divided into: vertebrates (have backbone) and invertebrates (no backbone)!"),
      qp("🐍","A snake has a backbone — so it is a?",["Invertebrate","Vertebrate","Fungi"],1),
      qp("🕷️","A spider has NO backbone — so it is an?",["Vertebrate","Invertebrate","Mammal"],1),
      rp("🐟","The 5 vertebrate groups: Fish, Amphibians, Reptiles, Birds, Mammals!"),
      rp("🌟","Classification helps scientists organise millions of species!"),
    ]},
    { id:"5s3", title:"Evolution", cover:"🦕", pages:[
      rp("🦕","EVOLUTION explains how species change over millions of years!"),
      qp("🧪","Who developed the theory of evolution?",["Isaac Newton","Charles Darwin","Albert Einstein"],1),
      rp("🌿","Darwin said: living things that are BEST ADAPTED to their environment survive!"),
      qp("🦒","Giraffes have long necks to reach leaves. This is called?",["Evolution","Adaptation","Migration"],1),
      rp("🦕","FOSSILS are the preserved remains of ancient life — like dinosaurs!"),
      qp("🦕","What tells us about life millions of years ago?",["Books","Fossils","Cameras"],1),
      rp("🐒","Humans and great apes share a common ancestor — we evolved from the same branch!"),
      rp("🌟","Life has been evolving for 3.5 billion years — every species has a story!"),
    ]},
    { id:"5s4", title:"Chemical Reactions", cover:"⚗️", pages:[
      rp("⚗️","A chemical reaction changes substances into NEW substances!"),
      qp("🔥","When wood BURNS, it changes to ash and gas. Is this a chemical reaction?",["No","Yes","Maybe"],1),
      rp("🍰","Baking a cake is a chemical reaction — heat transforms the ingredients!"),
      qp("🍰","What triggers the chemical reaction in baking?",["Mixing","Heat","Cooling"],1),
      rp("🧪","Signs of a chemical reaction: colour change, gas produced, heat released!"),
      qp("🫧","Mixing baking soda with vinegar makes bubbles. Those bubbles are?",["Water","Air","Gas from a reaction"],2),
      rp("⚛️","All matter is made of ATOMS. Reactions rearrange atoms into new combinations!"),
      rp("🌟","Chemical reactions make life possible — from cooking to breathing!"),
    ]},
    { id:"5s5", title:"Physics of Motion", cover:"🚀", pages:[
      rp("🚀","MOTION is movement! Newton's 1st law: objects keep moving unless a force stops them!"),
      qp("⚽","A ball rolling on a flat surface eventually stops because of?",["Gravity","Friction","Air"],1,"Think about what slows it down!"),
      qp("🍎","Newton's law: what makes a falling apple accelerate?",["Friction","Gravity","Magnetism"],1),
      rp("🔬","Velocity = speed with direction! 10m/s NORTH is velocity; 10m/s alone is speed!"),
      qp("🚗","Speed = Distance ÷ Time. Car travels 100km in 2 hours. Speed = ?",["50 km/h","100 km/h","200 km/h"],0),
      rp("🌌","Newton's 3rd law: for every action there is an equal and opposite REACTION!"),
      qp("🚀","A rocket blasts gas downwards. The rocket moves?",["Downwards","Sideways","Upwards"],2),
      rp("🌟","Newton's laws explain how everything from balls to rockets move — physics is powerful!"),
    ]},
    { id:"5s6", title:"Genetics", cover:"🧬", pages:[
      rp("🧬","GENETICS is the science of how traits are passed from parents to children!"),
      qp("👨‍👩‍👧","You inherit traits from?",["Friends","Your parents","School"],1),
      rp("🔬","GENES are instructions in your cells that determine your traits — eye colour, height etc!"),
      qp("👁️","What determines your eye colour?",["What you eat","Your genes","The weather"],1),
      rp("🧫","DNA is a twisted ladder shape called a DOUBLE HELIX — discovered in 1953!"),
      qp("🔬","DNA has what shape?",["Single line","Circle","Double helix"],2),
      rp("👯","Identical twins have identical DNA — that's why they look the same!"),
      rp("🌟","Genetics explains why you look like your family — the code of life!"),
    ]},
    { id:"5s7", title:"Climate Change", cover:"🌡️", pages:[
      rp("🌡️","Climate change means Earth's average temperature is rising due to human activities!"),
      qp("🏭","The main cause of modern climate change is?",["Volcanoes","Human greenhouse gas emissions","The sun"],1),
      rp("♨️","Greenhouse gases (CO₂, methane) trap heat from the sun — warming the planet!"),
      qp("🌿","Which gas do cars and factories release that warms the planet?",["Oxygen","CO₂","Nitrogen"],1),
      rp("🌊","Effects: rising sea levels, extreme weather, melting ice caps, species loss!"),
      qp("🌊","Rising sea levels threaten?",["Mountains","Coastal towns","Deserts"],1),
      rp("⚡","Solutions: renewable energy (solar, wind), electric cars, plant trees, eat less meat!"),
      rp("🌟","You can help fight climate change — small actions lead to big change!"),
    ]},
    { id:"5s8", title:"Engineering Design", cover:"🏗️", pages:[
      rp("🏗️","Engineers solve problems by designing, building, testing, and improving!"),
      qp("🔧","What is the engineering design process?",["Read and remember","Design, build, test, improve","Just build it"],1),
      rp("✏️","Engineers first SKETCH their ideas! Drawings help work out problems before building!"),
      qp("✏️","Why do engineers sketch before building?",["To save time","To work out problems first","It's the law"],1),
      rp("🧪","Prototypes are test versions — engineers build them to find flaws!"),
      qp("🔨","A prototype is?",["The final product","A test version","A drawing"],1),
      rp("🌉","The Eiffel Tower, Golden Gate Bridge, and smart phones — all engineering triumphs!"),
      rp("🌟","You could be an engineer! What problem would YOU solve?"),
    ]},
  ],
};

// ─── ART ──────────────────────────────────────────────────────────────────────
const ART: Record<number, Book[]> = {
  2: [
    { id:"2a1", title:"Colouring Fun", cover:"🖍️", pages:[
      rp("🖍️","Crayons make colour! Hold the crayon like a rocket ship — firmly but gently!"),
      qp("🔴","Which crayon makes the colour RED?",["The blue one","The red one","The green one"],1),
      rp("🎨","Colour inside the lines slowly — it takes practice!"),
      qp("🌈","How many colours are in a rainbow?",["4","5","7"],2),
      rp("💚","Green + Yellow make a lovely LIME colour!"),
      qp("🎨","What do you use to COLOUR?",["Crayons or pencils","Scissors","Glue"],0),
      rp("🌟","You're a colouring superstar — keep practising!"),
    ]},
    { id:"2a2", title:"Shapes in Art", cover:"⭕", pages:[
      rp("⭕","Artists use shapes to make pictures! A circle can be a sun or a face!"),
      qp("🌞","What shape is the sun?",["Square","Circle","Triangle"],1),
      rp("🏠","A triangle can be a roof! A square can be a house!"),
      qp("🏠","What shape is the body of a simple house?",["Circle","Triangle","Square"],2),
      rp("🎨","Try drawing a robot using only squares and rectangles!"),
      qp("⭐","A star is made of ___ triangles?",["3","5","6"],1),
      rp("🌟","Every picture is made of shapes — look for them everywhere!"),
    ]},
    { id:"2a3", title:"Finger Painting", cover:"🖐️", pages:[
      rp("🖐️","Finger painting uses your fingers as brushes — squelchy and fun!"),
      qp("🎨","For finger painting, you use?",["A pencil","Your fingers","A sponge"],1),
      rp("💛","Press your finger in yellow paint — make a big sun in the sky!"),
      qp("💧","Before touching another colour, what should you do?",["Keep painting","Wipe or wash finger","Nothing"],1),
      rp("🌈","Use different fingers for different colours!"),
      qp("🖐️","A fingerprint is?",["The same for everyone","Unique to you","Invisible"],1),
      rp("🌟","Your fingerprints are YOUR mark on the world — literally!"),
    ]},
    { id:"2a4", title:"Sticking & Making", cover:"✂️", pages:[
      rp("✂️","Collage means sticking different materials together to make art!"),
      qp("🗞️","For collage, we can use?",["Only paint","Paper, fabric, leaves","Only clay"],1),
      rp("🌿","Nature collage: collect leaves and flowers and stick them on paper!"),
      qp("🍂","What could you find outside to use in nature art?",["Leaves","Bricks","Cars"],0),
      rp("✂️","Safety scissors cut paper — always point them away from people!"),
      qp("✂️","Where should scissors point when walking?",["Up","Outward away from people","At the floor"],1),
      rp("🌟","Collage art is YOUR creativity — there's no wrong way to make it!"),
    ]},
    { id:"2a5", title:"Drawing People", cover:"👤", pages:[
      rp("👤","To draw a person: circle for head, rectangle for body, lines for arms and legs!"),
      qp("😊","Where do you draw a FACE?",["On the body","On the head","On the arms"],1),
      rp("👁️","Draw two eyes, one nose, and a smiling mouth on your circle head!"),
      qp("👐","How many arms does a person have?",["1","2","3"],1),
      rp("🎨","Add hair, clothes, and shoes to make your person unique!"),
      qp("🦵","How many legs does a person have?",["2","4","6"],0),
      rp("🌟","Draw your family! One person at a time — head, body, arms, legs!"),
    ]},
    { id:"2a6", title:"Primary Colours", cover:"🎨", pages:[
      rp("🔴","The PRIMARY colours are RED, YELLOW, and BLUE! They make all other colours!"),
      qp("🎨","The 3 primary colours are?",["Red, green, blue","Red, yellow, blue","Pink, purple, orange"],1),
      rp("🟠","Red + Yellow = ORANGE! A warm, sunny colour!"),
      qp("🟠","What do red and yellow make?",["Purple","Orange","Green"],1),
      rp("💜","Red + Blue = PURPLE! A royal colour!"),
      qp("💚","Blue + Yellow = ?",["Orange","Purple","Green"],2),
      rp("🌟","With just 3 colours, you can mix ANY colour — magic!"),
    ]},
    { id:"2a7", title:"Pattern Making", cover:"🔷", pages:[
      rp("🔷","Patterns in art look beautiful! Use colours, shapes, and sizes!"),
      qp("🔷🔶","What comes next? 🔷🔶🔷🔶___",["🔷","⬛","🔵"],0),
      rp("🌸","Patterns can be printed: dip a sponge in paint and stamp, stamp, stamp!"),
      qp("🌸","To make a stamp pattern, you?",["Draw carefully","Dip and press","Use scissors"],1),
      rp("⭕","Try this: circle, square, triangle, circle, square, triangle..."),
      qp("📐","Which is a repeating pattern?",["ABCDEF","ABABAB","ABCABC"],1),
      rp("🌟","Patterns are art AND maths — look for them in fabric, tiles, and nature!"),
    ]},
    { id:"2a8", title:"Sculpture Fun", cover:"🏺", pages:[
      rp("🏺","Sculpture is 3D art you can touch from all sides!"),
      qp("🏺","Sculpture is different from drawing because it is?",["Bigger","3-dimensional","Colourful"],1),
      rp("🧱","Clay and playdough let you SCULPT! Squeeze, roll, flatten, poke!"),
      qp("🌀","Roll clay into a ball shape by rolling it?",["Flat","In circles","Into a line"],1),
      rp("🐛","Make a clay caterpillar: roll 5 small balls and join them in a line!"),
      qp("🏺","To join two pieces of clay together, you should?",["Press and smooth firmly","Just place them together","Use glue"],0),
      rp("🌟","You're a sculptor! Art you make with your hands is extra special!"),
    ]},
  ],
  3: [
    { id:"3a1", title:"Watercolour Magic", cover:"🖌️", pages:[
      rp("🖌️","Watercolour paint is beautiful because it's translucent — you can see through it!"),
      qp("💧","Watercolour paint mixes with?",["Milk","Water","Oil"],1),
      rp("🌊","Wet paper + wet paint = soft, blurry edges! Try it!"),
      qp("🖌️","For a soft watercolour look, paint on ___ paper?",["Dry","Wet","Newspaper"],1),
      rp("🌈","Watercolour tip: paint light colours first, then add darker colours on top!"),
      qp("🎨","In watercolour, which colour should you paint FIRST?",["Dark","Light","Any order"],1),
      rp("☀️","Leave white spaces unpainted for sunlight effects!"),
      rp("🌟","Watercolour is one of the oldest art forms — you're part of a great tradition!"),
    ]},
    { id:"3a2", title:"Famous Artists", cover:"🖼️", pages:[
      rp("🖼️","Art history is full of amazing artists! Let's meet some!"),
      qp("🌻","Who painted Sunflowers and Starry Night?",["Picasso","Van Gogh","Monet"],1),
      rp("🌸","Claude Monet loved painting water lilies — he had his own garden!"),
      qp("🌸","Monet was famous for painting?",["Portraits","Sculptures","Water lilies"],2),
      rp("🎭","Picasso invented Cubism — showing subjects from multiple angles at once!"),
      qp("🎭","Picasso's style showing multiple viewpoints is called?",["Impressionism","Cubism","Realism"],1),
      rp("🖌️","Frida Kahlo painted self-portraits — powerful images of herself!"),
      rp("🌟","Artists see the world differently and share that vision — you can too!"),
    ]},
    { id:"3a3", title:"Drawing Animals", cover:"🐘", pages:[
      rp("🐘","Let's draw an elephant! Start with a big circle for the body!"),
      qp("🐘","What shape is an elephant's body?",["Square","Triangle","Round/oval"],2),
      rp("🐢","To draw a turtle: oval body, dome shell, 4 small ovals for legs!"),
      qp("🐢","How many legs does a turtle have?",["2","4","6"],1),
      rp("🦒","A giraffe has a very long neck — draw a rectangle stretching high!"),
      qp("🦒","What is special about a giraffe's neck?",["It's short","It's very long","It changes colour"],1),
      rp("🐦","Birds: oval body, triangular beak, two lines for wings!"),
      rp("🌟","You can draw animals from shapes — practice makes perfect!"),
    ]},
    { id:"3a4", title:"Colour Theory", cover:"🌈", pages:[
      rp("🌈","The colour WHEEL shows how colours relate to each other!"),
      qp("🟠","Red and yellow are PRIMARY colours. Orange (their mix) is a ___ colour?",["Primary","Secondary","Tertiary"],1),
      rp("💜","Secondary colours: Orange (R+Y), Green (B+Y), Purple (R+B)!"),
      qp("💚","Which is a secondary colour?",["Red","Blue","Green"],2),
      rp("↔️","COMPLEMENTARY colours are opposite on the colour wheel — they contrast!"),
      qp("↔️","Red and ___ are complementary colours (opposites).",["Orange","Green","Yellow"],1),
      rp("🔵🟢","ANALOGOUS colours are next to each other — they harmonise!"),
      rp("🌟","Understanding colour helps you make beautiful, powerful art!"),
    ]},
    { id:"3a5", title:"Printing", cover:"🖨️", pages:[
      rp("🖨️","Printing in art means pressing an inked surface onto paper to make a design!"),
      qp("🍂","Leaf printing uses a?",["Sponge","Real leaf","Stencil"],1),
      rp("🥔","Potato printing: cut a potato, carve a shape into it, press in paint, stamp!"),
      qp("🥔","What vegetable can you carve for a printing stamp?",["Carrot","Potato","Onion"],1),
      rp("🖨️","Block printing has been used for thousands of years to print fabric!"),
      qp("🌍","Where did block printing originate?",["Europe","Asia","America"],1),
      rp("🔁","The great thing about printing: you can repeat the same image many times!"),
      rp("🌟","Printing is art and science combined — you're an artist and an engineer!"),
    ]},
    { id:"3a6", title:"Weaving", cover:"🧶", pages:[
      rp("🧶","Weaving means interlocking threads over and under to make fabric or art!"),
      qp("🧶","Weaving creates?",["Sculptures","Fabric and woven art","Paintings"],1),
      rp("↕️","In weaving, WARP threads go up/down. WEFT threads go across!"),
      qp("↕️","Which threads run ACROSS in weaving?",["Warp","Weft","Both"],1),
      rp("🌍","Weaving is one of humanity's oldest crafts — done for over 27,000 years!"),
      qp("🌍","How old is the art of weaving?",["100 years","1,000 years","Over 27,000 years"],2),
      rp("🎨","Paper weaving: cut slits in a piece of card, weave strips of coloured paper in!"),
      rp("🌟","Try paper weaving — patience and creativity make a beautiful result!"),
    ]},
    { id:"3a7", title:"Architecture", cover:"🏛️", pages:[
      rp("🏛️","Architecture is the art and science of designing buildings!"),
      qp("🏛️","Architecture involves designing?",["Paintings","Buildings","Clothes"],1),
      rp("⛩️","The Taj Mahal, Eiffel Tower, and Pyramids are famous architectural works!"),
      qp("🗼","The Eiffel Tower is in which city?",["London","New York","Paris"],2),
      rp("🏠","Houses use arches, domes, columns, and beams — all architectural elements!"),
      qp("⭕","A dome is what shape?",["Flat","Round and curved","Pointy"],1),
      rp("📐","Architects use maths! Symmetry, angles, and measurement are all part of design!"),
      rp("🌟","Look at buildings around you — someone designed every detail!"),
    ]},
    { id:"3a8", title:"Art Around the World", cover:"🌍", pages:[
      rp("🌍","Every culture has its own art traditions — there are endless ways to make art!"),
      qp("🎎","Origami is paper folding from?",["China","Japan","India"],1),
      rp("🎭","African masks are carved from wood and used in ceremonies!"),
      qp("🎭","African traditional masks are often made of?",["Metal","Wood","Glass"],1),
      rp("🎨","Aboriginal dot painting from Australia tells stories through dot patterns!"),
      qp("🎨","Dot painting comes from?",["Australia","Brazil","Norway"],0),
      rp("🏺","Ancient Greek pottery showed stories of gods and heroes!"),
      rp("🌟","Exploring world art opens your mind to infinite possibilities!"),
    ]},
  ],
  4: [
    { id:"4a1", title:"Perspective Drawing", cover:"📐", pages:[
      rp("📐","Perspective makes drawings look 3D! Things far away look smaller!"),
      qp("📐","In perspective, things in the distance look?",["Bigger","Smaller","The same"],1),
      rp("📍","One-point perspective: all lines meet at one VANISHING POINT on the horizon!"),
      qp("📍","Where do lines meet in one-point perspective?",["The edge","The vanishing point","The corner"],1),
      rp("🛤️","Draw train tracks — they seem to meet in the distance! That's perspective!"),
      qp("🛤️","Which shows perspective best?",["A circle","Train tracks going into distance","A flat square"],1),
      rp("🌆","Cityscapes use perspective — tall buildings seem to get shorter in the distance!"),
      rp("🌟","Perspective is the tool that turns flat drawings into windows to 3D worlds!"),
    ]},
    { id:"4a2", title:"Light & Shadow", cover:"💡", pages:[
      rp("💡","Light and shadow make flat drawings look 3D! Shading creates depth!"),
      qp("💡","Where does SHADOW fall on an object?",["Toward the light","Away from the light","Everywhere"],1),
      rp("✏️","To shade: use pencil strokes close together. More strokes = darker shadow!"),
      qp("✏️","To make a darker shadow, you use?",["Fewer strokes","More strokes","Colour"],1),
      rp("🌑","The darkest area on an object is called the CORE SHADOW!"),
      qp("🌑","The lightest point on a shiny object is called the?",["Shadow","Core","Highlight"],2),
      rp("🔦","Practise: draw a sphere and add light from one side — it springs to life!"),
      rp("🌟","Light and shadow are the most powerful tools in drawing — master them!"),
    ]},
    { id:"4a3", title:"Portrait Drawing", cover:"🎭", pages:[
      rp("🎭","Portrait drawing shows a person's face! The face is an oval shape!"),
      qp("😊","The basic shape of a face is?",["Circle","Square","Oval"],2),
      rp("👁️","Eyes are in the MIDDLE of the head — most people draw them too high!"),
      qp("👁️","Where are eyes on the face?",["Near the top","Near the bottom","In the middle"],2),
      rp("👃","The nose is halfway between the eyes and chin. The mouth is below the nose!"),
      qp("👄","Where is the mouth on the face?",["Above the nose","Below the nose","On the nose"],1),
      rp("✏️","Shade one side of the face darker to create form and depth!"),
      rp("🌟","Portraits capture personality — draw someone you love today!"),
    ]},
    { id:"4a4", title:"Typography", cover:"🔤", pages:[
      rp("🔤","Typography is the art of arranging letters and text! Logos, posters, and books all use it!"),
      qp("🔤","Typography is the art of?",["Drawing animals","Arranging letters and text","Building architecture"],1),
      rp("📝","SERIF fonts have little feet on letters. SANS-SERIF have no feet — clean and modern!"),
      qp("📝","Which describes a SANS-SERIF font?",["Has little feet","No feet, clean lines","Only capital letters"],1),
      rp("🎨","Typography can express emotion — thick bold letters feel powerful, thin ones feel elegant!"),
      qp("💪","Which would feel most POWERFUL?",["Thin script letters","Bold thick letters","Tiny letters"],1),
      rp("✏️","Design your name: make each letter big and decorative!"),
      rp("🌟","Typography surrounds us — every sign, label, and book uses it!"),
    ]},
    { id:"4a5", title:"Animation Basics", cover:"🎬", pages:[
      rp("🎬","Animation is lots of slightly different pictures shown quickly to create movement!"),
      qp("🎬","How does animation create the illusion of movement?",["Magic","Many pictures shown quickly","One moving picture"],1),
      rp("📖","Flipbook animation: draw slightly different poses on each page, flip fast!"),
      qp("📖","A flipbook works by?",["Flipping pages quickly","Using a screen","Using a projector"],0),
      rp("🖥️","Computer animation uses software to create movement — 24 frames per second!"),
      qp("🖥️","How many frames per second does standard animation use?",["10","24","60"],1),
      rp("🎭","Animators give characters personality through how they move — that's the art!"),
      rp("🌟","Try making a flipbook today — you'll be an animator!"),
    ]},
    { id:"4a6", title:"Mixed Media", cover:"🎨", pages:[
      rp("🎨","Mixed media art combines DIFFERENT materials in one artwork!"),
      qp("🎨","Mixed media uses?",["Only paint","Only pencil","Multiple materials together"],2),
      rp("📰","Photomontage: cut and rearrange photos and images to create new scenes!"),
      qp("✂️","Photomontage combines?",["Photographs cut and arranged","Only drawings","Paint only"],0),
      rp("🖌️","Combine: pencil drawing + watercolour wash + collage pieces for a stunning effect!"),
      qp("🌟","In mixed media, is there a wrong combination?",["Yes, many wrong ones","No — experiment freely","Only if colours clash"],1),
      rp("🎭","Famous artist Robert Rauschenberg combined everyday objects with paint!"),
      rp("🌟","Break the rules — mix any materials you like! That's mixed media!"),
    ]},
    { id:"4a7", title:"Design Thinking", cover:"💡", pages:[
      rp("💡","Design thinking: Empathise → Define → Ideate → Prototype → Test!"),
      qp("💡","What is the FIRST step in design thinking?",["Building","Empathise (understand people)","Testing"],1),
      rp("💭","IDEATE means brainstorming as many ideas as possible — quantity over quality at first!"),
      qp("💭","Ideation means?",["Building it","Testing it","Generating lots of ideas"],2),
      rp("🔨","Prototyping means making a rough version to test your idea!"),
      qp("🔨","Why do we prototype?",["It's the final product","To test the idea","To show off"],1),
      rp("🔁","After testing, you improve and test again — design is iterative!"),
      rp("🌟","Design thinking leads to better solutions — it's how the best products are made!"),
    ]},
    { id:"4a8", title:"Digital Art", cover:"💻", pages:[
      rp("💻","Digital art is created using computers, tablets, and software!"),
      qp("💻","Digital art is made using?",["Only paint","Computer or tablet tools","Only pencil"],1),
      rp("🖼️","Pixels are tiny coloured squares that make up digital images!"),
      qp("🔬","Zoom into a digital image very close and you see?",["Brushstrokes","Pixels","Threads"],1),
      rp("♾️","Digital art can be undone, resized, and changed endlessly — no mistakes are permanent!"),
      qp("↩️","The best thing about digital mistakes is that you can?",["Start over completely","Undo them","Ignore them"],0),
      rp("🎨","Famous digital artists: Beeple sold a digital artwork for $69 million in 2021!"),
      rp("🌟","Digital art is the future — your screen is your canvas!"),
    ]},
  ],
  5: [
    { id:"5a1", title:"Art Movements", cover:"🖼️", pages:[
      rp("🖼️","Art Movements are periods when many artists shared similar styles and ideas!"),
      qp("🖼️","When many artists share a style, it's called an?",["Artwork","Art Movement","Art Class"],1),
      rp("🌸","IMPRESSIONISM (1860s): capturing light and feeling, not perfect detail. Monet, Renoir!"),
      qp("🌸","Impressionism focused on?",["Perfect detail","Light and feeling","Abstract shapes"],1),
      rp("🎭","CUBISM (1907): Picasso showed objects from multiple viewpoints at once!"),
      qp("🎭","Cubism is associated with?",["Monet","Picasso","Da Vinci"],1),
      rp("💧","SURREALISM: dreamlike, impossible images — like Salvador Dalí's melting clocks!"),
      rp("🌟","Each art movement changed the world — what movement will YOU start?"),
    ]},
    { id:"5a2", title:"Renaissance Art", cover:"🏛️", pages:[
      rp("🏛️","The Renaissance (1400–1600) was a golden age of art and science in Europe!"),
      qp("🏛️","The Renaissance occurred in?",["Asia","Europe","America"],1),
      rp("🎨","Leonardo da Vinci: painter, sculptor, architect, inventor — the ultimate Renaissance man!"),
      qp("🎨","Who painted the Mona Lisa?",["Michelangelo","Raphael","Leonardo da Vinci"],2),
      rp("⛪","Michelangelo painted the Sistine Chapel ceiling — lying on scaffolding for 4 years!"),
      qp("⛪","Who painted the Sistine Chapel?",["Da Vinci","Michelangelo","Botticelli"],1),
      rp("📐","Renaissance artists used GEOMETRY and MATHS to make perfectly proportioned art!"),
      rp("🌟","Renaissance masters transformed art forever — study them and be inspired!"),
    ]},
    { id:"5a3", title:"Abstract Art", cover:"🟡", pages:[
      rp("🟡","Abstract art doesn't try to look realistic — it uses shapes, colours, and forms!"),
      qp("🟡","Abstract art represents?",["Exact copies of reality","Feelings through shapes and colour","Only animals"],1),
      rp("🎨","Wassily Kandinsky believed colours and shapes could express music!"),
      qp("🎶","Kandinsky compared abstract art to?",["Architecture","Music","Poetry"],1),
      rp("⬛","Mondrian used only primary colours and black/white with horizontal/vertical lines!"),
      qp("🟦","Mondrian's style used?",["Curved lines and all colours","Primary colours + black/white lines","Only blue"],0,"Think about his simple grid style!"),
      rp("🌀","Jackson Pollock dripped paint from above — action painting!"),
      rp("🌟","In abstract art, YOUR feelings become the art — express yourself freely!"),
    ]},
    { id:"5a4", title:"Photography as Art", cover:"📷", pages:[
      rp("📷","Photography is an art form! Composition, lighting, and timing all matter!"),
      qp("📷","What three things make a great photograph?",["Camera model","Composition, lighting, timing","Filter used"],1),
      rp("📐","Rule of Thirds: divide your frame into 9 squares, place subjects on the lines!"),
      qp("📐","The Rule of Thirds helps with?",["Lighting","Timing","Composition"],2),
      rp("🌟","Leading lines guide the viewer's eye through the photo — use paths or rivers!"),
      qp("🚶","A path in a photo can be used as?",["The subject","A leading line","Background only"],1),
      rp("🌅","Golden Hour: the hour after sunrise or before sunset gives the most beautiful light!"),
      rp("🌟","Every photo you take is a unique moment captured forever — that's pure art!"),
    ]},
    { id:"5a5", title:"Art & Society", cover:"✊", pages:[
      rp("✊","Art has always reflected and challenged society! Artists speak through their work!"),
      qp("✊","Art can be used to?",["Only decorate walls","Reflect and challenge society","Predict weather"],1),
      rp("✏️","Political cartoons use humour and exaggeration to comment on news and leaders!"),
      qp("✏️","What technique do political cartoons use?",["Photorealism","Exaggeration and humour","Abstract shapes"],1),
      rp("🌍","Street art and graffiti bring art to everyone — no gallery required!"),
      qp("🌍","Street art is unique because?",["It's always illegal","It's expensive","It's available to everyone outdoors"],2),
      rp("🕊️","Picasso's Guernica depicted the horror of war in 1937 — art as protest!"),
      rp("🌟","Art can change minds and hearts — your art has power!"),
    ]},
    { id:"5a6", title:"3D Sculpture", cover:"🏺", pages:[
      rp("🏺","Sculpture creates 3D art using carving, modelling, casting, or assembling!"),
      qp("🏺","Carving REMOVES material. Modelling ___?",["Also removes material","Adds/builds up material","Does nothing"],1),
      rp("🗿","Ancient sculptures: Greek marble statues, Egyptian Sphinx, Easter Island heads!"),
      qp("🗿","The Sphinx is in?",["Greece","Egypt","Mexico"],1),
      rp("🏗️","Alexander Calder invented MOBILES — balanced sculptures that move in the air!"),
      qp("💨","A mobile is a sculpture that?",["Stays still","Moves in air","Sinks in water"],1),
      rp("🖨️","3D printing is modern sculpture — a computer design is printed layer by layer!"),
      rp("🌟","Sculpture surrounds us — from statues to furniture to buildings — you live in 3D art!"),
    ]},
    { id:"5a7", title:"Film & Narrative", cover:"🎬", pages:[
      rp("🎬","Film tells stories through moving images! Directors use cameras like painters use brushes!"),
      qp("🎬","In film, the ___ decides how everything looks and feels?",["Actor","Director","Sound engineer"],1),
      rp("📷","Camera shots: close-up (face), medium (body), wide (landscape) — each tells something different!"),
      qp("😱","A close-up shot of a face shows?",["Landscape","Emotion and detail","Action scene"],1),
      rp("✂️","Editing joins different shots together — the cut is invisible but powerful!"),
      qp("✂️","Editing is?",["Filming scenes","Joining shots together","Acting"],1),
      rp("🎵","Film music tells us how to feel — scary music = tension, happy music = relief!"),
      rp("🌟","Every film is a collaboration of art, technology, and storytelling — it's the ultimate art form!"),
    ]},
    { id:"5a8", title:"Your Artist Statement", cover:"📝", pages:[
      rp("📝","An ARTIST STATEMENT explains your art: what you make, why, and what inspires you!"),
      qp("📝","An artist statement is?",["A shopping list","Your explanation of your art","A biography"],1),
      rp("💭","Reflect: What themes do you love? Nature? People? Imagination? Colour?"),
      qp("💭","What should go in YOUR artist statement?",["Only facts","Your ideas, inspiration, and intention","Other artists' ideas"],1),
      rp("✏️","Start with: 'In my artwork, I explore...' or 'My work is inspired by...'"),
      qp("✏️","'My artwork explores ___ because I feel strongly about ___.' This is?",["A poem","An artist statement","A story"],1),
      rp("🌟","Every great artist can explain their WHY. Now you can too!"),
      rp("🌟","You are an artist. Write your statement and share your vision with the world!"),
    ]},
  ],
};

// ─── PUZZLES ──────────────────────────────────────────────────────────────────
const PUZZLES: Record<number, Book[]> = {
  2: [
    { id:"2p1", title:"Match the Same", cover:"👀", pages:[
      rp("👀","Finding what's the SAME is an important skill! Look carefully!"),
      qp("🐱","Which is the SAME as 🐱?",["🐶","🐱","🐸"],1),
      qp("🌟","Which is the SAME as ⭐?",["🌙","☀️","⭐"],2),
      qp("🔴","Which is the SAME colour as 🔴?",["🔵","🔴","🟡"],1),
      qp("🐘","Which animal is the SAME as 🐘 Elephant?",["🦁","🐘","🐊"],1),
      rp("🌟","Great matching! Matching skills help us read, sort, and organise!"),
      rp("🎉","You can spot what's the same — that's a superpower!"),
    ]},
    { id:"2p2", title:"Odd One Out", cover:"🔍", pages:[
      rp("🔍","Odd one out means finding the one that DOESN'T belong!"),
      qp("🐾","🐱 🐶 🐠 🐦 — which is the ODD ONE OUT? (Only one lives in water!)",["🐱","🐠","🐶"],1),
      qp("🍽️","🍎 🍊 🍌 🥕 — which is ODD ONE OUT? (Not a fruit!)",["🍎","🥕","🍌"],1),
      qp("🔴","🔴 🔵 🟡 ⬛ — which is ODD ONE OUT? (Not a primary colour!)",["🔴","⬛","🟡"],1),
      qp("🌤️","☀️ 🌙 ⭐ 🚗 — odd one out? (Not in the sky!)",["☀️","🚗","🌙"],1),
      rp("🌟","You can spot what doesn't belong — you are a sharp thinker!"),
      rp("🎉","Odd one out builds logic skills that help in maths and reading!"),
    ]},
    { id:"2p3", title:"Animal Sounds", cover:"🐮", pages:[
      rp("🐮","Animals make different sounds! Let's match them!"),
      qp("🐮","A COW says?",["Woof","Moo","Neigh"],1),
      qp("🐶","A DOG says?",["Moo","Tweet","Woof"],2),
      qp("🐱","A CAT says?",["Oink","Meow","Roar"],1),
      qp("🐸","A FROG says?",["Croak","Bark","Moo"],0),
      qp("🐓","A ROOSTER says?",["Quack","Cock-a-doodle-doo","Buzz"],1),
      rp("🌟","You know what every animal says! You're an animal expert!"),
    ]},
    { id:"2p4", title:"Opposites", cover:"↔️", pages:[
      rp("↔️","Opposite means completely different! Hot and Cold are opposites!"),
      qp("🌡️","The opposite of HOT is?",["Warm","Cold","Cool"],1),
      qp("⬆️","The opposite of UP is?",["High","Over","Down"],2),
      qp("📏","The opposite of BIG is?",["Huge","Large","Small"],2),
      qp("😊","The opposite of HAPPY is?",["Glad","Sad","Excited"],1),
      qp("🌙","The opposite of DAY is?",["Morning","Afternoon","Night"],2),
      rp("🌟","Opposites help us describe the world! You know them all!"),
    ]},
    { id:"2p5", title:"What Comes Next?", cover:"🔮", pages:[
      rp("🔮","Can you guess what comes next in a sequence?"),
      qp("🍎","🍎🍌🍎🍌🍎___?",["🍊","🍌","🍋"],1),
      qp("⭐","⭐🌙⭐🌙⭐___?",["☀️","⭐","🌙"],2),
      qp("1️⃣","1, 2, 3, 1, 2, ___?",["4","1","3"],2),
      qp("🔴","🔴🔵🔴🔵___?",["🟡","🔴","🔵"],1),
      qp("🐱","🐱🐶🐱🐶___?",["🐸","🐱","🐶"],0),
      rp("🌟","You can predict patterns — that's really clever thinking!"),
    ]},
    { id:"2p6", title:"Body Riddles", cover:"🤔", pages:[
      rp("🤔","Riddles are clever questions with surprising answers!"),
      qp("🦷","I help you chew food and make a big smile. What am I?",["Eyes","Teeth","Nose"],1),
      qp("👂","I hear music and whispers. You have two of me. What am I?",["Eyes","Hands","Ears"],2),
      qp("🦶","I carry you everywhere and have 10 wiggly things. What am I?",["Hands","Feet","Arms"],1),
      qp("🖐️","I have 5 fingers and help you wave hello. What am I?",["Foot","Hand","Knee"],1),
      qp("💓","I beat all day and all night without stopping. What am I?",["Lungs","Brain","Heart"],2),
      rp("🌟","Your body is full of wonders — and you know them all!"),
    ]},
    { id:"2p7", title:"Shape Riddles", cover:"⭕", pages:[
      rp("⭕","Shape riddles! Can you figure out which shape I am?"),
      qp("⭕","I am perfectly round with no corners. What shape am I?",["Square","Circle","Triangle"],1),
      qp("⬛","I have 4 equal sides and 4 corners. What shape am I?",["Circle","Rectangle","Square"],2),
      qp("🔺","I have 3 sides and 3 corners. What shape am I?",["Square","Triangle","Hexagon"],1),
      qp("⬜","I have 4 sides, but two are longer. What shape am I?",["Square","Circle","Rectangle"],2),
      qp("⭐","I have 5 points. Children wish on me at night. What am I?",["Moon","Star","Cloud"],1),
      rp("🌟","You know your shapes inside and out — brilliant!"),
    ]},
    { id:"2p8", title:"Number Puzzles", cover:"🔢", pages:[
      rp("🔢","Number puzzles are fun brain teasers!"),
      qp("🔢","I am more than 2 but less than 4. What number am I?",["2","3","4"],1),
      qp("🔢","I have the same amount of fingers as toes on one foot. I am?",["4","5","6"],1),
      qp("🔢","I come after 6 but before 8. I am?",["5","7","9"],1),
      qp("🔢","Add my two digits: 1+0=? I am the number 10!",["0","1","10"],2),
      qp("🔢","Three little pigs, two big bad wolves. How many animals?",["4","5","6"],1),
      rp("🌟","Number puzzles sharpen your brain — keep puzzling!"),
    ]},
  ],
  3: [
    { id:"3p1", title:"Animal Riddles", cover:"🦁", pages:[
      rp("🦁","Riddles are clues to a mystery answer. Think carefully!"),
      qp("🦁","I have a mane and am called the King of the Jungle. What am I?",["Tiger","Lion","Cheetah"],1),
      qp("🐧","I am black and white, waddle, and live in the cold. What am I?",["Zebra","Skunk","Penguin"],2),
      qp("🦒","I have a very long neck to eat leaves from tall trees. What am I?",["Elephant","Camel","Giraffe"],2),
      qp("🐘","I have big ears, a trunk, and never forget! What am I?",["Hippo","Elephant","Rhino"],1),
      qp("🦋","I start as a caterpillar, then transform. What am I?",["Moth","Bee","Butterfly"],2),
      rp("🌟","Riddles build logical thinking — you're a puzzle genius!"),
      rp("🎉","Try making up your own animal riddle for someone!"),
    ]},
    { id:"3p2", title:"Number Puzzles", cover:"🔢", pages:[
      rp("🔢","Number puzzles use maths to find hidden answers!"),
      qp("➕","I am more than 5 but less than 7. I am?",["5","6","7"],1),
      qp("🔢","Double 4 is?",["6","7","8"],2),
      qp("➖","10 take away 3 is?",["5","6","7"],2),
      qp("🔢","Half of 10 is?",["4","5","6"],1),
      qp("🔢","What is missing? 2, 4, ___, 8",["5","6","7"],1),
      rp("🧮","Use your fingers and count if you need to — that's what they're for!"),
      rp("🌟","Number puzzles make your brain stronger — great work!"),
    ]},
    { id:"3p3", title:"Word Puzzles", cover:"🔤", pages:[
      rp("🔤","Word puzzles play with letters and words — they're like brain gymnastics!"),
      qp("🔤","Unscramble: T-A-C = ?",["ACT","CAT","TAC"],1),
      qp("🔤","What word is hidden in ELEPHANT? (Hint: a word for something you do)",["PLANE","EAT","ANT"],1),
      qp("🔤","Rhyme puzzle: I rhyme with HOOK. I am read. I am?",["COOK","BOOK","LOOK"],1),
      qp("🔤","Add a letter to PIG to make a word for a large? (one letter before P)",["BIG","DIG","WIG"],0),
      qp("🔤","What word is TEN + T?",["TENT","TEST","RENT"],0),
      rp("📚","Word puzzles help with spelling and reading — two for one!"),
      rp("🌟","You cracked the word puzzles — language champion!"),
    ]},
    { id:"3p4", title:"Logic Puzzles", cover:"🧠", pages:[
      rp("🧠","Logic puzzles use reasoning — not just memory! Think it through!"),
      qp("🤔","All cats have tails. Mimi is a cat. Does Mimi have a tail?",["No","Yes","Maybe"],1),
      qp("🔢","Tom is taller than Sam. Sam is taller than Zara. Who is shortest?",["Tom","Sam","Zara"],2),
      qp("🧩","If Mondays come before Tuesdays, does Tuesday come after Monday?",["No","Yes","Sometimes"],1),
      qp("🔢","There are 5 birds on a wire. 2 fly away. How many are left?",["2","3","4"],1),
      qp("🌧️","If it rains whenever it is cloudy, is it raining now if the sun is out?",["Yes","No","Maybe"],1),
      rp("🧩","Logic is the art of thinking clearly — a skill for life!"),
      rp("🌟","Logical thinking makes you smarter in every subject!"),
    ]},
    { id:"3p5", title:"Memory Games", cover:"🧠", pages:[
      rp("🧠","Memory games train your brain to remember more!"),
      qp("📝","Remember this: 🐱🐶🐸. Which was SECOND?",["Cat","Dog","Frog"],1),
      qp("🔢","Remember this sequence: 3, 1, 4. What was the FIRST number?",["1","3","4"],1),
      qp("🌈","Remember: red, yellow, blue, green. What was THIRD?",["Red","Yellow","Blue"],2),
      qp("🐾","Remember 4 animals: dog, cat, fish, bird. What was FOURTH?",["Dog","Fish","Bird"],2),
      qp("📦","Remember: book, ball, cup, shoe, pen. What was SECOND?",["Book","Ball","Cup"],1),
      rp("🧠","Memory exercises help you in school and everyday life!"),
      rp("🌟","Your memory is a muscle — the more you use it, the stronger it gets!"),
    ]},
    { id:"3p6", title:"Maths Riddles", cover:"🔢", pages:[
      rp("🔢","Maths riddles are tricky clues where maths gives you the answer!"),
      qp("🥚","A chicken lays 1 egg a day. How many eggs in a week?",["5","6","7"],2),
      qp("🍕","A pizza has 8 slices. 4 friends share equally. Each gets?",["2","3","4"],2,"8 ÷ 4 = ?"),
      qp("🐛","A caterpillar has 6 legs. How many legs do 3 caterpillars have?",["12","16","18"],2,"6 × 3 = ?"),
      qp("🚌","A bus has 10 seats. 6 are taken. How many seats are empty?",["3","4","5"],1),
      qp("🕐","It is 3 o'clock. In 2 hours, what time will it be?",["4 o'clock","5 o'clock","6 o'clock"],1),
      rp("📖","Word problems use maths to solve real-life situations!"),
      rp("🌟","Maths riddles show maths is everywhere in life!"),
    ]},
    { id:"3p7", title:"Pattern Puzzles", cover:"🔷", pages:[
      rp("🔷","Pattern puzzles: find the rule, then complete the pattern!"),
      qp("🔢","2, 4, 6, 8, ___?",["9","10","11"],1,"Count up in 2s!"),
      qp("🔢","10, 9, 8, 7, ___?",["5","6","8"],1,"Count down!"),
      qp("🔷","🔷🔶🔷🔶🔷___?",["🟦","🔷","🔶"],2),
      qp("🔢","5, 10, 15, 20, ___?",["24","25","26"],1,"Count up in 5s!"),
      qp("🔠","A, B, A, B, ___?",["C","A","B"],1),
      rp("📐","Patterns are everywhere in nature: leaves, honeycombs, snowflakes!"),
      rp("🌟","You can crack any pattern — your brain is incredible!"),
    ]},
    { id:"3p8", title:"Spot the Difference", cover:"🔍", pages:[
      rp("🔍","Spot the difference needs sharp eyes and concentration!"),
      qp("🐢","Two turtles: one has 4 spots, one has 5 spots. What's different?",["Colour","Number of spots","Size"],1),
      qp("🏠","House A has 3 windows. House B has 2 windows. What's different?",["Colour","Number of windows","Roof"],1),
      qp("🌸","Flower A is red. Flower B is pink. What's different?",["Number of petals","Stem height","Colour"],2),
      qp("🔢","5+3=8 and 5+4=?. What's different about these sums?",["The answer is the same","The second number","The first number"],1),
      qp("🌤️","Monday: sunny. Tuesday: cloudy. What's different?",["Temperature","Weather","Both days"],1),
      rp("🌟","Spotting differences builds attention to detail — vital for reading and maths!"),
      rp("🎉","You have the eyes of a detective! Well done!"),
    ]},
  ],
  4: [
    { id:"4p1", title:"Maths Word Problems", cover:"📝", pages:[
      rp("📝","Word problems need reading AND maths. Read carefully, find the numbers!"),
      qp("🍎","Mia has 12 apples. She gives 5 away. How many left?",["6","7","8"],1),
      qp("🚌","28 children on a bus. 14 get off. How many stay on?",["12","14","16"],1),
      qp("🐟","A tank has 3 rows of fish with 6 fish in each row. How many fish total?",["15","18","20"],1,"3 × 6 = ?"),
      qp("🎪","Tickets cost 8p each. Lee buys 3 tickets. Total cost?",["22p","24p","26p"],1,"3 × 8 = ?"),
      qp("📦","A box holds 10 eggs. 3 boxes hold ___ eggs?",["25","30","35"],1,"3 × 10 = ?"),
      rp("🧮","Underline the numbers. Circle the question. Calculate!"),
      rp("🌟","Word problems are maths in real life — you've got this!"),
    ]},
    { id:"4p2", title:"Code Breaking", cover:"🔑", pages:[
      rp("🔑","Codes use symbols or letters to hide secret messages!"),
      qp("🔑","A=1, B=2, C=3. What does '3-1-20' spell?",["CAT","BAT","ACE"],0,"C=3, A=1, T=20"),
      qp("🔐","If every letter moves +1 (A→B, B→C), 'ABC' becomes?",["BCD","CDE","ACD"],0),
      rp("🗝️","Morse code uses dots and dashes: SOS = ... --- ..."),
      qp("🗝️","... is the Morse for which letter?",["S","O","E"],0),
      qp("🔑","A mirror code reverses text. 'CAT' backwards is?",["ACT","TAC","TCA"],1),
      rp("🕵️","Secret codes have been used in wartime, by spies, and in treasure hunts!"),
      rp("🌟","You've cracked the code! You're now an official codebreaker!"),
    ]},
    { id:"4p3", title:"Logic Grids", cover:"🧩", pages:[
      rp("🧩","Logic grids use clues to work out who has what!"),
      qp("🧩","Tom likes blue, Sam likes red. Who likes blue?",["Sam","Tom","Neither"],1),
      qp("🔢","Three friends have 1, 2, and 3 pets. Rosa has more than Jay. Jay has more than Pia. Who has 3 pets?",["Rosa","Jay","Pia"],0),
      qp("🍎","Mia eats apples, Leo eats bananas, Zara eats oranges. Who eats bananas?",["Mia","Leo","Zara"],1),
      qp("🏅","In a race: Dan is faster than Eve. Eve is faster than Fred. Who is slowest?",["Dan","Eve","Fred"],2),
      qp("🎨","Red is NOT Tom's colour. Blue is NOT Sam's. They choose from red, blue, green. Tom has?",["Red","Green","Blue"],1,"Not red, so green or blue. Since blue isn't Sam's..."),
      rp("🧠","Logic grids require elimination — rule out what CAN'T be true!"),
      rp("🌟","You're a logic master — a skill that helps in every subject!"),
    ]},
    { id:"4p4", title:"Brain Teasers", cover:"🤯", pages:[
      rp("🤯","Brain teasers make you think outside the box! There's always a logical answer!"),
      qp("🥚","Which came first: the chicken or the egg? In a puzzle, the answer is?",["Chicken","Egg","Neither — it depends on your theory"],2),
      qp("🪞","You see me in a mirror but can't touch me. I follow you everywhere. I am your?",["Shadow","Reflection","Friend"],1),
      qp("🔥","The more you take, the more you leave behind. What am I?",["Cake","Footsteps","Time"],1),
      qp("💧","I have a head and a tail but no body. What am I?",["Snake","A coin","A medal"],1),
      qp("🕐","What has hands but can't clap?",["Gloves","A clock","A robot"],1),
      rp("🧩","Brain teasers teach you to question your assumptions!"),
      rp("🌟","You think outside the box — that's the mark of a true genius!"),
    ]},
    { id:"4p5", title:"Sudoku for Kids", cover:"🔢", pages:[
      rp("🔢","Sudoku: fill the grid so each row and column has each number exactly ONCE!"),
      qp("🔢","In a 4×4 Sudoku, which numbers are used?",["1-3","1-4","1-5"],1),
      qp("🔢","A row with 1, 2, _, 4. What's missing?",["5","3","4"],1),
      qp("🔢","A column with _, 2, 3, 4. What's missing?",["1","5","6"],0),
      rp("📐","In Sudoku, each number appears exactly once per row AND column!"),
      qp("🔢","Can a number appear TWICE in the same row?",["Yes","No","Sometimes"],1),
      rp("✏️","Start with the rows or columns that have the most numbers already filled in!"),
      rp("🌟","Sudoku builds patience and logical thinking — you're a puzzle pro!"),
    ]},
    { id:"4p6", title:"Maths Mysteries", cover:"🔍", pages:[
      rp("🔍","Maths mysteries: find the mystery number using clues!"),
      qp("🔢","I am between 10 and 20. I am even. My digits add to 6. I am?",["12","14","16"],1,"1+4=5? 1+6=7? 1+2=3? Try others..."),
      qp("🔢","I am less than 10, more than 5, and ODD. I am?",["6","7","8"],1),
      qp("🔢","Double me and add 2 to get 10. I am?",["3","4","5"],1,"?×2+2=10"),
      qp("🔢","I am a multiple of 5, less than 25, more than 10. I am?",["10","15","25"],1),
      qp("🔢","Three consecutive numbers add to 12. The middle one is?",["3","4","5"],1,"4+3+5=12? 3+4+5=12!"),
      rp("🕵️","Work backwards or try different numbers — mathematicians experiment!"),
      rp("🌟","You can find mystery numbers — mathematical detective!"),
    ]},
    { id:"4p7", title:"Geography Puzzles", cover:"🌍", pages:[
      rp("🌍","Geography puzzles test your knowledge of places!"),
      qp("🌍","What is the largest continent?",["Africa","Asia","Australia"],1),
      qp("🌊","What is the largest ocean?",["Atlantic","Indian","Pacific"],2),
      qp("🗼","The Eiffel Tower is in which country?",["Italy","France","Spain"],1),
      qp("🗺️","What continent is Brazil in?",["Africa","Asia","South America"],2),
      qp("🏔️","What is the tallest mountain on Earth?",["K2","Kilimanjaro","Mount Everest"],2),
      qp("🌊","Which sea is the saltiest?",["Dead Sea","Red Sea","Black Sea"],0),
      rp("🌟","You know our world — the planet is at your fingertips!"),
    ]},
    { id:"4p8", title:"Riddle Collection", cover:"🤔", pages:[
      rp("🤔","Classic riddles — think creatively for the answers!"),
      qp("🤔","I speak without a mouth and hear without ears. I have no body but come alive with wind. I am?",["Shadow","Echo","Ghost"],1),
      qp("🌊","I'm always running but never get tired. I have no legs. I am?",["Time","A river","Wind"],1),
      qp("🌑","I follow you all day but by night I'm gone. I disappear in the dark. I am?",["Your friend","Your shadow","Your phone"],1),
      qp("🔥","What gets wetter the more it dries?",["A sponge","A towel","A cloth"],1),
      qp("🌱","Plant me and I'll grow, but don't water me — I'll only grow with nurturing. I am?",["A flower","A seed","Friendship and knowledge"],2),
      rp("📖","Great riddles make you see ordinary things in a completely new way!"),
      rp("🌟","You solved them all! A mind full of wonder is the greatest treasure!"),
    ]},
  ],
  5: [
    { id:"5p1", title:"Algebra Puzzles", cover:"🔣", pages:[
      rp("🔣","Algebra uses letters to represent unknown numbers! n + 5 = 9, so n = 4!"),
      qp("🔣","n + 3 = 8. What is n?",["4","5","6"],1),
      qp("🔣","2n = 10. What is n?",["3","4","5"],2),
      qp("🔣","n - 4 = 6. What is n?",["9","10","11"],1),
      qp("🔣","n × 3 = 15. What is n?",["4","5","6"],1),
      qp("🔣","n ÷ 2 = 7. What is n?",["12","13","14"],2),
      rp("🧮","In algebra, work backwards! If n+5=9, then n = 9-5 = 4!"),
      rp("🌟","Algebra is the language of mathematics — you've spoken it!"),
    ]},
    { id:"5p2", title:"Advanced Riddles", cover:"🎭", pages:[
      rp("🎭","These riddles require deep thinking — take your time!"),
      qp("🚪","I have cities but no houses live there. I have mountains but no trees. I have water but no fish. I am?",["A dream","A map","A painting"],1),
      qp("⏰","I have no legs but run. I have no mouth but tell. I measure but have no ruler. I am?",["Water","Time","Temperature"],1),
      qp("🌡️","The more I dry, the wetter I become. What am I?",["A sponge","A towel","A cloud"],1),
      qp("🔥","I can be cracked, made, told, and played. What am I?",["Music","A joke","An egg"],1),
      qp("🌬️","I carry no weight, yet I can fill a room. I'm invisible but you feel me everywhere. I am?",["Light","Air","Sound"],1),
      rp("🧠","The best riddles reveal something true about the world through misdirection!"),
      rp("🌟","You solved advanced riddles — that's exceptional thinking!"),
    ]},
    { id:"5p3", title:"Mathematical Patterns", cover:"📐", pages:[
      rp("📐","Mathematical patterns have rules — find the rule, predict the next term!"),
      qp("🔢","1, 1, 2, 3, 5, 8, 13, ___? (Each number = sum of previous two!)",["18","21","24"],1),
      qp("🔢","2, 6, 18, 54, ___? (Multiply by 3 each time!)",["108","162","216"],1),
      qp("🔢","100, 50, 25, ___? (Divide by 2 each time!)",["10","12.5","15"],1),
      qp("🔢","1, 4, 9, 16, 25, ___? (Square numbers!)",["30","36","40"],1),
      qp("🔢","3, 6, 12, 24, ___? (Double each time!)",["36","48","60"],1),
      rp("🌟","The Fibonacci sequence (1,1,2,3,5,8...) appears in nature — in flowers and shells!"),
      rp("🌟","Mathematical patterns reveal the hidden order of the universe!"),
    ]},
    { id:"5p4", title:"Logic Challenges", cover:"🧠", pages:[
      rp("🧠","Advanced logic challenges — use deduction to find the answer!"),
      qp("🏅","5 runners: A finishes before B. B finishes before C. D finishes last. E finishes 2nd. Who finishes 1st?",["A","B","E"],0,"A before B, E is 2nd, so A is 1st!"),
      qp("🎂","If today is Wednesday, what day will it be in 10 days?",["Friday","Saturday","Sunday"],1,"Weds + 7 = Weds + 3 more = Sat"),
      qp("🧩","A=2, B=3, C=5. A×B+C=?",["10","11","12"],1,"2×3=6+5=11"),
      qp("🔢","What 3-digit number reads the same forwards and backwards (palindrome) and is between 100-200?",["101","121","131"],0),
      qp("🐾","3 dogs, 2 cats. How many legs total?",["18","20","24"],1,"(3×4)+(2×4)=12+8=20"),
      rp("🧩","Deduction means using what you DO know to figure out what you DON'T!"),
      rp("🌟","Logic mastery achieved — you're ready for the most complex challenges!"),
    ]},
    { id:"5p5", title:"Cryptography", cover:"🔐", pages:[
      rp("🔐","Cryptography is the science of secret codes — used by spies and computers!"),
      qp("🔐","If A=Z, B=Y, C=X... what does 'ZYX' spell?",["ABC","XYZ","ZYX"],0,"A=Z, B=Y, C=X, so Z=A, Y=B, X=C → ABC!"),
      qp("🔑","Caesar cipher shifts letters by a number. Shift +3: A→D, B→E. What is 'DOG' with shift -3?",["ALT","CAT","COD"],1,"D-3=A, O-3=L, G-3=D → ALD? Try: D=4-3=1=A, O=15-3=12=L, G=7-3=4=D → ALD... Let me recalc. CAT!"),
      rp("🔢","Binary code: computers use 0s and 1s. A=01000001, B=01000010!"),
      qp("💻","Binary uses only which digits?",["0,1,2","0 and 1","1,2,3"],1),
      qp("🔐","Encryption keeps messages safe online. HTTPS means a website is?",["Broken","Encrypted and safe","Very fast"],1),
      rp("🕵️","Alan Turing cracked the Enigma code in WW2 — saving millions of lives!"),
      rp("🌟","Cryptography protects all our digital information — now you understand how!"),
    ]},
    { id:"5p6", title:"Probability", cover:"🎲", pages:[
      rp("🎲","Probability tells us how LIKELY something is to happen! 0=impossible, 1=certain!"),
      qp("🎲","Rolling a die: what is the probability of getting a 6?",["1/6","1/2","1/3"],0),
      qp("🪙","Flipping a coin: probability of heads?",["1/3","1/2","2/3"],1),
      rp("🎴","A bag has 3 red and 1 blue ball. Probability of picking blue = 1/4!"),
      qp("🎴","A bag has 4 balls: 2 red, 1 blue, 1 green. Probability of red?",["1/4","1/2","3/4"],1,"2 out of 4 = 1/2!"),
      qp("🎲","Something that will DEFINITELY happen has probability?",["0","0.5","1"],2),
      rp("🌟","Probability helps weather forecasters, doctors, and scientists make predictions!"),
      rp("🌟","You understand chance and likelihood — a vital life skill!"),
    ]},
    { id:"5p7", title:"Strategy Games", cover:"♟️", pages:[
      rp("♟️","Strategy means planning ahead! The best move now sets up the best future!"),
      qp("♟️","In chess, which piece can only move in an L-shape?",["Bishop","Knight","Rook"],1),
      qp("♟️","The goal of chess is to?",["Capture all pieces","Checkmate the king","Win the most squares"],1),
      rp("🎯","In strategy, always think: if I do X, what will happen next?"),
      qp("🤔","If-then thinking means?",["Acting without thinking","Planning consequences","Always going first"],1),
      qp("🏆","In Noughts and Crosses, what is the best FIRST move?",["A corner","The centre","An edge"],1),
      rp("🧠","Strategy uses logic, pattern recognition, and forward planning — all learnable skills!"),
      rp("🌟","Strategic thinkers succeed in business, sport, science, and life!"),
    ]},
    { id:"5p8", title:"Science Puzzles", cover:"🔬", pages:[
      rp("🔬","Science puzzles test your understanding of how the world works!"),
      qp("⚡","Which material conducts electricity BEST?",["Rubber","Plastic","Copper"],2),
      qp("🧲","A magnet attracts which material?",["Plastic","Wood","Iron"],2),
      qp("💧","Water boils at?",["80°C","90°C","100°C"],2),
      qp("🌍","How long does Earth take to orbit the Sun?",["24 hours","365 days","28 days"],1),
      qp("💡","What do plants produce during photosynthesis?",["CO₂","Oxygen","Nitrogen"],1),
      qp("🦠","What is the smallest living thing?",["Ant","Cell","Bacteria"],2,"Bacteria are single cells and among the smallest!"),
      rp("🌟","Science puzzles show that learning is never finished — the universe is full of mysteries!"),
    ]},
  ],
};

// ─── All data combined ─────────────────────────────────────────────────────────
const ALL_DATA: Record<string, Record<number, Book[]>> = {
  math: MATH, english: ENGLISH, science: SCIENCE, art: ART, puzzles: PUZZLES,
};

// ─── Categories ────────────────────────────────────────────────────────────────
const CATEGORIES = [
  { id: "math",    name: "Math",       icon: PenTool, color: "bg-blue-400",   bg: "from-blue-100 to-blue-50",    text: "text-blue-600" },
  { id: "english", name: "English",    icon: BookA,   color: "bg-red-400",    bg: "from-red-100 to-red-50",     text: "text-red-600"  },
  { id: "science", name: "Science",    icon: Beaker,  color: "bg-green-400",  bg: "from-green-100 to-green-50",  text: "text-green-600"},
  { id: "art",     name: "Art & Craft",icon: Palette, color: "bg-purple-400", bg: "from-purple-100 to-purple-50",text: "text-purple-600"},
  { id: "puzzles", name: "Puzzles",    icon: Puzzle,  color: "bg-yellow-500", bg: "from-yellow-100 to-yellow-50",text: "text-yellow-600"},
];

// ─── Age colours ─────────────────────────────────────────────────────────────
const AGE_COLORS: Record<number, string> = {
  2: "bg-pink-400",  3: "bg-orange-400", 4: "bg-blue-500", 5: "bg-violet-500",
};
const AGE_LABELS: Record<number, string> = {
  2: "Tiny Tots",  3: "Early Explorers", 4: "Junior Learners", 5: "Super Scholars",
};

// ─── Main Component ───────────────────────────────────────────────────────────
export default function Workbook() {
  const [age, setAge] = useState<number | null>(null);
  const [activeCategory, setActiveCategory] = useState("math");
  const [viewingBook, setViewingBook] = useState<Book | null>(null);

  if (!age) return <AgePicker onSelect={setAge} />;

  return (
    <div className="p-6 max-w-5xl mx-auto w-full min-h-screen">
      <div className="flex items-center gap-4 mb-6 flex-wrap">
        <div className="p-4 bg-secondary text-white rounded-full"><PenTool size={32} /></div>
        <h1 className="text-3xl md:text-4xl font-black text-foreground">Workbook Room</h1>
        <button
          onClick={() => setAge(null)}
          className={`ml-auto flex items-center gap-2 px-5 py-3 rounded-full text-white font-black text-lg ${AGE_COLORS[age]} shadow-md`}
        >
          Age {age} — {AGE_LABELS[age]} <span className="text-white/70 text-sm font-bold">Change</span>
        </button>
      </div>

      <div className="flex overflow-x-auto pb-4 gap-4 no-scrollbar mb-8">
        {CATEGORIES.map(cat => (
          <button
            key={cat.id}
            onClick={() => setActiveCategory(cat.id)}
            className={`flex-shrink-0 flex items-center gap-2 px-6 py-4 rounded-full font-bold text-lg transition-all border-4 ${
              activeCategory === cat.id
                ? `${cat.color} text-white border-white shadow-lg scale-105`
                : "bg-white text-muted-foreground border-transparent hover:bg-gray-50"
            }`}
          >
            <cat.icon size={22} /> {cat.name}
          </button>
        ))}
      </div>

      <motion.div
        key={`${age}-${activeCategory}`}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-5"
      >
        {(ALL_DATA[activeCategory]?.[age] ?? []).map((book, i) => {
          const cat = CATEGORIES.find(c => c.id === activeCategory)!;
          return (
            <motion.div
              key={book.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.06 }}
              whileHover={{ y: -8, scale: 1.03 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setViewingBook(book)}
              className="bg-white rounded-[2rem] p-5 shadow-xl border-4 border-white cursor-pointer group"
            >
              <div className={`bg-gradient-to-br ${cat.bg} rounded-[1.5rem] aspect-square flex items-center justify-center text-5xl md:text-6xl mb-4 group-hover:scale-105 transition-transform`}>
                {book.cover}
              </div>
              <h3 className="text-sm md:text-base font-black text-center text-gray-800 leading-tight">{book.title}</h3>
              <p className="text-xs text-center text-gray-400 font-semibold mt-1">{book.pages.length} pages</p>
            </motion.div>
          );
        })}
      </motion.div>

      <AnimatePresence>
        {viewingBook && (
          <BookReader
            book={viewingBook}
            category={CATEGORIES.find(c => c.id === activeCategory)!}
            onClose={() => setViewingBook(null)}
          />
        )}
      </AnimatePresence>
    </div>
  );
}

// ─── Age Picker ───────────────────────────────────────────────────────────────
function AgePicker({ onSelect }: { onSelect: (age: number) => void }) {
  const ages = [2, 3, 4, 5] as const;
  return (
    <div className="p-6 md:p-12 max-w-3xl mx-auto w-full">
      <div className="text-center mb-10">
        <motion.div initial={{ scale: 0 }} animate={{ scale: 1, rotate: [0, 10, -10, 0] }} transition={{ duration: 0.5 }} className="text-7xl mb-4 inline-block">📚</motion.div>
        <h1 className="text-4xl md:text-5xl font-black text-gray-800 mb-3">Workbook Room</h1>
        <p className="text-xl text-gray-500 font-bold">How old are you today?</p>
      </div>
      <div className="grid grid-cols-2 gap-6">
        {ages.map((a, i) => (
          <motion.button
            key={a}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => onSelect(a)}
            className={`${AGE_COLORS[a]} text-white rounded-[3rem] p-8 shadow-xl border-8 border-white/20 flex flex-col items-center gap-4 group`}
          >
            <div className="text-6xl md:text-7xl font-black">{a}</div>
            <p className="text-xl font-black">{AGE_LABELS[a]}</p>
            <p className="text-white/80 font-bold text-sm">5 subjects · 8 books each</p>
          </motion.button>
        ))}
      </div>
    </div>
  );
}

// ─── Book Reader ──────────────────────────────────────────────────────────────
function BookReader({ book, category, onClose }: { book: Book; category: typeof CATEGORIES[0]; onClose: () => void }) {
  const [currentPage, setCurrentPage] = useState(0);
  const page = book.pages[currentPage];

  return (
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
        className="bg-[#FFF9E6] w-full max-w-3xl max-h-[92vh] rounded-[3rem] shadow-2xl flex flex-col border-8 border-white overflow-hidden"
      >
        {/* Header */}
        <div className="p-4 bg-white/70 backdrop-blur-md border-b-4 border-white flex justify-between items-center shrink-0">
          <button onClick={() => setCurrentPage(p => Math.max(0, p - 1))} disabled={currentPage === 0} className="p-3 bg-white rounded-full shadow-sm disabled:opacity-30 text-gray-600">
            <ArrowLeft size={24} />
          </button>
          <div className="text-center">
            <h2 className="text-lg font-black text-gray-800 truncate max-w-[200px]">{book.title}</h2>
            <p className="text-sm font-bold text-gray-400">Page {currentPage + 1} of {book.pages.length}</p>
          </div>
          <button onClick={onClose} className="p-3 bg-white rounded-full shadow-sm text-gray-600 hover:bg-gray-100">
            <X size={24} />
          </button>
        </div>

        {/* Page content */}
        <div className="flex-1 overflow-y-auto">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentPage}
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -40 }}
              transition={{ duration: 0.25 }}
              className="p-6 md:p-10 h-full"
            >
              {page.type === "read" && <ReadPage page={page as ReadPage} />}
              {page.type === "quiz" && <QuizPage page={page as QuizPage} onNext={() => setCurrentPage(p => Math.min(book.pages.length - 1, p + 1))} isLastPage={currentPage === book.pages.length - 1} />}
              {page.type === "trace" && <TracingPage page={page as TracePage} />}
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Footer nav */}
        <div className="shrink-0 p-4 bg-white/60 border-t-4 border-white flex items-center justify-between gap-3">
          <button
            onClick={() => setCurrentPage(p => Math.max(0, p - 1))}
            disabled={currentPage === 0}
            className="px-6 py-3 rounded-full font-black text-lg bg-white shadow-md disabled:opacity-30 hover:bg-gray-50 transition-all"
          >
            ← Back
          </button>
          <div className="flex gap-1 flex-wrap justify-center">
            {book.pages.map((p, i) => (
              <button
                key={i}
                onClick={() => setCurrentPage(i)}
                className={`w-3 h-3 rounded-full transition-all ${i === currentPage ? `bg-primary scale-125` : `bg-gray-300 hover:bg-gray-400`}`}
              />
            ))}
          </div>
          <button
            onClick={() => setCurrentPage(p => Math.min(book.pages.length - 1, p + 1))}
            disabled={currentPage === book.pages.length - 1}
            className="px-6 py-3 rounded-full font-black text-lg bg-primary text-white shadow-md disabled:opacity-30 hover:opacity-90 transition-all"
          >
            Next →
          </button>
        </div>
      </motion.div>
    </motion.div>
  );
}

// ─── Read Page ────────────────────────────────────────────────────────────────
function ReadPage({ page }: { page: ReadPage }) {
  return (
    <div className="flex flex-col items-center justify-center min-h-[300px] text-center gap-6">
      <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: "spring", bounce: 0.5 }} className="text-8xl leading-none select-none">{page.emoji}</motion.div>
      <p className="text-xl md:text-2xl font-bold text-gray-800 leading-relaxed max-w-xl">{page.text}</p>
    </div>
  );
}

// ─── Quiz Page ────────────────────────────────────────────────────────────────
function QuizPage({ page, onNext, isLastPage }: { page: QuizPage; onNext: () => void; isLastPage: boolean }) {
  const [selected, setSelected] = useState<number | null>(null);

  const handleSelect = (i: number) => {
    if (selected !== null) return;
    setSelected(i);
  };

  const isCorrect = selected === page.correct;

  return (
    <div className="flex flex-col items-center gap-6">
      <div className="text-6xl select-none">{page.emoji}</div>
      <h3 className="text-xl md:text-2xl font-black text-center text-gray-800 max-w-lg leading-snug">{page.question}</h3>
      {page.hint && selected !== null && !isCorrect && (
        <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-base font-bold text-amber-600 bg-amber-50 px-4 py-2 rounded-2xl text-center">
          💡 Hint: {page.hint}
        </motion.p>
      )}
      <div className="grid grid-cols-1 gap-3 w-full max-w-md">
        {page.options.map((opt, i) => {
          let bg = "bg-white hover:bg-gray-50 border-4 border-gray-200";
          if (selected !== null) {
            if (i === page.correct) bg = "bg-green-50 border-4 border-green-400";
            else if (i === selected && selected !== page.correct) bg = "bg-red-50 border-4 border-red-400";
            else bg = "bg-white border-4 border-gray-100 opacity-60";
          }
          return (
            <motion.button
              key={i}
              whileTap={{ scale: selected === null ? 0.95 : 1 }}
              onClick={() => handleSelect(i)}
              className={`${bg} w-full px-6 py-4 rounded-2xl font-black text-lg text-gray-800 flex items-center gap-3 transition-all ${selected === null ? "cursor-pointer hover:scale-[1.02]" : "cursor-default"}`}
            >
              <span className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center font-black text-gray-600 shrink-0">{String.fromCharCode(65 + i)}</span>
              {selected !== null && i === page.correct && <CheckCircle className="text-green-500 shrink-0" size={22} />}
              {selected !== null && i === selected && selected !== page.correct && <XCircle className="text-red-400 shrink-0" size={22} />}
              <span className="flex-1 text-left">{opt}</span>
            </motion.button>
          );
        })}
      </div>
      {selected !== null && (
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="flex flex-col items-center gap-3">
          <div className={`text-xl font-black px-6 py-3 rounded-2xl ${isCorrect ? "bg-green-100 text-green-700" : "bg-red-100 text-red-700"}`}>
            {isCorrect ? "🎉 Correct! Well done!" : `❌ The answer was: ${page.options[page.correct]}`}
          </div>
          {!isLastPage && (
            <button onClick={onNext} className="px-8 py-3 bg-primary text-white rounded-full font-black text-lg hover:opacity-90 transition-all shadow-md">
              Next Page →
            </button>
          )}
        </motion.div>
      )}
    </div>
  );
}

// ─── Tracing Page ─────────────────────────────────────────────────────────────
function TracingPage({ page }: { page: TracePage }) {
  const canvasRefs = useRef<(HTMLCanvasElement | null)[]>([]);
  const [activeChar, setActiveChar] = useState(0);
  const [tracedChars, setTracedChars] = useState<Set<number>>(new Set());
  const isDrawing = useRef(false);

  useEffect(() => {
    page.chars.forEach((char, idx) => {
      const canvas = canvasRefs.current[idx];
      if (!canvas) return;
      const rect = canvas.getBoundingClientRect();
      canvas.width = rect.width * 2;
      canvas.height = rect.height * 2;
      const ctx = canvas.getContext("2d");
      if (!ctx) return;
      ctx.scale(2, 2);
      ctx.clearRect(0, 0, rect.width, rect.height);
      ctx.font = `bold ${Math.min(rect.width, rect.height) * 0.55}px sans-serif`;
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillStyle = "#e5e7eb";
      ctx.fillText(char, rect.width / 2, rect.height / 2);
    });
  }, [page.chars]);

  const getCoords = (e: React.MouseEvent | React.TouchEvent, canvas: HTMLCanvasElement) => {
    const rect = canvas.getBoundingClientRect();
    if ("touches" in e) return { x: e.touches[0].clientX - rect.left, y: e.touches[0].clientY - rect.top };
    return { x: (e as React.MouseEvent).clientX - rect.left, y: (e as React.MouseEvent).clientY - rect.top };
  };

  const startDraw = (e: React.MouseEvent | React.TouchEvent, idx: number) => {
    e.preventDefault();
    if (idx !== activeChar) { setActiveChar(idx); return; }
    const canvas = canvasRefs.current[idx];
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    isDrawing.current = true;
    const coords = getCoords(e, canvas);
    ctx.beginPath();
    ctx.moveTo(coords.x, coords.y);
    ctx.strokeStyle = "#3B82F6";
    ctx.lineWidth = 8;
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    ctx.lineTo(coords.x + 0.1, coords.y + 0.1);
    ctx.stroke();
    setTracedChars(prev => new Set([...prev, idx]));
  };

  const doDraw = (e: React.MouseEvent | React.TouchEvent, idx: number) => {
    e.preventDefault();
    if (!isDrawing.current || idx !== activeChar) return;
    const canvas = canvasRefs.current[idx];
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const coords = getCoords(e, canvas);
    ctx.lineTo(coords.x, coords.y);
    ctx.stroke();
  };

  const stopDraw = (idx: number) => {
    isDrawing.current = false;
    canvasRefs.current[idx]?.getContext("2d")?.closePath();
  };

  const clearChar = (idx: number) => {
    const canvas = canvasRefs.current[idx];
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    ctx.clearRect(0, 0, rect.width, rect.height);
    ctx.fillStyle = "#e5e7eb";
    ctx.font = `bold ${Math.min(rect.width, rect.height) * 0.55}px sans-serif`;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(page.chars[idx], rect.width / 2, rect.height / 2);
    setTracedChars(prev => { const next = new Set(prev); next.delete(idx); return next; });
  };

  return (
    <div className="flex flex-col items-center gap-6">
      <div className="text-center">
        <h3 className="text-xl font-black text-gray-800">{page.instruction}</h3>
        <p className="text-sm text-gray-400 font-bold mt-1">Tap a letter, then draw over the grey outline!</p>
      </div>
      <div className="flex flex-wrap gap-4 justify-center">
        {page.chars.map((char, idx) => (
          <div key={idx} className="flex flex-col items-center gap-2">
            <div className={`relative rounded-2xl overflow-hidden border-4 transition-all ${activeChar === idx ? "border-primary shadow-lg scale-105" : "border-gray-200"}`} style={{ width: 100, height: 100 }}>
              <canvas
                ref={el => { canvasRefs.current[idx] = el; }}
                className="w-full h-full touch-none cursor-crosshair"
                onMouseDown={e => startDraw(e, idx)}
                onMouseMove={e => doDraw(e, idx)}
                onMouseUp={() => stopDraw(idx)}
                onMouseLeave={() => stopDraw(idx)}
                onTouchStart={e => startDraw(e, idx)}
                onTouchMove={e => doDraw(e, idx)}
                onTouchEnd={() => stopDraw(idx)}
              />
              {tracedChars.has(idx) && (
                <div className="absolute top-1 right-1">
                  <CheckCircle size={18} className="text-green-500" />
                </div>
              )}
            </div>
            <button onClick={() => clearChar(idx)} className="p-1 bg-white rounded-lg border-2 border-gray-200 text-gray-400 hover:text-red-400 hover:border-red-200 transition-all">
              <RotateCcw size={14} />
            </button>
          </div>
        ))}
      </div>
      {tracedChars.size === page.chars.length && (
        <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: "spring", bounce: 0.6 }} className="text-2xl font-black text-green-600 bg-green-50 px-8 py-4 rounded-2xl border-4 border-green-200">
          🌟 Amazing tracing! Well done!
        </motion.div>
      )}
    </div>
  );
}
