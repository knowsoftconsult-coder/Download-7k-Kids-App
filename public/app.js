/* =====================================================
   7k Kid – Reward System App
   ===================================================== */

const STORAGE_KEY = 'sevenk_kid_data_v1';

// ---------- Default Activities (from your list) ----------
const DEFAULT_ACTIVITIES = [
  { id: 'a1', category: 'Academic Performance', title: 'Strong school day', desc: 'Solid effort in class and homework today', reward: 150, active: true },
  { id: 'a2', category: 'Academic Performance', title: 'Read 20 minutes', desc: 'Read a book or school text for 20+ minutes', reward: 80, active: true },
  { id: 'h1', category: 'House Duties', title: 'Make bed & tidy', desc: 'Bed made and room tidy', reward: 40, active: true },
  { id: 'h2', category: 'House Duties', title: 'Help with a chore', desc: 'One helpful home chore completed', reward: 50, active: true },
  { id: 'c1', category: 'Character', title: 'Kind words', desc: 'Spoke kindly and showed respect', reward: 60, active: true },
  { id: 'c2', category: 'Character', title: 'Morning quiet time', desc: 'Prayer or quiet reflection this morning', reward: 30, active: true },
  { id: 's1', category: 'Learn a New Skill', title: 'Practice a skill', desc: '15+ minutes of skill practice', reward: 100, active: true },
  { id: 'w1', category: 'Achievements', title: 'Finish a goal', desc: 'Completed a goal agreed with parent', reward: 120, active: true },
  { id: 'h3', category: 'House Duties', title: 'Wash plates', desc: 'Washed plates after a meal', reward: 35, active: true },
  { id: 'a3', category: 'Academic Performance', title: 'Complete homework', desc: 'Finished all homework for today', reward: 90, active: true }
];


const DEFAULT_BOOKS = [
  {
    id: 'b1',
    subject: 'Story',
    title: 'The Kind Little Star',
    author: '7k Kid Stories',
    content: `Once upon a time, high up in the night sky, there lived a little star named Lumi.\n\nLumi was smaller than the other stars, but she had a big, kind heart.\n\nEvery night she shone as brightly as she could to help travellers find their way home.\n\nOne dark night a lost bird called for help. Lumi glowed extra bright and guided the bird safely back to its nest.\n\nFrom that day on, all the stars learned that even the smallest light can make a big difference when it is shared with kindness.`
  },
  {
    id: 'b2',
    subject: 'Character',
    title: 'Why We Say Thank You',
    author: '7k Kid Stories',
    content: `Saying "thank you" is a small gift we give to others.\n\nWhen someone helps you, shares with you, or is kind to you, those two words show that you noticed and that you care.\n\nThank you makes people feel happy and respected.\n\nTry to say thank you to your parents, teachers, friends, and even to God in your prayers.\n\nA thankful heart is a joyful heart.`
  },
  {
    id: 'b3',
    subject: 'Story',
    title: 'The Busy Ant',
    author: '7k Kid Stories',
    content: `In a tiny garden lived a hardworking ant named Ada.\n\nWhile other insects played all day, Ada collected food and kept her home clean.\n\nWhen the rainy season came, the playful insects had nothing to eat. Ada shared what she had saved.\n\nThey all learned that hard work today brings safety and kindness tomorrow.`
  }
];

const DEFAULT_QUESTIONS = [
  // ===== Maths – KS1 (10+) =====
  { id:'m-ks1-1', subject:'Maths', keyStage:'KS1', grade:'Foundation', question:'What is 3 + 2?', answer:'5', hasDrawing:true },
  { id:'m-ks1-2', subject:'Maths', keyStage:'KS1', grade:'Foundation', question:'What is 10 − 4?', answer:'6', hasDrawing:true },
  { id:'m-ks1-3', subject:'Maths', keyStage:'KS1', grade:'Core', question:'What is 6 + 7?', answer:'13', hasDrawing:true },
  { id:'m-ks1-4', subject:'Maths', keyStage:'KS1', grade:'Core', question:'How many sides does a triangle have?', answer:'3', hasDrawing:true },
  { id:'m-ks1-5', subject:'Maths', keyStage:'KS1', grade:'Core', question:'What is 5 × 2?', answer:'10', hasDrawing:true },
  { id:'m-ks1-6', subject:'Maths', keyStage:'KS1', grade:'Higher', question:'What is half of 12?', answer:'6', hasDrawing:true },
  { id:'m-ks1-7', subject:'Maths', keyStage:'KS1', grade:'Higher', question:'What is 20 − 9?', answer:'11', hasDrawing:true },
  { id:'m-ks1-8', subject:'Maths', keyStage:'KS1', grade:'Core', question:'Count the corners on a square.', answer:'4', hasDrawing:true },
  { id:'m-ks1-9', subject:'Maths', keyStage:'KS1', grade:'Foundation', question:'What is 1 + 8?', answer:'9', hasDrawing:true },
  { id:'m-ks1-10', subject:'Maths', keyStage:'KS1', grade:'Core', question:'What is 4 × 3?', answer:'12', hasDrawing:true },
  // Maths KS2
  { id:'m-ks2-1', subject:'Maths', keyStage:'KS2', grade:'Core', question:'What is 48 ÷ 6?', answer:'8', hasDrawing:true },
  { id:'m-ks2-2', subject:'Maths', keyStage:'KS2', grade:'Core', question:'What is 15 × 4?', answer:'60', hasDrawing:true },
  { id:'m-ks2-3', subject:'Maths', keyStage:'KS2', grade:'Higher', question:'A rectangle is 8 cm by 5 cm. What is its perimeter?', answer:'26', hasDrawing:true },
  { id:'m-ks2-4', subject:'Maths', keyStage:'KS2', grade:'Core', question:'What is 3/4 of 20?', answer:'15', hasDrawing:true },
  { id:'m-ks2-5', subject:'Maths', keyStage:'KS2', grade:'Foundation', question:'Round 47 to the nearest ten.', answer:'50', hasDrawing:true },
  { id:'m-ks2-6', subject:'Maths', keyStage:'KS2', grade:'Higher', question:'What is 12²?', answer:'144', hasDrawing:true },
  { id:'m-ks2-7', subject:'Maths', keyStage:'KS2', grade:'Core', question:'How many degrees in a right angle?', answer:'90', hasDrawing:true },
  { id:'m-ks2-8', subject:'Maths', keyStage:'KS2', grade:'Higher', question:'What is the mean of 4, 6 and 8?', answer:'6', hasDrawing:true },
  { id:'m-ks2-9', subject:'Maths', keyStage:'KS2', grade:'Core', question:'Convert 2.5 m to centimetres.', answer:'250', hasDrawing:true },
  { id:'m-ks2-10', subject:'Maths', keyStage:'KS2', grade:'Foundation', question:'What is 100 − 37?', answer:'63', hasDrawing:true },
  // Maths KS3
  { id:'m-ks3-1', subject:'Maths', keyStage:'KS3', grade:'Core', question:'Solve: 3x + 5 = 20. What is x?', answer:'5', hasDrawing:true },
  { id:'m-ks3-2', subject:'Maths', keyStage:'KS3', grade:'Higher', question:'What is the area of a circle with radius 7? (use π≈22/7)', answer:'154', hasDrawing:true },
  { id:'m-ks3-3', subject:'Maths', keyStage:'KS3', grade:'Core', question:'Simplify the ratio 12:18.', answer:'2:3', hasDrawing:true },
  { id:'m-ks3-4', subject:'Maths', keyStage:'KS3', grade:'Higher', question:'What is 15% of 80?', answer:'12', hasDrawing:true },
  { id:'m-ks3-5', subject:'Maths', keyStage:'KS3', grade:'Core', question:'Expand: 2(x + 4)', answer:'2x+8', hasDrawing:true },
  { id:'m-ks3-6', subject:'Maths', keyStage:'KS3', grade:'Foundation', question:'What is the next prime after 11?', answer:'13', hasDrawing:true },
  { id:'m-ks3-7', subject:'Maths', keyStage:'KS3', grade:'Higher', question:'Find the gradient of the line through (0,2) and (4,10).', answer:'2', hasDrawing:true },
  { id:'m-ks3-8', subject:'Maths', keyStage:'KS3', grade:'Core', question:'Convert 0.75 to a fraction in lowest terms.', answer:'3/4', hasDrawing:true },
  { id:'m-ks3-9', subject:'Maths', keyStage:'KS3', grade:'Core', question:'What is the square root of 81?', answer:'9', hasDrawing:true },
  { id:'m-ks3-10', subject:'Maths', keyStage:'KS3', grade:'Higher', question:'Solve: 2x − 7 = 9', answer:'8', hasDrawing:true },
  // Maths KS4
  { id:'m-ks4-1', subject:'Maths', keyStage:'KS4', grade:'Core', question:'Factorise: x² − 9', answer:'(x-3)(x+3)', hasDrawing:true },
  { id:'m-ks4-2', subject:'Maths', keyStage:'KS4', grade:'Higher', question:'Solve quadratic: x² − 5x + 6 = 0 (smaller root)', answer:'2', hasDrawing:true },
  { id:'m-ks4-3', subject:'Maths', keyStage:'KS4', grade:'Core', question:'What is sin 30°?', answer:'0.5', hasDrawing:true },
  { id:'m-ks4-4', subject:'Maths', keyStage:'KS4', grade:'Higher', question:'In standard form, write 450000.', answer:'4.5×10^5', hasDrawing:true },
  { id:'m-ks4-5', subject:'Maths', keyStage:'KS4', grade:'Core', question:'Probability of rolling a 6 on a fair die?', answer:'1/6', hasDrawing:true },
  { id:'m-ks4-6', subject:'Maths', keyStage:'KS4', grade:'Higher', question:'Differentiate: y = 3x² (dy/dx)', answer:'6x', hasDrawing:true },
  { id:'m-ks4-7', subject:'Maths', keyStage:'KS4', grade:'Core', question:'Pythagoras: legs 3 and 4. Hypotenuse?', answer:'5', hasDrawing:true },
  { id:'m-ks4-8', subject:'Maths', keyStage:'KS4', grade:'Foundation', question:'Calculate 2³ × 5.', answer:'40', hasDrawing:true },
  { id:'m-ks4-9', subject:'Maths', keyStage:'KS4', grade:'Higher', question:'Solve: 5x + 2 = 3x + 10', answer:'4', hasDrawing:true },
  { id:'m-ks4-10', subject:'Maths', keyStage:'KS4', grade:'Core', question:'Mean of 2, 4, 6, 8, 10?', answer:'6', hasDrawing:true },
  // ===== Science (all stages sample) =====
  { id:'s-ks1-1', subject:'Science', keyStage:'KS1', grade:'Foundation', question:'Do plants need sunlight to grow?', answer:'yes' },
  { id:'s-ks1-2', subject:'Science', keyStage:'KS1', grade:'Core', question:'What do we call water turning into steam?', answer:'evaporation' },
  { id:'s-ks1-3', subject:'Science', keyStage:'KS1', grade:'Core', question:'Name a material that is magnetic.', answer:'iron' },
  { id:'s-ks1-4', subject:'Science', keyStage:'KS1', grade:'Higher', question:'Which sense organ do we use to hear?', answer:'ears' },
  { id:'s-ks1-5', subject:'Science', keyStage:'KS1', grade:'Foundation', question:'Is ice a solid, liquid or gas?', answer:'solid' },
  { id:'s-ks1-6', subject:'Science', keyStage:'KS1', grade:'Core', question:'What do bees collect from flowers?', answer:'nectar' },
  { id:'s-ks1-7', subject:'Science', keyStage:'KS1', grade:'Core', question:'Does light travel in straight lines?', answer:'yes' },
  { id:'s-ks1-8', subject:'Science', keyStage:'KS1', grade:'Higher', question:'Name the season after winter.', answer:'spring' },
  { id:'s-ks1-9', subject:'Science', keyStage:'KS1', grade:'Foundation', question:'Can humans breathe underwater without help?', answer:'no' },
  { id:'s-ks1-10', subject:'Science', keyStage:'KS1', grade:'Core', question:'What force stops a ball rolling on grass?', answer:'friction' },
  { id:'s-ks2-1', subject:'Science', keyStage:'KS2', grade:'Core', question:'What is H2O commonly known as?', answer:'water' },
  { id:'s-ks2-2', subject:'Science', keyStage:'KS2', grade:'Core', question:'What force pulls objects toward Earth?', answer:'gravity' },
  { id:'s-ks2-3', subject:'Science', keyStage:'KS2', grade:'Higher', question:'Does sound travel faster in air or water?', answer:'water' },
  { id:'s-ks2-4', subject:'Science', keyStage:'KS2', grade:'Core', question:'Name the three states of matter.', answer:'solid liquid gas' },
  { id:'s-ks2-5', subject:'Science', keyStage:'KS2', grade:'Foundation', question:'What gas do humans need to breathe?', answer:'oxygen' },
  { id:'s-ks2-6', subject:'Science', keyStage:'KS2', grade:'Higher', question:'Which planet is known as the Red Planet?', answer:'mars' },
  { id:'s-ks2-7', subject:'Science', keyStage:'KS2', grade:'Core', question:'What is the boiling point of water in °C?', answer:'100' },
  { id:'s-ks2-8', subject:'Science', keyStage:'KS2', grade:'Core', question:'Food chain: what eats a plant?', answer:'herbivore' },
  { id:'s-ks2-9', subject:'Science', keyStage:'KS2', grade:'Higher', question:'What is the centre of an atom called?', answer:'nucleus' },
  { id:'s-ks2-10', subject:'Science', keyStage:'KS2', grade:'Foundation', question:'Does a magnet attract plastic?', answer:'no' },
  { id:'s-ks3-1', subject:'Science', keyStage:'KS3', grade:'Core', question:'What is the chemical symbol for sodium?', answer:'na' },
  { id:'s-ks3-2', subject:'Science', keyStage:'KS3', grade:'Higher', question:'Speed = distance ÷ ?', answer:'time' },
  { id:'s-ks3-3', subject:'Science', keyStage:'KS3', grade:'Core', question:'Photosynthesis mainly occurs in which plant organ?', answer:'leaf' },
  { id:'s-ks3-4', subject:'Science', keyStage:'KS3', grade:'Higher', question:'What particle has a negative charge?', answer:'electron' },
  { id:'s-ks3-5', subject:'Science', keyStage:'KS3', grade:'Core', question:'Name the process plants use to make food.', answer:'photosynthesis' },
  { id:'s-ks3-6', subject:'Science', keyStage:'KS3', grade:'Foundation', question:'Is respiration the same as breathing?', answer:'no' },
  { id:'s-ks3-7', subject:'Science', keyStage:'KS3', grade:'Core', question:'Unit of force?', answer:'newton' },
  { id:'s-ks3-8', subject:'Science', keyStage:'KS3', grade:'Higher', question:'pH of pure water?', answer:'7' },
  { id:'s-ks3-9', subject:'Science', keyStage:'KS3', grade:'Core', question:'Which blood cells fight infection?', answer:'white blood cells' },
  { id:'s-ks3-10', subject:'Science', keyStage:'KS3', grade:'Higher', question:'Energy cannot be created or…?', answer:'destroyed' },
  { id:'s-ks4-1', subject:'Science', keyStage:'KS4', grade:'Core', question:'Ohm’s law: V = I × ?', answer:'r' },
  { id:'s-ks4-2', subject:'Science', keyStage:'KS4', grade:'Higher', question:'Atomic number of carbon?', answer:'6' },
  { id:'s-ks4-3', subject:'Science', keyStage:'KS4', grade:'Core', question:'Name the powerhouse of the cell.', answer:'mitochondria' },
  { id:'s-ks4-4', subject:'Science', keyStage:'KS4', grade:'Higher', question:'Half-life relates to which type of decay?', answer:'radioactive' },
  { id:'s-ks4-5', subject:'Science', keyStage:'KS4', grade:'Core', question:'What is the independent variable in an experiment?', answer:'the one you change' },
  { id:'s-ks4-6', subject:'Science', keyStage:'KS4', grade:'Foundation', question:'Is rusting a chemical change?', answer:'yes' },
  { id:'s-ks4-7', subject:'Science', keyStage:'KS4', grade:'Core', question:'Wavelength unit?', answer:'metre' },
  { id:'s-ks4-8', subject:'Science', keyStage:'KS4', grade:'Higher', question:'Enzyme that digests starch?', answer:'amylase' },
  { id:'s-ks4-9', subject:'Science', keyStage:'KS4', grade:'Core', question:'Renewable energy from the sun?', answer:'solar' },
  { id:'s-ks4-10', subject:'Science', keyStage:'KS4', grade:'Higher', question:'Newton’s third law is about…?', answer:'action and reaction' },
  // ===== English =====
  { id:'e-ks1-1', subject:'English', keyStage:'KS1', grade:'Foundation', question:'How many letters in the English alphabet?', answer:'26' },
  { id:'e-ks1-2', subject:'English', keyStage:'KS1', grade:'Core', question:'What is the opposite of hot?', answer:'cold' },
  { id:'e-ks1-3', subject:'English', keyStage:'KS1', grade:'Core', question:'A word that names a person, place or thing is a…?', answer:'noun' },
  { id:'e-ks1-4', subject:'English', keyStage:'KS1', grade:'Higher', question:'Plural of child?', answer:'children' },
  { id:'e-ks1-5', subject:'English', keyStage:'KS1', grade:'Foundation', question:'Does a sentence start with a capital letter?', answer:'yes' },
  { id:'e-ks1-6', subject:'English', keyStage:'KS1', grade:'Core', question:'What sound does “ch” make in chair?', answer:'ch' },
  { id:'e-ks1-7', subject:'English', keyStage:'KS1', grade:'Core', question:'Rhymes with cat: hat or hop?', answer:'hat' },
  { id:'e-ks1-8', subject:'English', keyStage:'KS1', grade:'Higher', question:'Past tense of run?', answer:'ran' },
  { id:'e-ks1-9', subject:'English', keyStage:'KS1', grade:'Foundation', question:'How many vowels are there?', answer:'5' },
  { id:'e-ks1-10', subject:'English', keyStage:'KS1', grade:'Core', question:'Is “happy” an adjective?', answer:'yes' },
  { id:'e-ks2-1', subject:'English', keyStage:'KS2', grade:'Core', question:'What is a synonym for big?', answer:'large' },
  { id:'e-ks2-2', subject:'English', keyStage:'KS2', grade:'Higher', question:'Identify the adverb: She ran quickly.', answer:'quickly' },
  { id:'e-ks2-3', subject:'English', keyStage:'KS2', grade:'Core', question:'What punctuation ends a question?', answer:'question mark' },
  { id:'e-ks2-4', subject:'English', keyStage:'KS2', grade:'Foundation', question:'Homophone of sea?', answer:'see' },
  { id:'e-ks2-5', subject:'English', keyStage:'KS2', grade:'Core', question:'Main idea of a text is the…?', answer:'theme' },
  { id:'e-ks2-6', subject:'English', keyStage:'KS2', grade:'Higher', question:'Fronted adverbial example starts with…?', answer:'suddenly' },
  { id:'e-ks2-7', subject:'English', keyStage:'KS2', grade:'Core', question:'Plural of sheep?', answer:'sheep' },
  { id:'e-ks2-8', subject:'English', keyStage:'KS2', grade:'Higher', question:'What is alliteration?', answer:'same starting sounds' },
  { id:'e-ks2-9', subject:'English', keyStage:'KS2', grade:'Core', question:'A story with a beginning, middle and end has…?', answer:'structure' },
  { id:'e-ks2-10', subject:'English', keyStage:'KS2', grade:'Foundation', question:'Is “and” a conjunction?', answer:'yes' },
  { id:'e-ks3-1', subject:'English', keyStage:'KS3', grade:'Core', question:'What is a metaphor?', answer:'direct comparison' },
  { id:'e-ks3-2', subject:'English', keyStage:'KS3', grade:'Higher', question:'Personification gives human traits to…?', answer:'non-human things' },
  { id:'e-ks3-3', subject:'English', keyStage:'KS3', grade:'Core', question:'Who wrote Romeo and Juliet?', answer:'shakespeare' },
  { id:'e-ks3-4', subject:'English', keyStage:'KS3', grade:'Higher', question:'What is the protagonist?', answer:'main character' },
  { id:'e-ks3-5', subject:'English', keyStage:'KS3', grade:'Core', question:'Semantic field means…?', answer:'related words' },
  { id:'e-ks3-6', subject:'English', keyStage:'KS3', grade:'Foundation', question:'Is dialogue speech between characters?', answer:'yes' },
  { id:'e-ks3-7', subject:'English', keyStage:'KS3', grade:'Core', question:'A haiku is a form of…?', answer:'poetry' },
  { id:'e-ks3-8', subject:'English', keyStage:'KS3', grade:'Higher', question:'Dramatic irony is when the audience knows more than…?', answer:'characters' },
  { id:'e-ks3-9', subject:'English', keyStage:'KS3', grade:'Core', question:'What is a stanza?', answer:'group of lines in a poem' },
  { id:'e-ks3-10', subject:'English', keyStage:'KS3', grade:'Higher', question:'Pathetic fallacy links weather to…?', answer:'mood' },
  { id:'e-ks4-1', subject:'English', keyStage:'KS4', grade:'Core', question:'GCSE English Literature often studies…?', answer:'shakespeare' },
  { id:'e-ks4-2', subject:'English', keyStage:'KS4', grade:'Higher', question:'What is structural analysis?', answer:'how a text is organised' },
  { id:'e-ks4-3', subject:'English', keyStage:'KS4', grade:'Core', question:'AO2 focuses on…?', answer:'language and structure' },
  { id:'e-ks4-4', subject:'English', keyStage:'KS4', grade:'Higher', question:'A thesis statement appears in an…?', answer:'essay' },
  { id:'e-ks4-5', subject:'English', keyStage:'KS4', grade:'Core', question:'What is context in literature?', answer:'background of the text' },
  { id:'e-ks4-6', subject:'English', keyStage:'KS4', grade:'Foundation', question:'Is a simile a comparison using like or as?', answer:'yes' },
  { id:'e-ks4-7', subject:'English', keyStage:'KS4', grade:'Core', question:'Evaluate means to…?', answer:'judge with reasons' },
  { id:'e-ks4-8', subject:'English', keyStage:'KS4', grade:'Higher', question:'Unreliable narrator means…?', answer:'not fully trustworthy' },
  { id:'e-ks4-9', subject:'English', keyStage:'KS4', grade:'Core', question:'Form of a text can be novel, play or…?', answer:'poem' },
  { id:'e-ks4-10', subject:'English', keyStage:'KS4', grade:'Higher', question:'What is juxtaposition?', answer:'placing contrasting ideas together' },
  // Biology, Geography, History, Astronomy, CS – compact 10 each across stages (tagged)
  { id:'b1', subject:'Biology', keyStage:'KS1', grade:'Core', question:'What part of the plant makes food using sunlight?', answer:'leaf' },
  { id:'b2', subject:'Biology', keyStage:'KS1', grade:'Core', question:'How many legs does an insect usually have?', answer:'6' },
  { id:'b3', subject:'Biology', keyStage:'KS2', grade:'Core', question:'What do we call animals that eat only plants?', answer:'herbivores' },
  { id:'b4', subject:'Biology', keyStage:'KS2', grade:'Higher', question:'Where does digestion mainly start?', answer:'mouth' },
  { id:'b5', subject:'Biology', keyStage:'KS3', grade:'Core', question:'Basic unit of life?', answer:'cell' },
  { id:'b6', subject:'Biology', keyStage:'KS3', grade:'Higher', question:'DNA stands for…?', answer:'deoxyribonucleic acid' },
  { id:'b7', subject:'Biology', keyStage:'KS4', grade:'Core', question:'What carries oxygen in blood?', answer:'red blood cells' },
  { id:'b8', subject:'Biology', keyStage:'KS4', grade:'Higher', question:'Mitosis produces how many daughter cells?', answer:'2' },
  { id:'b9', subject:'Biology', keyStage:'KS2', grade:'Foundation', question:'Do fish have gills?', answer:'yes' },
  { id:'b10', subject:'Biology', keyStage:'KS1', grade:'Foundation', question:'Do birds have feathers?', answer:'yes' },
  { id:'g1', subject:'Geography', keyStage:'KS1', grade:'Core', question:'What is the largest ocean on Earth?', answer:'pacific' },
  { id:'g2', subject:'Geography', keyStage:'KS1', grade:'Core', question:'Which continent is Nigeria in?', answer:'africa' },
  { id:'g3', subject:'Geography', keyStage:'KS2', grade:'Core', question:'What is the hottest continent?', answer:'africa' },
  { id:'g4', subject:'Geography', keyStage:'KS2', grade:'Higher', question:'Capital of the United Kingdom?', answer:'london' },
  { id:'g5', subject:'Geography', keyStage:'KS3', grade:'Core', question:'What is latitude?', answer:'distance from equator' },
  { id:'g6', subject:'Geography', keyStage:'KS3', grade:'Higher', question:'Name a renewable energy source.', answer:'wind' },
  { id:'g7', subject:'Geography', keyStage:'KS4', grade:'Core', question:'Urbanisation means growth of…?', answer:'cities' },
  { id:'g8', subject:'Geography', keyStage:'KS4', grade:'Higher', question:'Plate tectonics explain…?', answer:'earthquakes and volcanoes' },
  { id:'g9', subject:'Geography', keyStage:'KS2', grade:'Foundation', question:'Is the equator a line of latitude?', answer:'yes' },
  { id:'g10', subject:'Geography', keyStage:'KS1', grade:'Foundation', question:'Is the Earth flat?', answer:'no' },
  { id:'h1', subject:'History', keyStage:'KS1', grade:'Core', question:'Who was the first President of Nigeria?', answer:'nnamdi azikiwe' },
  { id:'h2', subject:'History', keyStage:'KS2', grade:'Core', question:'In which year did Nigeria gain independence?', answer:'1960' },
  { id:'h3', subject:'History', keyStage:'KS2', grade:'Higher', question:'What was the Berlin Wall?', answer:'barrier in germany' },
  { id:'h4', subject:'History', keyStage:'KS3', grade:'Core', question:'Who was queen of England for much of the 1800s?', answer:'victoria' },
  { id:'h5', subject:'History', keyStage:'KS3', grade:'Higher', question:'World War II ended in which year?', answer:'1945' },
  { id:'h6', subject:'History', keyStage:'KS4', grade:'Core', question:'What was the Renaissance?', answer:'rebirth of art and learning' },
  { id:'h7', subject:'History', keyStage:'KS4', grade:'Higher', question:'Source reliability means…?', answer:'how trustworthy it is' },
  { id:'h8', subject:'History', keyStage:'KS1', grade:'Foundation', question:'Did dinosaurs live long ago?', answer:'yes' },
  { id:'h9', subject:'History', keyStage:'KS2', grade:'Foundation', question:'Was the Roman Empire in Europe?', answer:'yes' },
  { id:'h10', subject:'History', keyStage:'KS3', grade:'Foundation', question:'Is a primary source from the time of the event?', answer:'yes' },
  { id:'a1', subject:'Astronomy', keyStage:'KS1', grade:'Core', question:'What is the closest star to Earth?', answer:'sun' },
  { id:'a2', subject:'Astronomy', keyStage:'KS2', grade:'Core', question:'How many planets are in our solar system?', answer:'8' },
  { id:'a3', subject:'Astronomy', keyStage:'KS2', grade:'Higher', question:'What is the name of our galaxy?', answer:'milky way' },
  { id:'a4', subject:'Astronomy', keyStage:'KS3', grade:'Core', question:'Does the Moon produce its own light?', answer:'no' },
  { id:'a5', subject:'Astronomy', keyStage:'KS3', grade:'Higher', question:'What causes day and night?', answer:'earth rotation' },
  { id:'a6', subject:'Astronomy', keyStage:'KS4', grade:'Core', question:'A light-year measures…?', answer:'distance' },
  { id:'a7', subject:'Astronomy', keyStage:'KS4', grade:'Higher', question:'Black holes have very strong…?', answer:'gravity' },
  { id:'a8', subject:'Astronomy', keyStage:'KS1', grade:'Foundation', question:'Can we see stars at night?', answer:'yes' },
  { id:'a9', subject:'Astronomy', keyStage:'KS2', grade:'Foundation', question:'Is the Sun a star?', answer:'yes' },
  { id:'a10', subject:'Astronomy', keyStage:'KS3', grade:'Foundation', question:'Do planets orbit the Sun?', answer:'yes' },
  { id:'c1', subject:'Computer Science', keyStage:'KS1', grade:'Core', question:'What does CPU stand for?', answer:'central processing unit' },
  { id:'c2', subject:'Computer Science', keyStage:'KS2', grade:'Core', question:'What do we call a mistake in a program?', answer:'bug' },
  { id:'c3', subject:'Computer Science', keyStage:'KS2', grade:'Higher', question:'Which device is used to type letters?', answer:'keyboard' },
  { id:'c4', subject:'Computer Science', keyStage:'KS3', grade:'Core', question:'What does HTML stand for?', answer:'hypertext markup language' },
  { id:'c5', subject:'Computer Science', keyStage:'KS3', grade:'Higher', question:'Binary uses which two digits?', answer:'0 and 1' },
  { id:'c6', subject:'Computer Science', keyStage:'KS4', grade:'Core', question:'What is an algorithm?', answer:'step by step instructions' },
  { id:'c7', subject:'Computer Science', keyStage:'KS4', grade:'Higher', question:'RAM is a type of…?', answer:'memory' },
  { id:'c8', subject:'Computer Science', keyStage:'KS1', grade:'Foundation', question:'Is a tablet a computer?', answer:'yes' },
  { id:'c9', subject:'Computer Science', keyStage:'KS2', grade:'Foundation', question:'Do we need a password for safety?', answer:'yes' },
  { id:'c10', subject:'Computer Science', keyStage:'KS3', grade:'Foundation', question:'Is the internet a network of networks?', answer:'yes' }
];

const SUBJECTS = ['Maths', 'English', 'Biology', 'Science', 'Geography', 'History', 'Astronomy', 'Computer Science'];

const CATEGORIES = [
  'Academic Performance',
  'House Duties',
  'Church & Vocational Skills',
  'Learn a New Skill',
  'Achievements & Creativity',
  'Character'
];

// Curated starter collection: age-staged videos + free academic channels.
// Stages: KS1 (5–7) | KS2 (8–11) | KS3 (12–14) | KS4 (15–16 GCSE)
// resourceType: 'video' (embed after Play) | 'channel' (open on YouTube, never embed full feed)
const DEFAULT_CURATED_VIDEOS = [
  // —— KS1 videos ——
  { id:'seed-ks1-v01', stage:'KS1', resourceType:'video', category:'Academic', title:'KS1 (5–7) · Academic · Meet the Alphablocks: A to Z', youtubeId:'MBdT_4oRg70', url:'https://www.youtube.com/watch?v=MBdT_4oRg70' },
  { id:'seed-ks1-v02', stage:'KS1', resourceType:'video', category:'Academic', title:'KS1 (5–7) · Academic · Reading Made Easy: Learn to Read', youtubeId:'WOmQGdnLD-o', url:'https://www.youtube.com/watch?v=WOmQGdnLD-o' },
  { id:'seed-ks1-v03', stage:'KS1', resourceType:'video', category:'Academic', title:'KS1 (5–7) · Academic · How High Can You Count?', youtubeId:'Qh8cK6anB3g', url:'https://www.youtube.com/watch?v=Qh8cK6anB3g' },
  { id:'seed-ks1-v04', stage:'KS1', resourceType:'video', category:'Academic', title:'KS1 (5–7) · Academic · Learn Addition and Subtraction', youtubeId:'4Wa-pr5_AFE', url:'https://www.youtube.com/watch?v=4Wa-pr5_AFE' },
  { id:'seed-ks1-v05', stage:'KS1', resourceType:'video', category:'Personal Development', title:'KS1 (5–7) · Personal Development · Healthy Daily Routines for Kids', youtubeId:'_nfCulGTBvM', url:'https://www.youtube.com/watch?v=_nfCulGTBvM' },
  { id:'seed-ks1-v06', stage:'KS1', resourceType:'video', category:'Personal Development', title:'KS1 (5–7) · Personal Development · The Hand Washing Song', youtubeId:'S9yh26O8Z6w', url:'https://www.youtube.com/watch?v=S9yh26O8Z6w' },
  { id:'seed-ks1-v07', stage:'KS1', resourceType:'video', category:'Character Development', title:'KS1 (5–7) · Character Development · Kindness and Sharing', youtubeId:'gFokF5bkfkM', url:'https://www.youtube.com/watch?v=gFokF5bkfkM' },
  { id:'seed-ks1-v08', stage:'KS1', resourceType:'video', category:'Character Development', title:'KS1 (5–7) · Character Development · Thank You – Learning Gratitude', youtubeId:'aGaJ4CryS7g', url:'https://www.youtube.com/watch?v=aGaJ4CryS7g' },
  { id:'seed-ks1-v09', stage:'KS1', resourceType:'video', category:'Character Development', title:'KS1 (5–7) · Character Development · Here You Are, Thank You', youtubeId:'9vg658ORVrc', url:'https://www.youtube.com/watch?v=9vg658ORVrc' },
  // —— KS2 videos ——
  { id:'seed-ks2-v01', stage:'KS2', resourceType:'video', category:'Academic', title:'KS2 (8–11) · Academic · Amazing Animal Facts', youtubeId:'WY-Ozrq29VY', url:'https://www.youtube.com/watch?v=WY-Ozrq29VY' },
  { id:'seed-ks2-v02', stage:'KS2', resourceType:'video', category:'Academic', title:'KS2 (8–11) · Academic · How Do Bees Make Honey?', youtubeId:'A4YIpGQiD3w', url:'https://www.youtube.com/watch?v=A4YIpGQiD3w' },
  { id:'seed-ks2-v03', stage:'KS2', resourceType:'video', category:'Character Development', title:'KS2 (8–11) · Character Development · Best Moral Stories for Kids', youtubeId:'A_TjzWELAa8', url:'https://www.youtube.com/watch?v=A_TjzWELAa8' },
  { id:'seed-ks2-v04', stage:'KS2', resourceType:'video', category:'Character Development', title:'KS2 (8–11) · Character Development · The Importance of Empathy', youtubeId:'UzPMMSKfKZQ', url:'https://www.youtube.com/watch?v=UzPMMSKfKZQ' },
  { id:'seed-ks2-v05', stage:'KS2', resourceType:'video', category:'Character Development', title:'KS2 (8–11) · Character Development · Fighting Fair: How Do You Resolve Conflict?', youtubeId:'gu8gSuF_lvw', url:'https://www.youtube.com/watch?v=gu8gSuF_lvw' },
  { id:'seed-ks2-v06', stage:'KS2', resourceType:'video', category:'Character Development', title:'KS2 (8–11) · Character Development · Healthy Friendships and Relationships', youtubeId:'eVhJoFIZEMc', url:'https://www.youtube.com/watch?v=eVhJoFIZEMc' },
  // —— KS3 videos ——
  { id:'seed-ks3-v01', stage:'KS3', resourceType:'video', category:'Character Development', title:'KS3 (12–14) · Character Development · Understanding Feelings: Self-Awareness and Emotional Control', youtubeId:'h1b0oGx2ilc', url:'https://www.youtube.com/watch?v=h1b0oGx2ilc' },
  { id:'seed-ks3-v02', stage:'KS3', resourceType:'video', category:'Character Development', title:'KS3 (12–14) · Character Development · What Is Self-Awareness and Why Is It Important?', youtubeId:'k-J2Tcqhde0', url:'https://www.youtube.com/watch?v=k-J2Tcqhde0' },
  { id:'seed-ks3-v03', stage:'KS3', resourceType:'video', category:'Character Development', title:'KS3 (12–14) · Character Development · Understanding Thoughts: Separating Thoughts from Facts', youtubeId:'5BEmcnsa8Oc', url:'https://www.youtube.com/watch?v=5BEmcnsa8Oc' },
  { id:'seed-ks3-v04', stage:'KS3', resourceType:'video', category:'Character Development', title:'KS3 (12–14) · Character Development · How Some Friendships Last — and Others Don’t', youtubeId:'kOVdiDUlNsg', url:'https://www.youtube.com/watch?v=kOVdiDUlNsg' },
  { id:'seed-ks3-v05', stage:'KS3', resourceType:'video', category:'Character Development', title:'KS3 (12–14) · Character Development · How to Set Healthy Personal Boundaries', youtubeId:'pC5FtPX6Ngg', url:'https://www.youtube.com/watch?v=pC5FtPX6Ngg' },
  // —— KS4 (channel treated as resource; open externally) ——
  { id:'seed-ks4-v01', stage:'KS4', resourceType:'channel', category:'Academic', title:'KS4 (15–16 GCSE) · Academic · BBC Bitesize GCSE Revision Library', youtubeId:'@BBCBitesizeGCSE', url:'https://www.youtube.com/@BBCBitesizeGCSE' },

  // —— KS1 channels (15) ——
  { id:'seed-ks1-c01', stage:'KS1', resourceType:'channel', category:'Academic', title:'KS1 (5–7) · Channel · Academic · Alphablocks', youtubeId:'@Alphablocks', url:'https://www.youtube.com/@Alphablocks' },
  { id:'seed-ks1-c02', stage:'KS1', resourceType:'channel', category:'Academic', title:'KS1 (5–7) · Channel · Academic · Numberblocks', youtubeId:'@Numberblocks', url:'https://www.youtube.com/@Numberblocks' },
  { id:'seed-ks1-c03', stage:'KS1', resourceType:'channel', category:'Academic', title:'KS1 (5–7) · Channel · Academic · Khan Academy Kids', youtubeId:'@KhanAcademyKids', url:'https://www.youtube.com/@KhanAcademyKids' },
  { id:'seed-ks1-c04', stage:'KS1', resourceType:'channel', category:'Academic', title:'KS1 (5–7) · Channel · Academic · SciShow Kids', youtubeId:'@SciShowKids', url:'https://www.youtube.com/@SciShowKids' },
  { id:'seed-ks1-c05', stage:'KS1', resourceType:'channel', category:'Academic', title:'KS1 (5–7) · Channel · Academic · National Geographic Kids', youtubeId:'@NatGeoKids', url:'https://www.youtube.com/@NatGeoKids' },
  { id:'seed-ks1-c06', stage:'KS1', resourceType:'channel', category:'Academic', title:'KS1 (5–7) · Channel · Academic · CBeebies', youtubeId:'@CBeebies', url:'https://www.youtube.com/@CBeebies' },
  { id:'seed-ks1-c07', stage:'KS1', resourceType:'channel', category:'Character', title:'KS1 (5–7) · Channel · Character · Sesame Street', youtubeId:'@SesameStreet', url:'https://www.youtube.com/@SesameStreet' },
  { id:'seed-ks1-c08', stage:'KS1', resourceType:'channel', category:'Character', title:'KS1 (5–7) · Channel · Character · Storyline Online', youtubeId:'@StorylineOnline', url:'https://www.youtube.com/@StorylineOnline' },
  { id:'seed-ks1-c09', stage:'KS1', resourceType:'channel', category:'Music', title:'KS1 (5–7) · Channel · Music · Super Simple Songs', youtubeId:'@SuperSimpleSongs', url:'https://www.youtube.com/@SuperSimpleSongs' },
  { id:'seed-ks1-c10', stage:'KS1', resourceType:'channel', category:'Music', title:'KS1 (5–7) · Channel · Music · Jack Hartmann Kids Music Channel', youtubeId:'@JackHartmann', url:'https://www.youtube.com/@JackHartmann' },
  { id:'seed-ks1-c11', stage:'KS1', resourceType:'channel', category:'Creative arts', title:'KS1 (5–7) · Channel · Creative arts · Art for Kids Hub', youtubeId:'@ArtforKidsHub', url:'https://www.youtube.com/@ArtforKidsHub' },
  { id:'seed-ks1-c12', stage:'KS1', resourceType:'channel', category:'Creative arts', title:'KS1 (5–7) · Channel · Creative arts · Red Ted Art', youtubeId:'@RedTedArt', url:'https://www.youtube.com/@RedTedArt' },
  { id:'seed-ks1-c13', stage:'KS1', resourceType:'channel', category:'Personal development', title:'KS1 (5–7) · Channel · Personal development · Cosmic Kids Yoga', youtubeId:'@CosmicKidsYoga', url:'https://www.youtube.com/@CosmicKidsYoga' },
  { id:'seed-ks1-c14', stage:'KS1', resourceType:'channel', category:'Practical skills', title:'KS1 (5–7) · Channel · Practical skills · TheDadLab', youtubeId:'@TheDadLab', url:'https://www.youtube.com/@TheDadLab' },
  { id:'seed-ks1-c15', stage:'KS1', resourceType:'channel', category:'Practical skills', title:'KS1 (5–7) · Channel · Practical skills · Jamie Oliver', youtubeId:'@JamieOliver', url:'https://www.youtube.com/@JamieOliver' },

  // —— KS2 channels (15) ——
  { id:'seed-ks2-c01', stage:'KS2', resourceType:'channel', category:'Academic', title:'KS2 (8–11) · Channel · Academic · BBC Teach', youtubeId:'@BBCTeach', url:'https://www.youtube.com/@BBCTeach' },
  { id:'seed-ks2-c02', stage:'KS2', resourceType:'channel', category:'Academic', title:'KS2 (8–11) · Channel · Academic · Crash Course Kids', youtubeId:'@crashcoursekids', url:'https://www.youtube.com/@crashcoursekids' },
  { id:'seed-ks2-c03', stage:'KS2', resourceType:'channel', category:'Academic', title:'KS2 (8–11) · Channel · Academic · SciShow Kids', youtubeId:'@SciShowKids', url:'https://www.youtube.com/@SciShowKids' },
  { id:'seed-ks2-c04', stage:'KS2', resourceType:'channel', category:'Academic', title:'KS2 (8–11) · Channel · Academic · National Geographic Kids', youtubeId:'@NatGeoKids', url:'https://www.youtube.com/@NatGeoKids' },
  { id:'seed-ks2-c05', stage:'KS2', resourceType:'channel', category:'Academic', title:'KS2 (8–11) · Channel · Academic · Math Antics', youtubeId:'@mathantics', url:'https://www.youtube.com/@mathantics' },
  { id:'seed-ks2-c06', stage:'KS2', resourceType:'channel', category:'Academic', title:'KS2 (8–11) · Channel · Academic · Khan Academy', youtubeId:'@khanacademy', url:'https://www.youtube.com/@khanacademy' },
  { id:'seed-ks2-c07', stage:'KS2', resourceType:'channel', category:'Character', title:'KS2 (8–11) · Channel · Character · Earth Rangers', youtubeId:'@EarthRangers', url:'https://www.youtube.com/@EarthRangers' },
  { id:'seed-ks2-c08', stage:'KS2', resourceType:'channel', category:'Music', title:'KS2 (8–11) · Channel · Music · Music with Myleene Klass', youtubeId:'@myleeneklass', url:'https://www.youtube.com/@myleeneklass' },
  { id:'seed-ks2-c09', stage:'KS2', resourceType:'channel', category:'Creative arts', title:'KS2 (8–11) · Channel · Creative arts · Art for Kids Hub', youtubeId:'@ArtforKidsHub', url:'https://www.youtube.com/@ArtforKidsHub' },
  { id:'seed-ks2-c10', stage:'KS2', resourceType:'channel', category:'Handwork', title:'KS2 (8–11) · Channel · Handwork · Red Ted Art', youtubeId:'@RedTedArt', url:'https://www.youtube.com/@RedTedArt' },
  { id:'seed-ks2-c11', stage:'KS2', resourceType:'channel', category:'Coding', title:'KS2 (8–11) · Channel · Coding · Code.org', youtubeId:'@codeorg', url:'https://www.youtube.com/@codeorg' },
  { id:'seed-ks2-c12', stage:'KS2', resourceType:'channel', category:'Coding', title:'KS2 (8–11) · Channel · Coding · Scratch Team', youtubeId:'@ScratchTeam', url:'https://www.youtube.com/@ScratchTeam' },
  { id:'seed-ks2-c13', stage:'KS2', resourceType:'channel', category:'Space', title:'KS2 (8–11) · Channel · Space · NASA Space Place', youtubeId:'@NASASpacePlace', url:'https://www.youtube.com/@NASASpacePlace' },
  { id:'seed-ks2-c14', stage:'KS2', resourceType:'channel', category:'Oceans', title:'KS2 (8–11) · Channel · Oceans · NOAA', youtubeId:'@noaa', url:'https://www.youtube.com/@noaa' },
  { id:'seed-ks2-c15', stage:'KS2', resourceType:'channel', category:'Food', title:'KS2 (8–11) · Channel · Food · Jamie Oliver', youtubeId:'@JamieOliver', url:'https://www.youtube.com/@JamieOliver' },

  // —— KS3 channels (15) ——
  { id:'seed-ks3-c01', stage:'KS3', resourceType:'channel', category:'Academic', title:'KS3 (12–14) · Channel · Academic · TED-Ed', youtubeId:'@TEDEd', url:'https://www.youtube.com/@TEDEd' },
  { id:'seed-ks3-c02', stage:'KS3', resourceType:'channel', category:'Academic', title:'KS3 (12–14) · Channel · Academic · Oak National Academy', youtubeId:'@OakNationalAcademy', url:'https://www.youtube.com/@OakNationalAcademy' },
  { id:'seed-ks3-c03', stage:'KS3', resourceType:'channel', category:'Academic', title:'KS3 (12–14) · Channel · Academic · Khan Academy', youtubeId:'@khanacademy', url:'https://www.youtube.com/@khanacademy' },
  { id:'seed-ks3-c04', stage:'KS3', resourceType:'channel', category:'Academic', title:'KS3 (12–14) · Channel · Academic · Crash Course', youtubeId:'@crashcourse', url:'https://www.youtube.com/@crashcourse' },
  { id:'seed-ks3-c05', stage:'KS3', resourceType:'channel', category:'Character', title:'KS3 (12–14) · Channel · Character · BBC Ideas', youtubeId:'@BBCIdeas', url:'https://www.youtube.com/@BBCIdeas' },
  { id:'seed-ks3-c06', stage:'KS3', resourceType:'channel', category:'Music', title:'KS3 (12–14) · Channel · Music · Music Matters', youtubeId:'@MusicMattersGB', url:'https://www.youtube.com/@MusicMattersGB' },
  { id:'seed-ks3-c07', stage:'KS3', resourceType:'channel', category:'Coding', title:'KS3 (12–14) · Channel · Coding · The Coding Train', youtubeId:'@TheCodingTrain', url:'https://www.youtube.com/@TheCodingTrain' },
  { id:'seed-ks3-c08', stage:'KS3', resourceType:'channel', category:'Coding', title:'KS3 (12–14) · Channel · Coding · Computerphile', youtubeId:'@Computerphile', url:'https://www.youtube.com/@Computerphile' },
  { id:'seed-ks3-c09', stage:'KS3', resourceType:'channel', category:'Coding', title:'KS3 (12–14) · Channel · Coding · freeCodeCamp.org', youtubeId:'@freecodecamp', url:'https://www.youtube.com/@freecodecamp' },
  { id:'seed-ks3-c10', stage:'KS3', resourceType:'channel', category:'Tailoring', title:'KS3 (12–14) · Channel · Tailoring · Made to Sew', youtubeId:'@MadetoSew', url:'https://www.youtube.com/@MadetoSew' },
  { id:'seed-ks3-c11', stage:'KS3', resourceType:'channel', category:'Handwork', title:'KS3 (12–14) · Channel · Handwork · Professor Pincushion', youtubeId:'@ProfessorPincushion', url:'https://www.youtube.com/@ProfessorPincushion' },
  { id:'seed-ks3-c12', stage:'KS3', resourceType:'channel', category:'Cycling', title:'KS3 (12–14) · Channel · Cycling · Cycling UK', youtubeId:'@cyclinguk', url:'https://www.youtube.com/@cyclinguk' },
  { id:'seed-ks3-c13', stage:'KS3', resourceType:'channel', category:'Aviation', title:'KS3 (12–14) · Channel · Aviation · Captain Joe', youtubeId:'@CaptainJoe', url:'https://www.youtube.com/@CaptainJoe' },
  { id:'seed-ks3-c14', stage:'KS3', resourceType:'channel', category:'Space', title:'KS3 (12–14) · Channel · Space · NASA', youtubeId:'@NASA', url:'https://www.youtube.com/@NASA' },
  { id:'seed-ks3-c15', stage:'KS3', resourceType:'channel', category:'Oceans', title:'KS3 (12–14) · Channel · Oceans · OceanX', youtubeId:'@OceanX', url:'https://www.youtube.com/@OceanX' },

  // —— KS4 channels (15) ——
  { id:'seed-ks4-c01', stage:'KS4', resourceType:'channel', category:'Academic', title:'KS4 (15–16 GCSE) · Channel · Academic · BBC Bitesize', youtubeId:'@BBCBitesize', url:'https://www.youtube.com/@BBCBitesize' },
  { id:'seed-ks4-c02', stage:'KS4', resourceType:'channel', category:'Academic', title:'KS4 (15–16 GCSE) · Channel · Academic · Corbettmaths', youtubeId:'@Corbettmaths', url:'https://www.youtube.com/@Corbettmaths' },
  { id:'seed-ks4-c03', stage:'KS4', resourceType:'channel', category:'Academic', title:'KS4 (15–16 GCSE) · Channel · Academic · Maths Genie', youtubeId:'@MathsGenie', url:'https://www.youtube.com/@MathsGenie' },
  { id:'seed-ks4-c04', stage:'KS4', resourceType:'channel', category:'Academic', title:'KS4 (15–16 GCSE) · Channel · Academic · Cognito', youtubeId:'@Cognitoedu', url:'https://www.youtube.com/@Cognitoedu' },
  { id:'seed-ks4-c05', stage:'KS4', resourceType:'channel', category:'Academic', title:'KS4 (15–16 GCSE) · Channel · Academic · FreeScienceLessons', youtubeId:'@FreeScienceLessons', url:'https://www.youtube.com/@FreeScienceLessons' },
  { id:'seed-ks4-c06', stage:'KS4', resourceType:'channel', category:'Academic', title:'KS4 (15–16 GCSE) · Channel · Academic · Mr Bruff', youtubeId:'@MrBruff', url:'https://www.youtube.com/@MrBruff' },
  { id:'seed-ks4-c07', stage:'KS4', resourceType:'channel', category:'Academic', title:'KS4 (15–16 GCSE) · Channel · Academic · Physics and Maths Tutor', youtubeId:'@PhysicsAndMathsTutor', url:'https://www.youtube.com/@PhysicsAndMathsTutor' },
  { id:'seed-ks4-c08', stage:'KS4', resourceType:'channel', category:'Character', title:'KS4 (15–16 GCSE) · Channel · Character · TED-Ed', youtubeId:'@TEDEd', url:'https://www.youtube.com/@TEDEd' },
  { id:'seed-ks4-c09', stage:'KS4', resourceType:'channel', category:'Cycling', title:'KS4 (15–16 GCSE) · Channel · Cycling · Cycling UK', youtubeId:'@cyclinguk', url:'https://www.youtube.com/@cyclinguk' },
  { id:'seed-ks4-c10', stage:'KS4', resourceType:'channel', category:'Coding', title:'KS4 (15–16 GCSE) · Channel · Coding · freeCodeCamp.org', youtubeId:'@freecodecamp', url:'https://www.youtube.com/@freecodecamp' },
  { id:'seed-ks4-c11', stage:'KS4', resourceType:'channel', category:'Coding', title:'KS4 (15–16 GCSE) · Channel · Coding · Computerphile', youtubeId:'@Computerphile', url:'https://www.youtube.com/@Computerphile' },
  { id:'seed-ks4-c12', stage:'KS4', resourceType:'channel', category:'Oceans', title:'KS4 (15–16 GCSE) · Channel · Oceans · OceanX', youtubeId:'@OceanX', url:'https://www.youtube.com/@OceanX' },
  { id:'seed-ks4-c13', stage:'KS4', resourceType:'channel', category:'Aviation', title:'KS4 (15–16 GCSE) · Channel · Aviation · Mentour Pilot', youtubeId:'@MentourPilot', url:'https://www.youtube.com/@MentourPilot' },
  { id:'seed-ks4-c14', stage:'KS4', resourceType:'channel', category:'Transport safety', title:'KS4 (15–16 GCSE) · Channel · Transport safety · THINK! road safety', youtubeId:'@thinkuk', url:'https://www.youtube.com/@thinkuk' },
  { id:'seed-ks4-c15', stage:'KS4', resourceType:'channel', category:'Space', title:'KS4 (15–16 GCSE) · Channel · Space · NASA', youtubeId:'@NASA', url:'https://www.youtube.com/@NASA' }
];

const DEFAULT_WELCOME_VIDEO_URL = '';

function ageToStage(age) {
  const a = Number(age);
  if (!a || a < 5) return 'KS1';
  if (a <= 7) return 'KS1';
  if (a <= 11) return 'KS2';
  if (a <= 14) return 'KS3';
  return 'KS4';
}

function getKidStage(user) {
  if (!user) return 'KS1';
  if (user.stage && /^KS[1-4]$/i.test(user.stage)) return user.stage.toUpperCase();
  return ageToStage(user.age);
}

/** Parent can allow a resource for a kid even if outside age stage. Shape: { [kidId]: [youtubeId, ...] } */
function getParentAllowedIds(kidId) {
  if (!DB.videoAllows || !kidId) return [];
  const list = DB.videoAllows[kidId] || DB.videoAllows[String(kidId)] || [];
  return Array.isArray(list) ? list : [];
}

function setParentAllowed(kidId, youtubeId, allowed) {
  if (!kidId || !youtubeId) return;
  DB.videoAllows = DB.videoAllows || {};
  const key = kidId;
  const set = new Set(DB.videoAllows[key] || []);
  if (allowed) set.add(youtubeId); else set.delete(youtubeId);
  DB.videoAllows[key] = Array.from(set);
  saveData(DB);
}

function videosForKid(user) {
  const stage = getKidStage(user);
  const allowed = new Set(getParentAllowedIds(user && user.id));
  const all = DB.videos || [];
  return all.filter(v => {
    if (v.is_active === false) return false;
    if (!v.stage || v.stage === stage) return true;
    if (allowed.has(v.youtubeId) || allowed.has(v.id)) return true;
    return false;
  }).map(v => {
    const parentAllowed = allowed.has(v.youtubeId) || allowed.has(v.id);
    return parentAllowed && v.stage && v.stage !== stage ? { ...v, parentAllowed: true } : v;
  });
}


// ---------- Data Helpers ----------
function loadData() {
  const raw = localStorage.getItem(STORAGE_KEY);
  if (raw) {
    try {
      return JSON.parse(raw);
    } catch (e) {
      console.error('Corrupt data, resetting');
    }
  }
  // Initial seed
  const data = {
    users: [
      {
        id: 'admin1',
        role: 'admin',
        username: 'admin',
        password: 'admin123',
        fullName: 'System Admin',
        active: true
      }
    ],
    activities: [...DEFAULT_ACTIVITIES],
    books: [...DEFAULT_BOOKS],
    questions: [...DEFAULT_QUESTIONS],
    videos: DEFAULT_CURATED_VIDEOS.map(v => ({...v})),
    welcomeVideoUrl: DEFAULT_WELCOME_VIDEO_URL,
    videoLock: { locked: false, passcode: '' },
    reports: [],
    withdrawals: [],
    currentUser: null
  };
  saveData(data);
  return data;
}

// Migrate older saves that may miss new fields
function ensureDataShape(db) {
  if (!db.books) db.books = [...DEFAULT_BOOKS];
  db.books = (db.books || []).map((b, i) => ({ ...b, year: b.year || (i % 3) + 3, grade: b.grade || 'Core' }));
  if (!db.questions) db.questions = [...DEFAULT_QUESTIONS];
  if (!Array.isArray(db.videos)) db.videos = DEFAULT_CURATED_VIDEOS.map(v => ({...v}));
  // Merge any new curated seed videos/channels not already present (by youtubeId+stage)
  {
    const have = new Set((db.videos || []).map(v => (v.youtubeId || '') + '|' + (v.stage || '')));
    DEFAULT_CURATED_VIDEOS.forEach(seed => {
      const key = (seed.youtubeId || '') + '|' + (seed.stage || '');
      if (!have.has(key)) {
        db.videos.push({ ...seed });
        have.add(key);
      } else {
        // ensure stage/resourceType on older rows with same id
        const existing = db.videos.find(v => (v.youtubeId || '') + '|' + (v.stage || '') === key);
        if (existing) {
          if (!existing.stage && seed.stage) existing.stage = seed.stage;
          if (!existing.resourceType && seed.resourceType) existing.resourceType = seed.resourceType;
        }
      }
    });
  }
  if (!db.videoLock) db.videoLock = { locked: false, passcode: '' };
  if (!db.videoAllows) db.videoAllows = {};
  if (!db.reports) db.reports = [];
  if (!db.withdrawals) db.withdrawals = [];
  if (db.welcomeVideoUrl == null) db.welcomeVideoUrl = '';
  if (!db.suggestions) db.suggestions = [];
  if (!db.supportMessages) db.supportMessages = [];
  if (!db.examQuestions) db.examQuestions = [];
  if (!db.examAttempts) db.examAttempts = [];
  if (!db.competitionQuestions) db.competitionQuestions = [];
  if (!db.competitionSettings) db.competitionSettings = { timeSec: 30, questionCount: 10 };
  if (!db.writings) db.writings = [];
  if (!db.drawings) db.drawings = [];
  if (!db.readingProgress) db.readingProgress = {};
  if (!db.supportDetails) {
    db.supportDetails = {
      bank: 'First Bank of Nigeria',
      accountName: '7k Kid Project',
      accountNumber: '',
      mobile: '',
      note: 'Thank you for supporting 7k Kid.'
    };
  }
  // Ensure parents have linkedKids array
  (db.users || []).forEach(u => {
    if (u.role === 'parent' && !Array.isArray(u.linkedKids)) u.linkedKids = [];
    if (u.role === 'parent' && !Array.isArray(u.blockedBooks)) u.blockedBooks = [];
    if (u.role === 'kid' && !u.uniqueCode) {
      u.uniqueCode = generateKidCode();
    }
    if (u.role === 'kid' && !u.lastLocation) {
      u.lastLocation = null;
    }
  });
  return db;
}

function generateKidCode() {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  let code = 'KID-';
  for (let i = 0; i < 6; i++) code += chars[Math.floor(Math.random() * chars.length)];
  return code;
}

let _remoteSaveTimer = null;
function saveData(data) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  // Signed-in users automatically synchronize family data to the shared server.
  const token = localStorage.getItem('sevenk_jwt');
  if (token && !window._syncingFromServer) {
    clearTimeout(_remoteSaveTimer);
    _remoteSaveTimer = setTimeout(() => syncFamilyToServer(data), 450);
  }
}

async function syncFamilyFromServer() {
  const token = localStorage.getItem('sevenk_jwt');
  if (!token) return false;
  try {
    const res = await fetch('/api/sync', { headers: { Authorization: 'Bearer ' + token, 'Cache-Control': 'no-cache' } });
    if (!res.ok) { if (res.status === 401 && DB.currentUser?.role === 'kid') { localStorage.removeItem('sevenk_jwt'); DB.currentUser = null; showScreen('screen-landing'); alert('Your parent has paused access or your session has expired. Please speak with your parent.'); } return false; }
    const remote = await res.json();
    window._syncingFromServer = true;
    const current = DB.currentUser;
    Object.keys(remote).forEach(k => { if (remote[k] !== undefined) { const localIsSeeded = Array.isArray(DB[k]) && DB[k].length && Array.isArray(remote[k]) && remote[k].length === 0; if (!localIsSeeded) DB[k] = remote[k]; } });
    DB.currentUser = DB.users.find(u => u.id === current?.id) || current;
    ensureDataShape(DB);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(DB));
    window._syncingFromServer = false;
    syncFamilyToServer(DB);
    return true;
  } catch (err) { window._syncingFromServer = false; console.warn('Family sync unavailable', err); return false; }
}

async function syncFamilyToServer(data = DB) {
  const token = localStorage.getItem('sevenk_jwt');
  if (!token) return;
  const payload = {
    activities: data.activities || [],
    writings: data.writings || [],
    puzzleScores: data.puzzleScores || [],
    activityInvites: data.activityInvites || [],
    activitySessions: data.activitySessions || [],
    competitionSettings: data.competitionSettings || null,
    spellingWords: data.spellingWords || null,
    books: data.books || null,
    resources: data.resources || null
  };
  // Progress fields parents need to see from kids on Wi‑Fi clients
  payload.users = (data.users || []).map(u => ({
    id: u.id,
    role: u.role,
    fullName: u.fullName,
    username: u.username,
    uniqueCode: u.uniqueCode,
    totalEarned: u.totalEarned,
    potential: u.potential,
    expended: u.expended,
    balance: u.balance,
    lastLocation: u.lastLocation,
    active: u.active,
    linkedKids: u.linkedKids,
    linkedParents: u.linkedParents,
    friends: u.friends,
    friendInvites: u.friendInvites,
    spellingScore: u.spellingScore,
    lastActivity: u.lastActivity,
    parentId: u.parentId
  }));
  const cu = data.currentUser;
  payload.currentUser = cu ? {
    blockedBooks: cu.blockedBooks || [],
    totalEarned: cu.totalEarned,
    balance: cu.balance,
    potential: cu.potential,
    expended: cu.expended,
    spellingScore: cu.spellingScore,
    lastActivity: cu.lastActivity,
    friends: cu.friends
  } : null;
  try {
    await fetch('/api/sync', { method: 'POST', headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + token }, body: JSON.stringify(payload) });
  } catch (err) { console.warn('Could not sync family data', err); }
}

let DB = ensureDataShape(loadData());

// ---------- UI Helpers ----------
function showScreen(id) {
  document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
  const el = document.getElementById(id);
  if (el) el.classList.add('active');
}

function formatMoney(n) {
  return '₦' + Number(n || 0).toLocaleString();
}

function calcAge(dob) {
  if (!dob) return '';
  const birth = new Date(dob);
  const today = new Date();
  let age = today.getFullYear() - birth.getFullYear();
  const m = today.getMonth() - birth.getMonth();
  if (m < 0 || (m === 0 && today.getDate() < birth.getDate())) age--;
  return age;
}

function getApproxLocation() {
  // Simple fallback – in real app you would use Geolocation API
  return 'Approximate location available on device';
}


// ---------- Network offline fallback → landing + message ----------
function showOfflineLanding(msg) {
  try {
    const message = msg || 'Check your internet connection';
    if (typeof showScreen === 'function') showScreen('screen-landing');
    document.getElementById('auth-card')?.classList.add('hidden');
    let banner = document.getElementById('offline-banner');
    if (!banner) {
      banner = document.createElement('div');
      banner.id = 'offline-banner';
      banner.setAttribute('role', 'alert');
      banner.style.cssText = 'position:fixed;top:0;left:0;right:0;z-index:99999;background:#b91c1c;color:#fff;text-align:center;padding:0.75rem 1rem;font-size:1rem;font-weight:600;box-shadow:0 2px 8px rgba(0,0,0,.25)';
      document.body.appendChild(banner);
    }
    banner.textContent = message;
    banner.style.display = 'block';
    clearTimeout(window._offlineBannerTimer);
    window._offlineBannerTimer = setTimeout(() => { if (banner) banner.style.display = 'none'; }, 8000);
  } catch (_) {}
}

function isNetworkError(err) {
  if (!err) return false;
  const m = String(err.message || err).toLowerCase();
  return m.includes('failed to fetch') || m.includes('networkerror') || m.includes('network request failed') || m.includes('load failed') || err.name === 'TypeError';
}

window.addEventListener('offline', () => { /* standalone: stay on the current screen */ });
window.addEventListener('online', () => {
  const b = document.getElementById('offline-banner');
  if (b) { b.style.background = '#15803d'; b.textContent = 'Back online'; setTimeout(() => { b.style.display = 'none'; }, 2500); }
});

// Wrap fetch to surface offline failures to landing for auth/API calls
(function () {
  const _fetch = window.fetch.bind(window);
  window.fetch = async function (input, init) {
    try {
      if (typeof navigator !== 'undefined' && navigator.onLine === false) {
        // Standalone local server still answers. Do not abort.
      }
      return await _fetch(input, init);
    } catch (err) {
      if (isNetworkError(err)) {
        const url = typeof input === 'string' ? input : (input && input.url) || '';
        if (String(url).includes('/api/') || String(url).startsWith('/') ) {
          /* keep current screen */
        }
      }
      throw err;
    }
  };
})();


// Login form: explicit buttons → Change Password / Authenticator panels
document.getElementById('btn-login-goto-change-password')?.addEventListener('click', () => {
  document.querySelector('#auth-card .tab[data-tab="change-password"]')?.click();
});
document.getElementById('btn-login-goto-authenticator')?.addEventListener('click', () => {
  document.querySelector('#auth-card .tab[data-tab="authenticator"]')?.click();
});

// ---------- Auth Tabs ----------
document.querySelectorAll('.tab').forEach(tab => {
  tab.addEventListener('click', () => {
    document.querySelectorAll('.tab').forEach(t => t.classList.remove('active'));
    tab.classList.add('active');
    const target = tab.dataset.tab;
    document.querySelectorAll('.form-panel').forEach(p => p.classList.remove('active'));
    const formId = target === 'login' ? 'form-login'
      : target === 'register-parent' ? 'form-register-parent'
      : target === 'change-password' ? 'form-change-password'
      : target === 'authenticator' ? 'form-authenticator'
      : 'form-register';
    document.getElementById(formId)?.classList.add('active');
  });
});

// ---------- Registration Multi-step ----------
document.querySelectorAll('.next-step').forEach(btn => {
  btn.addEventListener('click', () => {
    const next = btn.dataset.next;
    // simple validation
    if (next === '2') {
      if (!document.getElementById('reg-fullname').value || !document.getElementById('reg-dob').value || !document.getElementById('reg-sex').value) {
        alert('Please fill all fields in this step');
        return;
      }
    }
    if (next === '3') {
      if (!document.getElementById('reg-school').value || !document.getElementById('reg-class').value) {
        alert('Please fill school details');
        return;
      }
    }
    document.querySelectorAll('.reg-step').forEach(s => s.classList.remove('active'));
    document.querySelector(`.reg-step[data-step="${next}"]`).classList.add('active');
    document.querySelectorAll('.step-dot').forEach(d => {
      d.classList.toggle('active', d.dataset.step === next);
    });
  });
});

document.querySelectorAll('.prev-step').forEach(btn => {
  btn.addEventListener('click', () => {
    const prev = btn.dataset.prev;
    document.querySelectorAll('.reg-step').forEach(s => s.classList.remove('active'));
    document.querySelector(`.reg-step[data-step="${prev}"]`).classList.add('active');
    document.querySelectorAll('.step-dot').forEach(d => {
      d.classList.toggle('active', d.dataset.step === prev);
    });
  });
});

// Auto age
document.getElementById('reg-dob')?.addEventListener('change', (e) => {
  document.getElementById('reg-age').value = calcAge(e.target.value) || '—';
});

// Try to detect country (simple)
async function detectLocation() {
  try {
    const res = await fetch('https://ipapi.co/json/');
    const data = await res.json();
    if (data.country_name) document.getElementById('reg-country').value = data.country_name;
    if (data.region) document.getElementById('reg-state').value = data.region;
  } catch (e) {
    document.getElementById('reg-country').placeholder = 'Enter country';
  }
}
detectLocation();

// ---------- Register Submit ----------
document.getElementById('form-register')?.addEventListener('submit', async (e) => {
  e.preventDefault();
  const fullName = document.getElementById('reg-fullname').value.trim();
  const dob = document.getElementById('reg-dob').value;
  const age = calcAge(dob);
  const sex = document.getElementById('reg-sex').value;
  const school = document.getElementById('reg-school').value.trim();
  const klass = document.getElementById('reg-class').value.trim();
  const country = document.getElementById('reg-country').value.trim() || 'Unknown';
  const state = document.getElementById('reg-state').value.trim() || 'Unknown';
  const username = document.getElementById('reg-username').value.trim().toLowerCase();
  const password = document.getElementById('reg-password').value;
  const password2 = document.getElementById('reg-password2').value;

  if (password !== password2) {
    alert('Passwords do not match');
    return;
  }
  if (password.length < 8) { alert('Password must be at least 8 characters for secure multi-device access.'); return; }

  // Check referral from URL
  const params = new URLSearchParams(window.location.search);
  const referredBy = params.get('ref') || null;

  const uniqueCode = generateKidCode();
  const privacyAccepted = !!document.getElementById('reg-privacy')?.checked;
  const parentalConsent = !!document.getElementById('reg-parental-consent')?.checked;
  if (!privacyAccepted || !parentalConsent) {
    alert('Please accept the Privacy Policy and provide parental consent to create a child account.');
    return;
  }

  try {
    const response = await fetch('/api/auth/register', { method:'POST', headers:{'Content-Type':'application/json'}, body:JSON.stringify({ role:'kid', fullName, username, password, dob, age, sex, school, class:klass, country, state, referredBy, uniqueCode, privacyAccepted, parentalConsent }) });
    const result = await response.json();
    if (!response.ok) { alert(result.error || 'Child registration failed'); return; }
    localStorage.setItem('sevenk_jwt', result.token);
    DB.users.push(result.user); DB.currentUser = result.user;
    await syncFamilyFromServer();
    const codeEl = document.getElementById('success-unique-code'); if (codeEl) codeEl.textContent = result.user.uniqueCode || uniqueCode;
    document.getElementById('form-register').reset(); document.getElementById('reg-age').value = '';
    document.querySelectorAll('.reg-step').forEach(x => x.classList.remove('active'));
    document.querySelector('.reg-step[data-step="1"]').classList.add('active');
    document.querySelectorAll('.step-dot').forEach(x => x.classList.toggle('active', x.dataset.step === '1'));
    showScreen('screen-success');
    return;
  } catch (err) { alert('Server connection required to create a multi-device child account.'); return; }

  const newUser = {
    id: 'u' + Date.now(),
    role: 'kid',
    fullName,
    dob,
    age,
    sex,
    school,
    class: klass,
    country,
    state,
    username,
    password,
    active: true,
    referredBy,
    uniqueCode,
    lastLocation: null,
    totalEarned: 0,
    potential: 0,
    expended: 0,
    balance: 0,
    location: getApproxLocation(),
    createdAt: new Date().toISOString()
  };

  DB.users.push(newUser);
  saveData(DB);

  // Show unique code on success screen
  const codeEl = document.getElementById('success-unique-code');
  if (codeEl) codeEl.textContent = uniqueCode;

  // Reset form
  document.getElementById('form-register').reset();
  document.getElementById('reg-age').value = '';
  document.querySelectorAll('.reg-step').forEach(s => s.classList.remove('active'));
  document.querySelector('.reg-step[data-step="1"]').classList.add('active');
  document.querySelectorAll('.step-dot').forEach(d => d.classList.toggle('active', d.dataset.step === '1'));

  showScreen('screen-success');
});

document.getElementById('btn-go-login')?.addEventListener('click', () => {
  showScreen('screen-landing');
  document.querySelector('.tab[data-tab="login"]').click();
});

// ---------- Login ----------
document.getElementById('form-login')?.addEventListener('submit', async (e) => {
  e.preventDefault();
  const username = document.getElementById('login-username').value.trim().toLowerCase();
  const password = document.getElementById('login-password').value;
  const role = document.getElementById('login-role').value;
  // Production login is server-first so the same account works on every device.
  let server = await apiLogin(username, password, role);
  const loginErr = document.getElementById('login-error-msg');
  if (loginErr) { loginErr.textContent = ''; loginErr.classList.remove('visible'); }
  if (server?.authError) {
    const msg = server.error || 'Wrong username or password. Please try again.';
    if (loginErr) { loginErr.textContent = msg; loginErr.classList.add('visible'); }
    alert(msg);
    return;
  }
  // Kid single-device: wait for approval on the already-logged-in device
  if (server?.needsDeviceApproval && server.pendingRequestId) {
    alert(server.message || 'Waiting for approval on the other device…');
    server = await waitForDeviceApproval(server.pendingRequestId, username, password, role);
    if (server?.authError) { alert(server.error || 'Sign-in was not approved.'); return; }
  }
  if (server?.user) {
    DB.currentUser = server.user;
    const idx = DB.users.findIndex(u => u.id === server.user.id);
    if (idx >= 0) DB.users[idx] = server.user; else DB.users.push(server.user);
    try { localStorage.setItem('sevenk_user_hint', JSON.stringify({ id: server.user.id, role: server.user.role, fullName: server.user.fullName || server.user.username, username: server.user.username })); } catch (_) {}
    // Prefer multi-page dashboards for a smoother experience (skip heavy in-SPA sync before navigation)
    const home = server.user.role === 'parent' ? '/parent/' : (server.user.role === 'admin' ? '/admin/' : '/kid/');
    if (!window.SEVENK_ENTRY) {
      window.location.replace(home);
      return;
    }
    await syncFamilyFromServer();
    DB.currentUser = DB.users.find(u => u.id === server.user.id) || server.user;
    saveData(DB);
    if (role === 'kid') {
      renderKidDashboard();
      showScreen('screen-kid');
      if (typeof startKidSessionWatch === 'function') startKidSessionWatch();
    }
    else if (role === 'parent') { renderParentDashboard(); showScreen('screen-parent'); }
    else { renderAdminDashboard(); showScreen('screen-admin'); }
    if (server.mustChangePassword) alert('Please change the default administrator password from Account settings.');
    if (server.premiumCongrats) { (typeof showPremiumCongrats==='function'?showPremiumCongrats:alert)(server.premiumCongrats); }
    try { if (typeof runAccessGate === 'function') runAccessGate(); } catch (_) {}
    return;
  }
  // Offline/local fallback for existing local-only installations.
  const user = DB.users.find(u => u.username === username && u.password === password && u.role === role);
  if (!user || user.active === false) { alert('Unable to sign in. Check your email/username, password and role, or connect to the internet.'); return; }
  DB.currentUser = user; saveData(DB);
  if (role === 'kid') { renderKidDashboard(); showScreen('screen-kid'); if (typeof startKidSessionWatch === 'function') startKidSessionWatch(); }
  else if (role === 'parent') { renderParentDashboard(); showScreen('screen-parent'); }
  else { renderAdminDashboard(); showScreen('screen-admin'); }
});

// ---------- Logout ----------
['btn-kid-logout', 'btn-parent-logout', 'btn-admin-logout'].forEach(id => {
  document.getElementById(id)?.addEventListener('click', async () => {
    const token = localStorage.getItem('sevenk_jwt');
    if (token) {
      try {
        await fetch((window.API_BASE || '') + '/api/auth/logout', {
          method: 'POST',
          headers: { Authorization: 'Bearer ' + token }
        });
      } catch (_) {}
    }
    if (typeof stopKidSessionWatch === 'function') stopKidSessionWatch();
    DB.currentUser = null;
    localStorage.removeItem('sevenk_jwt');
    localStorage.removeItem('sevenk_user_hint');
    try { saveData(DB); } catch (_) {}
    // Multi-page: go to lightweight login; SPA fallback stays on landing
    if (window.SEVENK_ENTRY) {
      window.location.replace('/login.html');
    } else {
      showScreen('screen-landing');
    }
  });
});

// ---------- Dashboard Tabs ----------
document.querySelectorAll('.dash-tab').forEach(tab => {
  tab.addEventListener('click', () => {
    const parent = tab.closest('.dashboard') || document;
    parent.querySelectorAll('.dash-tab').forEach(t => t.classList.remove('active'));
    tab.classList.add('active');
    const panelId = 'panel-' + tab.dataset.panel;
    // Fully close every panel in this dashboard so no leftover section shows below
    parent.querySelectorAll('.panel').forEach(p => {
      p.classList.remove('active');
      p.style.display = '';
    });
    const panel = document.getElementById(panelId);
    if (panel) {
      panel.classList.add('active');
      panel.style.display = '';
    }
    // When leaving Books, hide all book sub-views so none spill under the new panel
    if (tab.dataset.panel !== 'books') {
      document.querySelectorAll('.books-view').forEach(v => v.classList.add('hidden'));
    }
    if (tab.dataset.panel === 'writings-p' && typeof renderParentWritings === 'function') renderParentWritings();
    if (tab.dataset.panel === 'write' && typeof renderWritings === 'function') renderWritings();
  });
});

// =====================================================
// KID DASHBOARD
// =====================================================
function renderKidDashboard() {
  const user = DB.currentUser;
  if (!user) return;

  document.getElementById('kid-greeting').textContent = `Hi, ${user.fullName.split(' ')[0]}!`;
  document.getElementById('kid-total').textContent = formatMoney(user.totalEarned);
  document.getElementById('kid-potential').textContent = formatMoney(user.potential);
  document.getElementById('kid-expended').textContent = formatMoney(user.expended);
  document.getElementById('kid-balance').textContent = formatMoney(user.balance);
  document.getElementById('withdraw-available').textContent = formatMoney(user.balance);

  // Kid must be linked to a parent (parents are the main authenticator / backend security)
  const isLinked = !!(user.parentId || (DB.users || []).some(p => p.role === 'parent' && (p.linkedKids || []).includes(user.id)));
  let linkBanner = document.getElementById('kid-link-parent-banner');
  if (!isLinked) {
    if (!linkBanner) {
      linkBanner = document.createElement('div');
      linkBanner.id = 'kid-link-parent-banner';
      linkBanner.style.cssText = 'background:#FEF3C7;border:1px solid #F59E0B;border-radius:12px;padding:0.9rem 1rem;margin:0.8rem 1rem;color:#92400E;font-weight:600';
      const main = document.querySelector('#screen-kid .dashboard') || document.getElementById('screen-kid');
      if (main) main.insertBefore(linkBanner, main.firstChild);
    }
    linkBanner.innerHTML = `⚠️ Your profile is not linked to a parent yet. Share your Unique Code <strong>${user.uniqueCode || '—'}</strong> with your parent so they can link you. Full features (rewards, writing scores, withdrawals) require a parent link.`;
    linkBanner.classList.remove('hidden');
  } else if (linkBanner) {
    linkBanner.classList.add('hidden');
  }

  // Referral link
  const link = `${window.location.origin}${window.location.pathname}?ref=${user.username}`;
  const refEl = document.getElementById('referral-link');
  if (refEl) refEl.value = link;

  renderCategoryFilters();
  renderActivitiesGrid('all');
  renderKidReports();
  renderKidWithdrawals();
}

function renderCategoryFilters() {
  const container = document.getElementById('category-filters');
  container.innerHTML = `<button class="cat-btn active" data-cat="all">All</button>`;
  CATEGORIES.forEach(cat => {
    const btn = document.createElement('button');
    btn.className = 'cat-btn';
    btn.dataset.cat = cat;
    btn.textContent = cat;
    container.appendChild(btn);
  });

  container.querySelectorAll('.cat-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      container.querySelectorAll('.cat-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      renderActivitiesGrid(btn.dataset.cat);
    });
  });
}

function renderActivitiesGrid(filterCat) {
  const grid = document.getElementById('activities-grid');
  const acts = DB.activities.filter(a => a.active && (filterCat === 'all' || a.category === filterCat));

  if (acts.length === 0) {
    grid.innerHTML = '<p style="color:var(--muted)">No activities in this category yet.</p>';
    return;
  }

  grid.innerHTML = acts.map(a => `
    <div class="activity-card">
      <span class="cat-badge">${a.category}</span>
      <h4>${a.title}</h4>
      <p>${a.desc || ''}</p>
      <div class="reward">${formatMoney(a.reward)}</div>
      <button class="btn btn-sm btn-primary" onclick="openReportModal('${a.id}')">I Did This</button>
    </div>
  `).join('');
}

// Report Modal
let currentReportActId = null;

function openReportModal(actId) {
  currentReportActId = actId;
  const act = DB.activities.find(a => a.id === actId);
  document.getElementById('modal-act-title').textContent = act ? act.title : '';
  document.getElementById('report-note').value = '';
  document.getElementById('modal-report').classList.remove('hidden');
}

document.getElementById('btn-cancel-report')?.addEventListener('click', () => {
  document.getElementById('modal-report').classList.add('hidden');
});

document.getElementById('btn-submit-report')?.addEventListener('click', () => {
  const note = document.getElementById('report-note').value.trim();
  if (!note) {
    alert('Please write a short report / evidence');
    return;
  }
  const act = DB.activities.find(a => a.id === currentReportActId);
  if (!act) return;

  const report = {
    id: 'r' + Date.now(),
    activityId: act.id,
    activityTitle: act.title,
    category: act.category,
    reward: act.reward,
    kidId: DB.currentUser.id,
    kidName: DB.currentUser.fullName,
    note,
    status: 'pending',
    createdAt: new Date().toISOString()
  };

  DB.reports.push(report);

  // Increase potential
  const user = DB.users.find(u => u.id === DB.currentUser.id);
  if (user) {
    user.potential = (user.potential || 0) + act.reward;
    DB.currentUser = user;
  }

  saveData(DB);
  document.getElementById('modal-report').classList.add('hidden');
  renderKidDashboard();
  alert('Report submitted! Waiting for parent approval.');
});

function renderKidReports() {
  const list = document.getElementById('kid-reports-list');
  const myReports = DB.reports.filter(r => r.kidId === DB.currentUser.id).reverse();

  if (myReports.length === 0) {
    list.innerHTML = '<p style="color:var(--muted)">No reports submitted yet.</p>';
    return;
  }

  list.innerHTML = myReports.map(r => `
    <div class="report-item">
      <div class="meta">${new Date(r.createdAt).toLocaleString()} · ${r.category}</div>
      <strong>${r.activityTitle}</strong>
      <p style="margin-top:0.35rem;font-size:0.9rem">${r.note}</p>
      <div class="status ${r.status}">${r.status.toUpperCase()} · ${formatMoney(r.reward)}</div>
    </div>
  `).join('');
}

// Withdraw
document.getElementById('btn-request-withdraw')?.addEventListener('click', () => {
  const amount = Number(document.getElementById('withdraw-amount').value);
  const note = document.getElementById('withdraw-note').value.trim();
  const user = DB.currentUser;

  if (!amount || amount <= 0) {
    alert('Enter a valid amount');
    return;
  }
  if (amount > user.balance) {
    alert('You do not have enough balance');
    return;
  }

  const w = {
    id: 'w' + Date.now(),
    kidId: user.id,
    kidName: user.fullName,
    amount,
    note,
    status: 'pending',
    createdAt: new Date().toISOString()
  };
  DB.withdrawals.push(w);
  saveData(DB);
  document.getElementById('withdraw-amount').value = '';
  document.getElementById('withdraw-note').value = '';
  renderKidWithdrawals();
  alert('Withdrawal request sent to parent!');
});

function renderKidWithdrawals() {
  const list = document.getElementById('kid-withdrawals-list');
  const mine = DB.withdrawals.filter(w => w.kidId === DB.currentUser.id).reverse();
  if (mine.length === 0) {
    list.innerHTML = '<p style="color:var(--muted)">No withdrawal requests yet.</p>';
    return;
  }
  list.innerHTML = mine.map(w => `
    <div class="report-item">
      <div class="meta">${new Date(w.createdAt).toLocaleString()}</div>
      <strong>${formatMoney(w.amount)}</strong>
      <p style="font-size:0.9rem">${w.note || '—'}</p>
      <div class="status ${w.status}">${w.status.toUpperCase()}</div>
    </div>
  `).join('');
}

// Copy referral
document.getElementById('btn-copy-referral')?.addEventListener('click', () => {
  const input = document.getElementById('referral-link');
  input.select();
  document.execCommand('copy');
  alert('Referral link copied!');
});

// Suggest activity (kid)
document.getElementById('btn-add-activity-kid')?.addEventListener('click', () => {
  const sel = document.getElementById('suggest-category');
  sel.innerHTML = CATEGORIES.map(c => `<option value="${c}">${c}</option>`).join('');
  document.getElementById('modal-suggest').classList.remove('hidden');
});

document.getElementById('btn-cancel-suggest')?.addEventListener('click', () => {
  document.getElementById('modal-suggest').classList.add('hidden');
});

document.getElementById('btn-submit-suggest')?.addEventListener('click', () => {
  const title = document.getElementById('suggest-title').value.trim();
  const desc = document.getElementById('suggest-desc').value.trim();
  const category = document.getElementById('suggest-category').value;
  const note = (document.getElementById('suggest-note')?.value || '').trim();
  // Kids cannot set rewards — parent sets amount later
  const reward = 0;

  if (!title) {
    alert('Enter a title');
    return;
  }

  const act = {
    id: 'sugg' + Date.now(),
    category,
    title,
    desc: desc + (note ? ' (Kid note: ' + note + ')' : ''),
    reward,
    active: false, // inactive until parent sets reward & activates
    needsReward: true,
    suggestedBy: DB.currentUser?.id
  };
  DB.activities.push(act);
  saveData(DB);
  document.getElementById('modal-suggest').classList.add('hidden');
  document.getElementById('suggest-title').value = '';
  document.getElementById('suggest-desc').value = '';
  if (document.getElementById('suggest-note')) document.getElementById('suggest-note').value = '';
  renderKidDashboard();
  alert('Activity suggested! A parent will set the reward amount and activate it.');
});

// =====================================================
// PARENT DASHBOARD
// =====================================================
function renderParentDashboard() {
  document.getElementById('parent-greeting').textContent = DB.currentUser.fullName || 'Parent';

  // Populate category selects
  const selects = ['new-act-category', 'admin-act-category', 'suggest-category'];
  selects.forEach(id => {
    const el = document.getElementById(id);
    if (el) el.innerHTML = CATEGORIES.map(c => `<option value="${c}">${c}</option>`).join('');
  });

  renderParentPending();
  renderParentKids();
  renderParentRewardsEditor();
  renderParentWithdrawals();
  if (typeof renderParentWritings === 'function') renderParentWritings();
}

function renderParentPending() {
  const list = document.getElementById('parent-pending-list');
  const pending = DB.reports.filter(r => r.status === 'pending').reverse();

  if (pending.length === 0) {
    list.innerHTML = '<p style="color:var(--muted)">No pending reports. Great job kids!</p>';
    return;
  }

  list.innerHTML = pending.map(r => `
    <div class="report-item">
      <div class="meta">${r.kidName} · ${new Date(r.createdAt).toLocaleString()} · ${r.category}</div>
      <strong>${r.activityTitle}</strong> – ${formatMoney(r.reward)}
      <p style="margin-top:0.35rem;font-size:0.9rem">${r.note}</p>
      <div class="report-actions">
        <button class="btn btn-sm btn-success" onclick="approveReport('${r.id}')">Approve</button>
        <button class="btn btn-sm btn-danger" onclick="rejectReport('${r.id}')">Reject</button>
      </div>
    </div>
  `).join('');
}

function approveReport(reportId) {
  const report = DB.reports.find(r => r.id === reportId);
  if (!report || report.status !== 'pending') return;

  report.status = 'approved';
  report.approvedAt = new Date().toISOString();

  const kid = DB.users.find(u => u.id === report.kidId);
  if (kid) {
    kid.totalEarned = (kid.totalEarned || 0) + report.reward;
    kid.balance = (kid.balance || 0) + report.reward;
    kid.potential = Math.max(0, (kid.potential || 0) - report.reward);
  }

  saveData(DB);
  renderParentPending();
  alert('Approved! Reward added to kid’s balance.');
}

function rejectReport(reportId) {
  const report = DB.reports.find(r => r.id === reportId);
  if (!report || report.status !== 'pending') return;

  report.status = 'rejected';
  const kid = DB.users.find(u => u.id === report.kidId);
  if (kid) {
    kid.potential = Math.max(0, (kid.potential || 0) - report.reward);
  }
  // Restore activity to the spinning disc (clear cooldown / missing pie)
  try {
    if (typeof DB.activityCooldowns === 'object' && report.kidId && report.activityId) {
      const key = report.kidId + '::' + report.activityId;
      delete DB.activityCooldowns[key];
    }
  } catch (_) {}
  saveData(DB);
  renderParentPending();
  if (typeof renderActivitiesGrid === 'function') renderActivitiesGrid('all');
  alert('Report rejected. Activity is back on the kid’s wheel.');
}


function getLinkedKidsForParent(parent) {
  parent = parent || DB.currentUser;
  if (!parent || parent.role !== 'parent') return [];
  const linkedIds = new Set((parent.linkedKids || []).map(String));
  const kids = (DB.users || []).filter(u => {
    if (!u || u.role !== 'kid' || u.active === false) return false;
    if (linkedIds.has(String(u.id))) return true;
    if (String(u.parentId || '') === String(parent.id)) return true;
    return false;
  });
  // Also ensure parent.linkedKids includes parentId-linked kids for consistency
  kids.forEach(k => {
    if (!Array.isArray(parent.linkedKids)) parent.linkedKids = [];
    if (!parent.linkedKids.map(String).includes(String(k.id))) parent.linkedKids.push(k.id);
  });
  return kids;
}

function fillParentKidPasswordSelect() {
  const sel = document.getElementById('parent-kid-password-select');
  if (!sel) return;
  const kids = getLinkedKidsForParent(DB.currentUser);
  const prev = sel.value;
  if (!kids.length) {
    sel.innerHTML = '<option value="">No linked children found — link a kid first</option>';
    return;
  }
  sel.innerHTML = '<option value="">— Select child —</option>' + kids.map(k =>
    '<option value="' + String(k.id).replace(/"/g, '&quot;') + '">' +
    (k.fullName || k.username || 'Child') +
    (k.uniqueCode || k.unique_code ? ' (' + (k.uniqueCode || k.unique_code) + ')' : '') +
    '</option>'
  ).join('');
  if (prev && kids.some(k => String(k.id) === String(prev))) sel.value = prev;
}

function renderParentKids() {
  const list = document.getElementById('parent-kids-list');
  if (!list) return;
  const parent = DB.currentUser;
  if (!parent) return;
  // Ensure linkedKids exists
  if (!Array.isArray(parent.linkedKids)) parent.linkedKids = [];

  const kids = getLinkedKidsForParent(parent);
  try { fillParentKidPasswordSelect(); } catch (_) {}

  if (kids.length === 0) {
    list.innerHTML = '<p style="color:var(--muted)">No kids linked yet. Use the Unique Code above to link your child.</p>';
    return;
  }

  list.innerHTML = kids.map(k => {
    let locHtml = '<p class="loc-info">Location not shared yet</p>';
    if (k.lastLocation && k.lastLocation.lat) {
      const loc = k.lastLocation;
      const time = loc.timestamp ? new Date(loc.timestamp).toLocaleString() : 'Unknown';
      const ageMs = loc.timestamp ? (Date.now() - new Date(loc.timestamp).getTime()) : Infinity;
      const freshness = ageMs < 30 * 60 * 1000 ? 'loc-fresh' : 'loc-stale';
      const mapsUrl = `https://www.google.com/maps?q=${loc.lat},${loc.lng}`;
      locHtml = `
        <p class="loc-info ${freshness}">📍 Last seen: ${time}</p>
        <p class="loc-info">Lat: ${loc.lat.toFixed(5)}, Lng: ${loc.lng.toFixed(5)} (±${Math.round(loc.accuracy || 0)}m)</p>
        <a class="loc-map-link" href="${mapsUrl}" target="_blank" rel="noopener">Open in Google Maps →</a>
      `;
    }
    return `
    <div class="kid-location-card">
      <h4>${k.fullName} <small style="color:var(--muted);font-weight:500">(${k.age} yrs) · Code: ${k.uniqueCode || '—'}</small></h4>
      <p>${k.school || ''} · ${k.class || ''} · ${k.country || ''}</p>
      <p>Balance: <strong>${formatMoney(k.balance)}</strong> · Total Earned: ${formatMoney(k.totalEarned)}</p>
      <div style="margin-top:0.6rem;padding-top:0.6rem;border-top:1px solid var(--border)">
        <strong>Device Location</strong>
        ${locHtml}
      </div>
    </div>`;
  }).join('');
}

// Link kid by unique code
async function linkKidByCode(code) {
  code = (code || '').trim().toUpperCase();
  const status = document.getElementById('link-kid-status');
  if (!code) {
    if (status) status.textContent = 'Please enter a code.';
    return;
  }
  const parent = DB.currentUser;
  if (!parent || parent.role !== 'parent') {
    if (status) status.textContent = 'You must be logged in as a parent.';
    return;
  }
  if (!Array.isArray(parent.linkedKids)) parent.linkedKids = [];

  const token = localStorage.getItem('sevenk_jwt');
  const norm = (c) => String(c || '').trim().toUpperCase().replace(/^KID[-_\s]*/, '');
  if (token) {
    try {
      const response = await fetch('/api/parent/link-kid', { method:'POST', headers:{'Content-Type':'application/json', Authorization:'Bearer '+token}, body:JSON.stringify({ code }) });
      const result = await response.json();
      if (!response.ok) { if (status) status.textContent = result.error || 'Could not link this child.'; /* fall through to local */ }
      else {
        await syncFamilyFromServer();
        if (status) status.textContent = 'Successfully linked ' + (result.kid && result.kid.fullName ? result.kid.fullName : 'child') + '!';
        document.getElementById('link-kid-code').value = '';
        renderParentKids(); renderParentDashboard();
        return;
      }
    } catch (_) { /* local fallback below */ }
  }
  const kid = DB.users.find(u => u.role === 'kid' && norm(u.uniqueCode || u.unique_code) === norm(code));
  if (!kid) {
    if (status) status.textContent = 'No kid found with that code. Check and try again.';
    return;
  }
  if (parent.linkedKids.includes(kid.id)) {
    if (status) status.textContent = kid.fullName + ' is already linked.';
    return;
  }
  parent.linkedKids.push(kid.id);
  // also store parentId on kid for convenience
  kid.parentId = parent.id;
  saveData(DB);
  if (status) status.textContent = 'Successfully linked ' + kid.fullName + '!';
  document.getElementById('link-kid-code').value = '';
  renderParentKids();
}

function renderParentWithdrawals() {
  const list = document.getElementById('parent-withdrawals-list');
  const pending = DB.withdrawals.filter(w => w.status === 'pending').reverse();

  if (pending.length === 0) {
    list.innerHTML = '<p style="color:var(--muted)">No pending withdrawal requests.</p>';
    return;
  }

  list.innerHTML = pending.map(w => `
    <div class="report-item">
      <div class="meta">${w.kidName} · ${new Date(w.createdAt).toLocaleString()}</div>
      <strong>Request: ${formatMoney(w.amount)}</strong>
      <p style="font-size:0.9rem">${w.note || 'No note'}</p>
      <div class="report-actions">
        <button class="btn btn-sm btn-success" onclick="approveWithdrawal('${w.id}')">Approve & Pay</button>
        <button class="btn btn-sm btn-danger" onclick="rejectWithdrawal('${w.id}')">Reject</button>
      </div>
    </div>
  `).join('');
}

function approveWithdrawal(wId) {
  const w = DB.withdrawals.find(x => x.id === wId);
  if (!w || w.status !== 'pending') return;

  const kid = DB.users.find(u => u.id === w.kidId);
  if (!kid || kid.balance < w.amount) {
    alert('Kid does not have enough balance');
    return;
  }

  w.status = 'approved';
  kid.balance -= w.amount;
  kid.expended = (kid.expended || 0) + w.amount;

  saveData(DB);
  renderParentWithdrawals();
  alert('Withdrawal approved. Balance updated.');
}

function rejectWithdrawal(wId) {
  const w = DB.withdrawals.find(x => x.id === wId);
  if (!w) return;
  w.status = 'rejected';
  saveData(DB);
  renderParentWithdrawals();
  alert('Withdrawal rejected.');
}

// Parent add activity
document.getElementById('form-add-activity')?.addEventListener('submit', (e) => {
  e.preventDefault();
  const category = document.getElementById('new-act-category').value;
  const title = document.getElementById('new-act-title').value.trim();
  const desc = document.getElementById('new-act-desc').value.trim();
  const reward = Number(document.getElementById('new-act-reward').value) || 50;

  if (!title) return;

  DB.activities.push({
    id: 'p' + Date.now(),
    category,
    title,
    desc,
    reward,
    active: true,
    createdBy: 'parent'
  });
  saveData(DB);
  e.target.reset();
  alert('Activity added successfully!');
});

// =====================================================
// ADMIN DASHBOARD
// =====================================================
function renderAdminDashboard() {
  try { loadAdminBooksFromServer(); } catch (_) {}

  // Populate category
  const sel = document.getElementById('admin-act-category');
  if (sel) sel.innerHTML = CATEGORIES.map(c => `<option value="${c}">${c}</option>`).join('');

  renderAdminUsers();
  renderAdminActivities();
  renderAdminProgress();
  const welcomeInput = document.getElementById('welcome-video-url');
  if (welcomeInput) welcomeInput.value = DB.welcomeVideoUrl || DEFAULT_WELCOME_YT;
}

async function loadAdminUsersFromServer() {
  const token = localStorage.getItem('sevenk_jwt') || localStorage.getItem('7k_token');
  if (!token) return null;
  try {
    const res = await fetch('/api/admin/users-presence', {
      headers: { Authorization: 'Bearer ' + token, 'Cache-Control': 'no-cache' }
    });
    if (!res.ok) return null;
    const data = await res.json().catch(() => ({}));
    return data;
  } catch (e) {
    console.warn('users-presence', e);
    return null;
  }
}

function presenceBadge(online, lastSeenAt) {
  if (online) {
    return '<span style="display:inline-block;padding:0.12rem 0.45rem;border-radius:999px;background:#dcfce7;color:#166534;font-size:0.75rem;font-weight:700;margin-left:0.35rem">● Online</span>';
  }
  let when = '';
  if (lastSeenAt) {
    try {
      const d = new Date(lastSeenAt);
      if (!isNaN(d.getTime())) when = ' · last seen ' + d.toLocaleString();
    } catch (_) {}
  }
  return '<span style="display:inline-block;padding:0.12rem 0.45rem;border-radius:999px;background:#f1f5f9;color:#64748b;font-size:0.75rem;font-weight:700;margin-left:0.35rem">○ Offline' + when + '</span>';
}

async function renderAdminUsers() {
  const list = document.getElementById('admin-users-list');
  if (!list) return;

  // Always try live server presence first so online users are visible
  const presence = await loadAdminUsersFromServer();
  const presenceById = {};
  if (presence && Array.isArray(presence.users)) {
    presence.users.forEach(u => { presenceById[String(u.id)] = u; });
    // Merge presence users into DB.users so local admin views are not empty
    DB.users = DB.users || [];
    presence.users.forEach(pu => {
      const idx = DB.users.findIndex(x => String(x.id) === String(pu.id));
      if (idx >= 0) {
        DB.users[idx] = Object.assign({}, DB.users[idx], {
          fullName: pu.fullName || DB.users[idx].fullName,
          username: pu.username || DB.users[idx].username,
          email: pu.email || DB.users[idx].email,
          role: pu.role || DB.users[idx].role,
          uniqueCode: pu.uniqueCode || DB.users[idx].uniqueCode,
          lastSeenAt: pu.lastSeenAt || DB.users[idx].lastSeenAt,
          lastSeenIp: pu.lastSeenIp || DB.users[idx].lastSeenIp,
          _online: !!pu.online
        });
      } else {
        DB.users.push({
          id: pu.id,
          role: pu.role,
          fullName: pu.fullName,
          username: pu.username,
          email: pu.email,
          uniqueCode: pu.uniqueCode,
          active: true,
          lastSeenAt: pu.lastSeenAt,
          lastSeenIp: pu.lastSeenIp,
          _online: !!pu.online,
          linkedKids: []
        });
      }
    });
  }

  // Also pull full family snapshot for linkedKids / parent links
  try { await syncFamilyFromServer(); } catch (_) {}

  const users = (DB.users || []).filter(u => u && u.role !== 'admin');
  const onlineCount = users.filter(u => u._online || (presenceById[String(u.id)] && presenceById[String(u.id)].online)).length;

  if (users.length === 0) {
    list.innerHTML = '<p style="color:var(--muted)">No users yet. When parents and kids register and sign in, they appear here with Online/Offline status.</p>';
    return;
  }

  const parents = users.filter(u => u.role === 'parent');
  const kids = users.filter(u => u.role === 'kid');
  const linkedKidIds = new Set();
  const requests = DB.familyRequests || [];

  function kidUsage(kid) {
    const reports = (DB.reports || []).filter(r => r.kidId === kid.id);
    const drawings = (DB.drawings || []).filter(d => d.userId === kid.id).length;
    const writings = (DB.writings || []).filter(w => w.userId === kid.id).length;
    const logins = kid.loginCount || reports.length + drawings + writings;
    return { reports: reports.length, drawings, writings, activityScore: logins };
  }
  function isOnline(u) {
    if (u && u._online) return true;
    const p = presenceById[String(u && u.id)];
    return !!(p && p.online);
  }
  function lastSeen(u) {
    const p = presenceById[String(u && u.id)];
    return (p && p.lastSeenAt) || u.lastSeenAt || u.lastLoginAt || null;
  }

  let html = '<div style="margin-bottom:0.85rem;padding:0.65rem 0.85rem;background:#f0fdf4;border:1px solid #bbf7d0;border-radius:12px">' +
    '<strong>' + onlineCount + '</strong> user(s) online now · <strong>' + users.length + '</strong> total (parents + kids)' +
    ' <button type="button" class="btn btn-sm btn-secondary" id="btn-admin-refresh-users" style="margin-left:0.5rem">Refresh</button>' +
    '</div>';

  parents.forEach(p => {
    const linked = kids.filter(k =>
      String(k.parentId || '') === String(p.id) ||
      (p.linkedKids || []).map(String).includes(String(k.id)) ||
      String(k.linkedParentId || '') === String(p.id)
    );
    linked.forEach(k => linkedKidIds.add(k.id));
    const famReqs = requests.filter(r => r.parentId === p.id || linked.some(k => k.id === r.kidId));
    html += `<div class="family-group">
      <h4>👨‍👩‍👧‍👦 Family of ${p.fullName || p.username || 'Parent'} <small>(@${p.username || ''})</small>${presenceBadge(isOnline(p), lastSeen(p))}</h4>
      <p>Parent · ${p.country || ''} · ${p.active !== false ? 'Active' : 'Deactivated'}${p.email ? ' · ' + p.email : ''}</p>
      <div class="family-kids">
        ${linked.length ? linked.map(k => {
          const u = kidUsage(k);
          return `<div class="family-kid-chip">
            <strong>${k.fullName || k.username}</strong> (${k.age || '—'} yrs)${presenceBadge(isOnline(k), lastSeen(k))}
            <br>Uses: ~${u.activityScore} actions · Reports ${u.reports} · Draw ${u.drawings} · Write ${u.writings}
            <br><button class="btn btn-sm ${k.active !== false ? 'btn-danger' : 'btn-success'}" onclick="toggleUserActive('${String(k.id).replace(/'/g, "\\'")}')">${k.active !== false ? 'Deactivate' : 'Reactivate'}</button>
          </div>`;
        }).join('') : '<span style="color:var(--muted)">No kids linked yet</span>'}
      </div>
      <div class="family-requests">
        <strong>Support / requests from this family</strong>
        <ul>${famReqs.length ? famReqs.map(r => `<li>${r.type || 'Request'}: ${r.message || r.title || ''} <em>(${r.status || 'pending'})</em></li>`).join('') : '<li>No open requests</li>'}</ul>
      </div>
    </div>`;
  });

  const orphans = kids.filter(k => !linkedKidIds.has(k.id));
  if (orphans.length) {
    html += `<div class="family-group"><h4>Kids not yet in a family group</h4><div class="family-kids">`;
    orphans.forEach(k => {
      const u = kidUsage(k);
      html += `<div class="family-kid-chip"><strong>${k.fullName || k.username}</strong> · uses ~${u.activityScore}${presenceBadge(isOnline(k), lastSeen(k))}
        <br><button class="btn btn-sm ${k.active !== false ? 'btn-danger' : 'btn-success'}" onclick="toggleUserActive('${String(k.id).replace(/'/g, "\\'")}')">${k.active !== false ? 'Deactivate' : 'Reactivate'}</button></div>`;
    });
    html += `</div></div>`;
  }

  list.innerHTML = html || '<p style="color:var(--muted)">No users yet.</p>';
  document.getElementById('btn-admin-refresh-users')?.addEventListener('click', () => renderAdminUsers());
}

// Presence ping so "Online" status stays accurate for signed-in users
(function setupPresencePing() {
  let timer = null;
  async function ping() {
    const token = localStorage.getItem('sevenk_jwt') || localStorage.getItem('7k_token');
    if (!token) return;
    try {
      await fetch('/api/presence/ping', { method: 'POST', headers: { Authorization: 'Bearer ' + token } });
    } catch (_) {}
  }
  function start() {
    ping();
    if (timer) clearInterval(timer);
    timer = setInterval(ping, 60000);
  }
  document.addEventListener('visibilitychange', () => { if (!document.hidden) ping(); });
  window.addEventListener('focus', ping);
  setTimeout(start, 2000);
})();


function toggleUserActive(userId) {
  const user = DB.users.find(u => u.id === userId);
  if (!user) return;
  user.active = user.active === false ? true : false;
  saveData(DB);
  renderAdminUsers();
}

function renderAdminActivities() {
  const list = document.getElementById('admin-activities-list');
  if (!list) return;
  list.innerHTML = (DB.activities || []).map(a => `
    <div class="report-item">
      <div class="meta">${a.category}</div>
      <strong>${a.title}</strong> – ${formatMoney(a.reward)}
      <p style="font-size:0.85rem;color:var(--muted)">${a.desc || ''}</p>
      <span class="status ${a.active ? 'approved' : 'rejected'}">${a.active ? 'ACTIVE' : 'INACTIVE'}</span>
      <div style="margin-top:0.45rem;display:flex;gap:0.35rem;flex-wrap:wrap">
        <button type="button" class="btn btn-sm btn-secondary" data-toggle-act="${a.id}">${a.active ? 'Deactivate' : 'Activate'}</button>
        <button type="button" class="btn btn-sm" style="background:#fee2e2;color:#991b1b" data-del-act="${a.id}">Delete</button>
      </div>
    </div>
  `).join('') || '<p class="hint">No activities yet.</p>';
  list.querySelectorAll('[data-toggle-act]').forEach(btn => {
    btn.addEventListener('click', () => {
      const a = DB.activities.find(x => x.id === btn.dataset.toggleAct);
      if (!a) return;
      a.active = !a.active;
      saveData(DB);
      renderAdminActivities();
      if (typeof renderActivitiesGrid === 'function') renderActivitiesGrid('all');
    });
  });
  list.querySelectorAll('[data-del-act]').forEach(btn => {
    btn.addEventListener('click', () => {
      if (!confirm('Delete this activity permanently?')) return;
      DB.activities = DB.activities.filter(x => x.id !== btn.dataset.delAct);
      saveData(DB);
      renderAdminActivities();
      if (typeof renderActivitiesGrid === 'function') renderActivitiesGrid('all');
    });
  });
}

function renderAdminProgress() {
  const list = document.getElementById('admin-progress-list');
  const kids = DB.users.filter(u => u.role === 'kid');

  if (kids.length === 0) {
    list.innerHTML = '<p style="color:var(--muted)">No kids registered.</p>';
    return;
  }

  list.innerHTML = kids.map(k => {
    const reports = DB.reports.filter(r => r.kidId === k.id);
    const approved = reports.filter(r => r.status === 'approved').length;
    return `
      <div class="user-card">
        <div class="info">
          <h4>${k.fullName}</h4>
          <p>${k.school} · Class ${k.class}</p>
          <p>Reports: ${reports.length} total · ${approved} approved</p>
          <p>Balance: ${formatMoney(k.balance)} · Total Earned: ${formatMoney(k.totalEarned)}</p>
          <p style="font-size:0.8rem;color:var(--muted)">Approx location: ${k.location || 'Not available'}</p>
        </div>
        <span class="${k.active !== false ? 'badge-active' : 'badge-inactive'}">
          ${k.active !== false ? 'Active' : 'Deactivated'}
        </span>
      </div>
    `;
  }).join('');
}

// Admin add activity
document.getElementById('form-admin-add-activity')?.addEventListener('submit', (e) => {
  e.preventDefault();
  const category = document.getElementById('admin-act-category').value;
  const title = document.getElementById('admin-act-title').value.trim();
  const desc = document.getElementById('admin-act-desc').value.trim();
  const reward = Number(document.getElementById('admin-act-reward').value) || 50;

  if (!title) return;

  DB.activities.push({
    id: 'adm' + Date.now(),
    category,
    title,
    desc,
    reward,
    active: true,
    createdBy: 'admin'
  });
  saveData(DB);
  e.target.reset();
  renderAdminActivities();
  alert('Activity added globally!');
});

// ---------- Parent Registration helper (simple) ----------
// For demo, parents can be created by admin or we allow a quick way.
// Add a note in login that parents can use username "parent" / "parent123" after first creation.

// Auto-create a demo parent if none exists
(function seedParent() {
  if (!DB.users.find(u => u.role === 'parent')) {
    DB.users.push({
      id: 'parent1',
      role: 'parent',
      username: 'parent',
      password: 'parent123',
      fullName: 'Demo Parent',
      active: true,
      linkedKids: []
    });
    saveData(DB);
  } else {
    // ensure existing parent has linkedKids
    DB.users.forEach(u => {
      if (u.role === 'parent' && !Array.isArray(u.linkedKids)) {
        u.linkedKids = [];
      }
    });
    saveData(DB);
  }
})();

// ---------- Init ----------
console.log('7k Kid ready.');


// =====================================================
// BACKUP + CLOUD SYNC
// =====================================================

const FAMILY_CODE_KEY = 'sevenk_family_code';

function getFamilyCode() {
  return (localStorage.getItem(FAMILY_CODE_KEY) || '').toUpperCase().trim();
}

function setFamilyCode(code) {
  localStorage.setItem(FAMILY_CODE_KEY, code.toUpperCase().trim());
}

function generateFamilyCode() {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  let code = '7K-';
  for (let i = 0; i < 6; i++) code += chars[Math.floor(Math.random() * chars.length)];
  return code;
}

function buildBackupObject() {
  return {
    version: 3,
    app: '7k-kid',
    exportedAt: new Date().toISOString(),
    users: DB.users,
    activities: DB.activities,
    books: DB.books || [],
    questions: DB.questions || [],
    videos: DB.videos || [],
    videoLock: DB.videoLock || { locked: false, passcode: '' },
    reports: DB.reports,
    withdrawals: DB.withdrawals
  };
}

function applyBackupData(data) {
  if (!data.users || !Array.isArray(data.users)) {
    throw new Error('Invalid backup data');
  }
  DB.users = data.users;
  DB.activities = data.activities || DEFAULT_ACTIVITIES;
  DB.books = data.books || DEFAULT_BOOKS;
  DB.questions = data.questions || DEFAULT_QUESTIONS;
  DB.videos = data.videos || [];
  DB.videoLock = data.videoLock || { locked: false, passcode: '' };
  DB.reports = data.reports || [];
  DB.withdrawals = data.withdrawals || [];
  DB.currentUser = null;
  saveData(DB);
}

// ----- Local file export / import -----
function exportBackup() {
  const backup = buildBackupObject();
  const blob = new Blob([JSON.stringify(backup, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  const date = new Date().toISOString().slice(0, 10);
  a.href = url;
  a.download = `7k-kid-backup-${date}.json`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
  alert('Backup file downloaded! You can also put this file in Google Drive or WhatsApp.');
}

function importBackupFromFile(fileInput) {
  const file = fileInput.files[0];
  if (!file) {
    alert('Please choose a backup file first');
    return;
  }
  const reader = new FileReader();
  reader.onload = function (e) {
    try {
      const data = JSON.parse(e.target.result);
      if (!data.users || !Array.isArray(data.users)) {
        alert('This file does not look like a valid 7k Kid backup.');
        return;
      }
      if (!confirm('This will REPLACE all current data on this device with the backup.\n\nContinue?')) return;
      applyBackupData(data);
      alert('Backup restored successfully!\nPlease log in again.');
      showScreen('screen-landing');
    } catch (err) {
      console.error(err);
      alert('Could not read the file. Make sure it is a valid 7k Kid backup JSON.');
    }
  };
  reader.readAsText(file);
}

// ----- Cloud Sync using JSONBlob (free, no account needed) -----
// Data is stored under a public blob URL linked to the Family Code.
// We keep a mapping of familyCode → blobId in localStorage for convenience,
// and also store the blobId inside the cloud data itself.

async function cloudUpload(familyCode, statusEl) {
  if (!familyCode || familyCode.length < 5) {
    alert('Please enter or generate a Family Code first (at least 5 characters).');
    return;
  }
  setFamilyCode(familyCode);
  if (statusEl) statusEl.textContent = 'Uploading to cloud…';

  const backup = buildBackupObject();
  backup.familyCode = familyCode;

  try {
    // Create or update a JSONBlob
    // First try to find existing blobId for this family code
    const mapKey = 'sevenk_blob_' + familyCode;
    let blobId = localStorage.getItem(mapKey);

    let response;
    if (blobId) {
      // Update existing
      response = await fetch('https://jsonblob.com/api/jsonBlob/' + blobId, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
        body: JSON.stringify(backup)
      });
    } else {
      // Create new
      response = await fetch('https://jsonblob.com/api/jsonBlob', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
        body: JSON.stringify(backup)
      });
    }

    if (!response.ok) throw new Error('Cloud server returned ' + response.status);

    // jsonblob returns the location header with the new id
    const location = response.headers.get('Location') || response.headers.get('location');
    if (location) {
      const parts = location.split('/');
      blobId = parts[parts.length - 1];
      localStorage.setItem(mapKey, blobId);
    }

    localStorage.setItem('sevenk_last_cloud_code', familyCode);

    const cloudLink = blobId ? ('https://jsonblob.com/api/jsonBlob/' + blobId) : '';
    if (statusEl) statusEl.textContent = '✓ Uploaded at ' + new Date().toLocaleTimeString();

    let msg = 'Cloud upload successful!\n\nFamily Code: ' + familyCode;
    if (cloudLink) {
      msg += '\n\nCloud Link (share this with other phones):\n' + cloudLink;
      if (navigator.clipboard) {
        navigator.clipboard.writeText(cloudLink).catch(() => {});
      }
    }
    msg += '\n\nOn another phone: open Backup → paste the Family Code or the Cloud Link → Download from Cloud.';
    alert(msg);
  } catch (err) {
    console.error(err);
    if (statusEl) statusEl.textContent = 'Upload failed. Check internet connection.';
    alert('Could not upload to cloud. Please check your internet connection and try again.\n\nYou can still use the local file backup.');
  }
}

async function cloudDownload(familyCode, statusEl) {
  if (!familyCode || familyCode.length < 5) {
    alert('Please enter the Family Code that was used to upload the data.');
    return;
  }
  setFamilyCode(familyCode);
  if (statusEl) statusEl.textContent = 'Downloading from cloud…';

  try {
    const mapKey = 'sevenk_blob_' + familyCode;
    let blobId = localStorage.getItem(mapKey);

    // If this device never uploaded, we cannot know the blobId from the code alone
    // because jsonblob does not support searching by content.
    // Solution: we ask the user who uploaded to share the code, and we also
    // store a small helper in localStorage. For true first-time cross-device
    // we use a second approach: the uploader can copy a full Cloud Link.

    if (!blobId) {
      // Try to see if the user pasted a full jsonblob URL instead of just the code
      if (familyCode.includes('jsonblob.com')) {
        const parts = familyCode.split('/');
        blobId = parts[parts.length - 1];
      } else {
        // Fallback: ask for the Cloud Link that was shown after upload
        const link = prompt(
          'This phone has not uploaded under this Family Code yet.\n\n' +
          'Please paste the full Cloud Link that was shown on the phone that uploaded the data.\n' +
          '(It looks like: https://jsonblob.com/api/jsonBlob/xxxxx)'
        );
        if (!link) {
          if (statusEl) statusEl.textContent = '';
          return;
        }
        const parts = link.trim().split('/');
        blobId = parts[parts.length - 1];
        localStorage.setItem(mapKey, blobId);
      }
    }

    const response = await fetch('https://jsonblob.com/api/jsonBlob/' + blobId, {
      headers: { 'Accept': 'application/json' }
    });

    if (!response.ok) throw new Error('Cloud server returned ' + response.status);

    const data = await response.json();

    if (!data.users || !Array.isArray(data.users)) {
      throw new Error('Invalid data received from cloud');
    }

    if (!confirm('Download cloud data for Family Code "' + familyCode + '"?\n\nThis will REPLACE all current data on this device.')) {
      if (statusEl) statusEl.textContent = 'Cancelled';
      return;
    }

    applyBackupData(data);
    if (statusEl) statusEl.textContent = '✓ Restored from cloud at ' + new Date().toLocaleTimeString();
    alert('Cloud data restored successfully!\nPlease log in again.');
    showScreen('screen-landing');
  } catch (err) {
    console.error(err);
    if (statusEl) statusEl.textContent = 'Download failed.';
    alert('Could not download from cloud.\n\nMake sure:\n1. You have internet\n2. You used the same Family Code or Cloud Link that was used to upload\n3. The data was uploaded recently');
  }
}

// ----- Wire up all buttons -----
function initBackupUI() {
  // Local export
  document.getElementById('btn-export-parent')?.addEventListener('click', exportBackup);
  document.getElementById('btn-export-admin')?.addEventListener('click', exportBackup);

  // Local import triggers
  document.getElementById('btn-import-parent-trigger')?.addEventListener('click', () => {
    document.getElementById('import-file-parent').click();
  });
  document.getElementById('btn-import-admin-trigger')?.addEventListener('click', () => {
    document.getElementById('import-file-admin').click();
  });

  document.getElementById('import-file-parent')?.addEventListener('change', function () {
    importBackupFromFile(this);
  });
  document.getElementById('import-file-admin')?.addEventListener('change', function () {
    importBackupFromFile(this);
  });

  // Pre-fill family code if we have one
  const savedCode = getFamilyCode();
  const parentInput = document.getElementById('family-code-parent');
  const adminInput = document.getElementById('family-code-admin');
  if (parentInput && savedCode) parentInput.value = savedCode;
  if (adminInput && savedCode) adminInput.value = savedCode;

  // Cloud upload / download – Parent
  document.getElementById('btn-cloud-upload-parent')?.addEventListener('click', () => {
    let code = (document.getElementById('family-code-parent').value || '').trim().toUpperCase();
    if (!code) {
      code = generateFamilyCode();
      document.getElementById('family-code-parent').value = code;
    }
    cloudUpload(code, document.getElementById('cloud-status-parent'));
  });

  document.getElementById('btn-cloud-download-parent')?.addEventListener('click', () => {
    const code = (document.getElementById('family-code-parent').value || '').trim().toUpperCase();
    cloudDownload(code, document.getElementById('cloud-status-parent'));
  });

  // Cloud upload / download – Admin
  document.getElementById('btn-cloud-upload-admin')?.addEventListener('click', () => {
    let code = (document.getElementById('family-code-admin').value || '').trim().toUpperCase();
    if (!code) {
      code = generateFamilyCode();
      document.getElementById('family-code-admin').value = code;
    }
    cloudUpload(code, document.getElementById('cloud-status-admin'));
  });

  document.getElementById('btn-cloud-download-admin')?.addEventListener('click', () => {
    const code = (document.getElementById('family-code-admin').value || '').trim().toUpperCase();
    cloudDownload(code, document.getElementById('cloud-status-admin'));
  });
}

// Call after DOM is ready
initBackupUI();

// ---------- Init log ----------
console.log('7k Kid ready.');

// =====================================================
// PROFILE – Avatar + Theme
// =====================================================
const DEFAULT_AVATAR = 'data:image/svg+xml,' + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="120" height="120" viewBox="0 0 120 120"><rect fill="#DBEAFE" width="120" height="120" rx="60"/><circle cx="60" cy="48" r="22" fill="#93C5FD"/><ellipse cx="60" cy="95" rx="36" ry="28" fill="#93C5FD"/></svg>`);

function renderKidProfile() {
  const user = DB.currentUser;
  if (!user) return;

  const avatar = document.getElementById('profile-avatar');
  if (avatar) avatar.src = user.avatar || DEFAULT_AVATAR;

  const nameEl = document.getElementById('profile-name');
  if (nameEl) nameEl.textContent = user.fullName;
  const metaEl = document.getElementById('profile-meta');
  if (metaEl) metaEl.textContent =
    `${user.age || '—'} yrs · ${user.class || ''} · ${user.school || ''}`;

  // Unique code
  const codeEl = document.getElementById('kid-unique-code-display');
  if (codeEl) codeEl.textContent = user.uniqueCode || '—';

  // Theme
  const theme = user.theme || 'blue';
  applyKidTheme(theme);
  document.querySelectorAll('.theme-btn').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.theme === theme);
  });
}

function applyKidTheme(theme) {
  const screen = document.getElementById('screen-kid');
  if (!screen) return;
  // Strip previous theme-* classes then apply new one (hero themes use full-bleed backgrounds)
  screen.className = (screen.className || '')
    .split(/\s+/)
    .filter(c => c && c !== 'screen' && c !== 'active' && !c.startsWith('theme-'))
    .concat(['screen', 'active', 'theme-' + theme])
    .join(' ');
}

document.getElementById('avatar-input')?.addEventListener('change', (e) => {
  const file = e.target.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = () => {
    const user = DB.users.find(u => u.id === DB.currentUser.id);
    if (user) {
      user.avatar = reader.result; // base64
      DB.currentUser = user;
      saveData(DB);
      renderKidProfile();
      // also update greeting area if needed
    }
  };
  reader.readAsDataURL(file);
});

document.querySelectorAll('.theme-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    const theme = btn.dataset.theme;
    const user = DB.users.find(u => u.id === DB.currentUser.id);
    if (user) {
      user.theme = theme;
      DB.currentUser = user;
      saveData(DB);
      renderKidProfile();
    }
  });
});

// =====================================================
// LIBRARY + TEXT-TO-SPEECH
// =====================================================
let currentUtterance = null;

const LIBRARY_SUBJECTS = ['All', 'Story', 'Maths', 'Science', 'Biology', 'Geography', 'History', 'Astronomy', 'Computer Science', 'Character'];

function renderLibraryFilters() {
  const filters = document.getElementById('library-filters');
  if (!filters) return;
  const active = filters.querySelector('.cat-btn.active')?.dataset.subject || 'All';
  filters.innerHTML = LIBRARY_SUBJECTS.map(s =>
    `<button class="cat-btn ${s === active ? 'active' : ''}" data-subject="${s}">${s}</button>`
  ).join('');
  filters.querySelectorAll('.cat-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      filters.querySelectorAll('.cat-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      renderLibraryList(btn.dataset.subject);
    });
  });
}

function renderLibraryList(filterSubject = 'All') {
  const list = document.getElementById('library-list');
  if (!list) return;
  let books = DB.books || [];
  if (filterSubject && filterSubject !== 'All') {
    books = books.filter(b => (b.subject || 'Story') === filterSubject);
  }
  const selectedYear = document.getElementById('library-year')?.value || '';
  const selectedGrade = document.getElementById('library-grade')?.value || '';
  // British Key Stage filter (also accepts legacy numeric years mapped to KS)
  const yearToKs = (y) => {
    const n = Number(y);
    if (String(y).startsWith('KS')) return String(y);
    if (!n) return '';
    if (n <= 2) return 'KS1';
    if (n <= 6) return 'KS2';
    if (n <= 9) return 'KS3';
    return 'KS4';
  };
  if (selectedYear) {
    books = books.filter(b => {
      if (!b.year && !b.keyStage) return true;
      const ks = b.keyStage || yearToKs(b.year);
      return ks === selectedYear || String(b.year) === selectedYear;
    });
  }
  if (selectedGrade) books = books.filter(b => !b.grade || b.grade === selectedGrade || (selectedGrade === 'Higher' && b.grade === 'Advanced'));
  if (books.length === 0) {
    list.innerHTML = '<p style="color:var(--muted)">No books in this subject yet. Ask admin to add some.</p>';
    return;
  }
  list.innerHTML = books.map(b => {
    const ks = b.keyStage || yearToKs(b.year) || 'All stages';
    return `
    <div class="activity-card">
      <span class="cat-badge">${b.subject || 'Story'}</span>
      <span class="grade-chip">${ks} · ${b.grade || 'All levels'}</span>
      <h4>${b.title}</h4>
      <p>${b.author || 'Unknown author'}</p>
      <button class="btn btn-sm btn-primary" onclick="openBook('${b.id}')">📖 Read</button>
    </div>
  `;
  }).join('');
}

function renderLibrary() {
  renderLibraryFilters();
  const active = document.querySelector('#library-filters .cat-btn.active')?.dataset.subject || 'All';
  renderLibraryList(active);
}
document.getElementById('library-year')?.addEventListener('change', () => renderLibrary());
document.getElementById('library-grade')?.addEventListener('change', () => renderLibrary());
async function refreshSharedLibrary() {
  const token = localStorage.getItem('sevenk_jwt');
  if (!token) return renderLibrary();
  try {
    const response = await fetch('/api/library', { headers: { Authorization: 'Bearer ' + token, 'Cache-Control': 'no-cache' } });
    const data = await response.json();
    if (!response.ok) throw new Error(data.error || 'Could not load shared books');
    DB.books = Array.isArray(data.books) ? data.books : [];
    localStorage.setItem(STORAGE_KEY, JSON.stringify(DB));
  } catch (error) { console.warn('Shared library refresh failed:', error); }
  renderLibrary();
}

// Reading session state for pause/resume + progress
window._readingSession = {
  bookId: null,
  fullText: '',
  charIndex: 0,
  paused: false,
  speaking: false
};

function getUserReadingProgress(bookId) {
  if (!DB.currentUser) return { percent: 0, charIndex: 0 };
  const key = DB.currentUser.id;
  const entry = (DB.readingProgress || {})[key]?.[bookId];
  return entry || { percent: 0, charIndex: 0 };
}

function saveUserReadingProgress(bookId, charIndex, textLen) {
  if (!DB.currentUser || !bookId) return;
  const percent = textLen ? Math.min(100, Math.round((charIndex / textLen) * 100)) : 0;
  DB.readingProgress = DB.readingProgress || {};
  const key = DB.currentUser.id;
  DB.readingProgress[key] = DB.readingProgress[key] || {};
  DB.readingProgress[key][bookId] = {
    percent,
    charIndex,
    updatedAt: new Date().toISOString()
  };
  saveData(DB);
  updateReadingProgressUI(percent, charIndex);
}

function updateReadingProgressUI(percent, charIndex) {
  ['', 'g-'].forEach(prefix => {
    const id = prefix ? 'g-reading-progress' : 'reading-progress';
    const fill = document.getElementById(prefix ? 'g-reading-progress-fill' : 'reading-progress-fill');
    const text = document.getElementById(prefix ? 'g-reading-progress-text' : 'reading-progress-text');
    const mark = document.getElementById(prefix ? 'g-reading-bookmark-text' : 'reading-bookmark-text');
    if (fill) fill.style.width = percent + '%';
    if (text) text.textContent = 'Progress: ' + percent + '%';
    if (mark) mark.textContent = percent >= 100 ? 'Completed' : (charIndex > 0 ? 'Bookmark saved' : '');
  });
}

function openBook(bookId) {
  const book = (DB.books || []).find(b => b.id === bookId);
  if (!book) {
    alert('Book not found. Try refreshing the library.');
    return;
  }
  const content = book.content || book.text || '(No content for this book yet.)';
  const prog = getUserReadingProgress(bookId);
  window._readingSession = {
    bookId,
    fullText: content,
    charIndex: prog.charIndex || 0,
    paused: false,
    speaking: false,
    cover: book.cover || '',
    images: book.images || (book.cover ? [{ src: book.cover }] : [])
  };
  window._currentBookText = content;
  window._currentBookId = bookId;

  const images = book.images || (book.cover ? [{ src: book.cover }] : []);
  window._readingSession.images = images;
  window._readingSession.paragraphs = splitBookParagraphs(content);
  window._readingSession.paraIndex = 0;

  // Prefer global modal (works from Languages + Library)
  const gReader = document.getElementById('global-book-reader');
  if (gReader) {
    document.getElementById('g-reader-title').textContent = book.title + (prog.percent ? ' · ' + prog.percent + '%' : '');
    renderReaderParagraphs('g-reader-content', window._readingSession.paragraphs);
    gReader.classList.remove('hidden');
    updateReadingProgressUI(prog.percent || 0, prog.charIndex || 0);
    showBookSlide(0, 'g-');
    // Ensure small / landscape screens can scroll to the control buttons
    const body = gReader.querySelector('.book-reader-scroll-body');
    if (body) {
      body.scrollTop = 0;
      // After images load, keep overflow scrollable
      requestAnimationFrame(() => {
        body.style.overflowY = 'auto';
        body.style.webkitOverflowScrolling = 'touch';
      });
    }
    // Enlarge cover/images if present
    const gImg = document.getElementById('g-book-slide-img');
    if (gImg) {
      gImg.classList.add('book-slide-img-large');
      gImg.style.maxHeight = 'min(55vh, 420px)';
      gImg.style.width = '100%';
      gImg.style.objectFit = 'contain';
    }
  }

  // Also sync inline library reader if present
  const list = document.getElementById('library-list');
  const reader = document.getElementById('book-reader');
  if (list && reader) {
    list.classList.add('hidden');
    reader.classList.remove('hidden');
    const rt = document.getElementById('reader-title');
    if (rt) rt.textContent = book.title;
    renderReaderParagraphs('reader-content', window._readingSession.paragraphs);
    showBookSlide(0, '');
  }
}

function splitBookParagraphs(text) {
  return String(text || '')
    .split(/\n+/)
    .map(p => p.trim())
    .filter(Boolean);
}

function renderReaderParagraphs(containerId, paragraphs) {
  const el = document.getElementById(containerId);
  if (!el) return;
  el.classList.add('reader-paragraphs');
  el.innerHTML = (paragraphs || []).map((p, i) =>
    `<p data-para="${i}" class="${i === 0 ? 'active-paragraph' : ''}">${escapeHtml(p)}</p>`
  ).join('');
}

function escapeHtml(s) {
  return String(s)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function showBookSlide(paraIndex, prefix) {
  const sess = window._readingSession;
  if (!sess) return;
  const images = sess.images || [];
  const paragraphs = sess.paragraphs || [];
  prefix = prefix || '';
  const imgId = prefix ? 'g-book-slide-img' : 'book-slide-img';
  const capId = prefix ? 'g-book-slide-caption' : 'book-slide-caption';
  const img = document.getElementById(imgId);
  const cap = document.getElementById(capId);
  // Map paragraph index to image index (cycle if fewer images than paragraphs)
  let src = '';
  if (images.length) {
    const idx = Math.min(paraIndex, images.length - 1);
    // Prefer 1:1 when possible; otherwise spread across paragraphs
    const mapped = images.length >= paragraphs.length
      ? images[Math.min(paraIndex, images.length - 1)]
      : images[paraIndex % images.length];
    src = (mapped && mapped.src) || '';
  } else if (sess.cover) {
    src = sess.cover;
  }
  if (img) {
    if (src) {
      img.src = src;
      img.classList.remove('hidden');
    } else {
      img.removeAttribute('src');
      img.classList.add('hidden');
    }
  }
  if (cap) {
    cap.textContent = images.length
      ? ('Illustration ' + (Math.min(paraIndex, images.length - 1) + 1) + ' of ' + images.length)
      : '';
  }
  // Highlight active paragraph in both readers
  document.querySelectorAll('.reader-paragraphs p').forEach(p => {
    p.classList.toggle('active-paragraph', Number(p.dataset.para) === paraIndex);
  });
  sess.paraIndex = paraIndex;
}

function paraIndexFromCharIndex(charIndex, paragraphs) {
  let acc = 0;
  for (let i = 0; i < paragraphs.length; i++) {
    acc += paragraphs[i].length + 1; // + newline
    if (charIndex < acc) return i;
  }
  return Math.max(0, paragraphs.length - 1);
}


function closeBookReader() {
  pauseReading(true);
  document.getElementById('global-book-reader')?.classList.add('hidden');
  document.getElementById('book-reader')?.classList.add('hidden');
  document.getElementById('library-list')?.classList.remove('hidden');
}

document.getElementById('btn-close-reader')?.addEventListener('click', closeBookReader);
document.getElementById('btn-close-g-reader')?.addEventListener('click', closeBookReader);

function speakFromIndex(startIndex) {
  const sess = window._readingSession;
  if (!sess || !sess.fullText) return;
  if (!('speechSynthesis' in window)) {
    alert('Sorry, your browser does not support reading aloud.');
    return;
  }
  speechSynthesis.cancel();
  const text = sess.fullText.slice(startIndex);
  if (!text.trim()) {
    saveUserReadingProgress(sess.bookId, sess.fullText.length, sess.fullText.length);
    return;
  }
  currentUtterance = new SpeechSynthesisUtterance(text);
  currentUtterance.rate = 0.9;
  currentUtterance.pitch = 1.05;
  const base = startIndex;
  currentUtterance.onboundary = (ev) => {
    if (ev.name === 'word' || ev.charIndex != null) {
      sess.charIndex = base + (ev.charIndex || 0);
      saveUserReadingProgress(sess.bookId, sess.charIndex, sess.fullText.length);
      const pIdx = paraIndexFromCharIndex(sess.charIndex, sess.paragraphs || []);
      showBookSlide(pIdx, '');
      showBookSlide(pIdx, 'g-');
    }
  };
  currentUtterance.onend = () => {
    sess.speaking = false;
    sess.charIndex = sess.fullText.length;
    saveUserReadingProgress(sess.bookId, sess.charIndex, sess.fullText.length);
  };
  sess.speaking = true;
  sess.paused = false;
  const startPara = paraIndexFromCharIndex(startIndex, sess.paragraphs || []);
  showBookSlide(startPara, '');
  showBookSlide(startPara, 'g-');
  speechSynthesis.speak(currentUtterance);
}

function startReadingAloud() {
  const sess = window._readingSession;
  if (!sess) return;
  // Start from beginning
  sess.charIndex = 0;
  speakFromIndex(0);
}

function continueReading() {
  const sess = window._readingSession;
  if (!sess) return;
  const start = sess.charIndex || 0;
  speakFromIndex(start);
}

function pauseReading(saveOnly) {
  const sess = window._readingSession;
  if ('speechSynthesis' in window) {
    if (speechSynthesis.speaking && !speechSynthesis.paused) {
      speechSynthesis.pause();
      if (sess) sess.paused = true;
    } else if (!saveOnly) {
      speechSynthesis.cancel();
    }
  }
  if (sess && sess.bookId) {
    saveUserReadingProgress(sess.bookId, sess.charIndex || 0, (sess.fullText || '').length);
  }
}

function stopReading() {
  if ('speechSynthesis' in window) {
    speechSynthesis.cancel();
  }
  currentUtterance = null;
  const sess = window._readingSession;
  if (sess) {
    sess.speaking = false;
    sess.paused = false;
    // keep charIndex bookmark
    if (sess.bookId) saveUserReadingProgress(sess.bookId, sess.charIndex || 0, (sess.fullText || '').length);
  }
}

function wireReadingButtons(prefix) {
  const map = {
    read: prefix ? 'btn-g-read-aloud' : 'btn-read-aloud',
    pause: prefix ? 'btn-g-pause-reading' : 'btn-pause-reading',
    stop: prefix ? 'btn-g-stop-reading' : 'btn-stop-reading',
    cont: prefix ? 'btn-g-continue-reading' : 'btn-continue-reading'
  };
  document.getElementById(map.read)?.addEventListener('click', startReadingAloud);
  document.getElementById(map.pause)?.addEventListener('click', () => {
    if ('speechSynthesis' in window && speechSynthesis.speaking) {
      if (speechSynthesis.paused) {
        speechSynthesis.resume();
        if (window._readingSession) window._readingSession.paused = false;
      } else {
        pauseReading();
      }
    } else {
      pauseReading();
    }
  });
  document.getElementById(map.stop)?.addEventListener('click', stopReading);
  document.getElementById(map.cont)?.addEventListener('click', continueReading);
}
wireReadingButtons('');
wireReadingButtons('g');

document.getElementById('btn-g-book-quiz')?.addEventListener('click', () => {
  if (window._currentBookId) openBookQuiz(window._currentBookId);
});


// Admin books
function renderAdminBooks() {
  const list = document.getElementById('admin-books-list');
  if (!list) return;
  const books = DB.books || [];
  if (books.length === 0) {
    list.innerHTML = '<p style="color:var(--muted)">No books yet. Add one above — saved books appear here for every device.</p>';
  } else {
    list.innerHTML = books.map(b => {
      const coverSrc = b.cover || (b.images && b.images[0] && (b.images[0].src || b.images[0])) || '';
      const safeId = String(b.id || '').replace(/'/g, "\\'");
      return `
      <div class="report-item" data-book-id="${String(b.id || '').replace(/"/g, '&quot;')}">
        <div class="meta">${b.subject || 'Story'} · ${b.year || ''} · ${b.grade || ''}</div>
        <strong>${b.title || 'Untitled'}</strong>
        <p style="font-size:0.85rem;color:var(--muted)">${b.author || ''} · ${String(b.content || '').slice(0, 80)}...</p>
        <p class="hint">${(b.images && b.images.length) ? (b.images.length + ' illustration(s)') : 'no illustrations'}${b.cover ? ' · has cover' : ''}</p>
        ${coverSrc ? `<img src="${coverSrc}" alt="" class="admin-book-cover-lg" onerror="this.style.display='none'" />` : ''}
        <div style="display:flex;gap:0.4rem;flex-wrap:wrap;margin-top:0.5rem">
          <button type="button" class="btn btn-sm btn-primary" onclick="editBook('${safeId}')">Edit</button>
          <button type="button" class="btn btn-sm btn-danger" onclick="deleteBook('${safeId}')">Delete</button>
        </div>
      </div>`;
    }).join('');
  }
  renderAdminQuestions();
}

async function loadAdminBooksFromServer() {
  const token = localStorage.getItem('sevenk_jwt') || localStorage.getItem('7k_token');
  if (!token) return;
  try {
    // Prefer library endpoint (works for admin); fall back to full sync
    let books = null;
    try {
      const r = await fetch('/api/library', { headers: { Authorization: 'Bearer ' + token, 'Cache-Control': 'no-cache' } });
      if (r.ok) {
        const data = await r.json();
        if (Array.isArray(data.books)) books = data.books;
      }
    } catch (_) {}
    if (!books) {
      try {
        await syncFamilyFromServer();
        books = DB.books || [];
      } catch (_) {}
    }
    if (Array.isArray(books)) {
      DB.books = books;
      try { localStorage.setItem(STORAGE_KEY, JSON.stringify(DB)); } catch (_) {}
    }
  } catch (e) {
    console.warn('loadAdminBooksFromServer', e);
  }
  renderAdminBooks();
}

function editBook(id) {
  const book = (DB.books || []).find(b => String(b.id) === String(id));
  if (!book) {
    alert('Book not found in the local list. Refreshing from server…');
    loadAdminBooksFromServer().then(() => {
      const again = (DB.books || []).find(b => String(b.id) === String(id));
      if (!again) alert('Still not found. The book may have been deleted.');
      else editBook(id);
    });
    return;
  }
  const setVal = (id, v) => { const el = document.getElementById(id); if (el) el.value = v == null ? '' : v; };
  setVal('book-edit-id', book.id || '');
  setVal('book-subject', book.subject || '');
  setVal('book-year', book.year || book.keyStage || 'KS2');
  setVal('book-grade', book.grade || 'Core');
  setVal('book-title', book.title || '');
  setVal('book-author', book.author || '');
  setVal('book-content', book.content || '');
  // questions as Question | Answer lines
  const quiz = Array.isArray(book.quiz) ? book.quiz : (Array.isArray(book.questions) ? book.questions : []);
  const qLines = quiz.map(q => {
    if (typeof q === 'string') return q;
    const qq = q.question || q.q || '';
    const aa = q.answer || q.a || '';
    return qq + (aa ? ' | ' + aa : '');
  }).filter(Boolean).join('\n');
  setVal('book-questions', qLines);
  // image URLs (non-data URLs) for reference
  const urls = [];
  if (book.cover && String(book.cover).startsWith('http')) urls.push(book.cover);
  (book.images || []).forEach(im => {
    const src = typeof im === 'string' ? im : (im && im.src);
    if (src && String(src).startsWith('http')) urls.push(src);
  });
  setVal('book-image-urls', urls.join('\n'));
  // clear file inputs (user re-uploads only if changing pictures)
  ['book-cover-input', 'book-images-input', 'book-pdf-input'].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.value = '';
  });
  const submitBtn = document.getElementById('btn-book-submit');
  if (submitBtn) submitBtn.textContent = 'Save changes to book';
  document.getElementById('btn-book-cancel-edit')?.classList.remove('hidden');
  const status = document.getElementById('book-form-status');
  if (status) status.textContent = 'Editing: ' + (book.title || id) + '. Change fields/pictures, then Save. Leave file inputs empty to keep existing pictures.';
  document.getElementById('form-add-book')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

function cancelBookEdit() {
  const setVal = (id, v) => { const el = document.getElementById(id); if (el) el.value = v == null ? '' : v; };
  setVal('book-edit-id', '');
  setVal('book-title', '');
  setVal('book-author', '');
  setVal('book-content', '');
  setVal('book-questions', '');
  setVal('book-image-urls', '');
  ['book-cover-input', 'book-images-input', 'book-pdf-input'].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.value = '';
  });
  const submitBtn = document.getElementById('btn-book-submit');
  if (submitBtn) submitBtn.textContent = 'Add Book to Library';
  document.getElementById('btn-book-cancel-edit')?.classList.add('hidden');
  const status = document.getElementById('book-form-status');
  if (status) status.textContent = '';
}

window.editBook = editBook;

document.getElementById('admin-books-list')?.addEventListener('click', (e) => {
  const editBtn = e.target.closest('button');
  if (!editBtn) return;
  const item = editBtn.closest('[data-book-id]');
  if (!item) return;
  const id = item.getAttribute('data-book-id');
  if (!id) return;
  const label = (editBtn.textContent || '').trim().toLowerCase();
  if (label === 'edit') {
    e.preventDefault();
    if (typeof editBook === 'function') editBook(id);
    else if (typeof window.editBook === 'function') window.editBook(id);
  }
});

document.getElementById('btn-book-cancel-edit')?.addEventListener('click', () => { try { cancelBookEdit(); } catch(_){} });
document.querySelectorAll('#screen-admin .dash-tab').forEach(tab => {
  tab.addEventListener('click', () => {
    if (tab.getAttribute('data-panel') === 'admin-books') loadAdminBooksFromServer();
  });
});

window.cancelBookEdit = cancelBookEdit;
window.loadAdminBooksFromServer = loadAdminBooksFromServer;


function renderAdminQuestions() {
  const list = document.getElementById('admin-questions-list');
  if (!list) return;
  const qs = DB.questions || [];
  if (qs.length === 0) {
    list.innerHTML = '<p style="color:var(--muted)">No questions yet.</p>';
    return;
  }
  list.innerHTML = qs.map(q => `
    <div class="report-item">
      <div class="meta">${q.subject}${q.hasDrawing ? ' · Drawing pad' : ''}</div>
      <strong>${q.question}</strong>
      <p style="font-size:0.85rem;color:var(--muted)">Answer: ${q.answer}</p>
      <button class="btn btn-sm btn-danger" style="margin-top:0.5rem" onclick="deleteQuestion('${q.id}')">Delete</button>
    </div>
  `).join('');
}

async function deleteBook(id) {
  if (!confirm("Delete this book from every user shelf?")) return;
  const token = localStorage.getItem('sevenk_jwt');
  try {
    const response = await fetch('/api/admin/books/' + encodeURIComponent(id), { method: 'DELETE', headers: { Authorization: 'Bearer ' + token } });
    const result = await response.json().catch(() => ({}));
    if (!response.ok) throw new Error(result.error || 'Could not delete book.');
    DB.books = (DB.books || []).filter(b => b.id !== id); localStorage.setItem(STORAGE_KEY, JSON.stringify(DB));
    renderAdminBooks();
  } catch (error) { alert(error.message); }
}

function deleteQuestion(id) {
  if (!confirm('Delete this question?')) return;
  DB.questions = (DB.questions || []).filter(q => q.id !== id);
  saveData(DB);
  renderAdminQuestions();
}

function readFileAsDataURL(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result);
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}

document.getElementById('form-add-book')?.addEventListener('submit', async (e) => {
  e.preventDefault();
  const subject = document.getElementById('book-subject').value;
  const title = document.getElementById('book-title').value.trim();
  const author = document.getElementById('book-author').value.trim();
  const content = document.getElementById('book-content').value.trim();
  if (!title || !content) return;

  const coverInput = document.getElementById('book-cover-input');
  const imgInput = document.getElementById('book-images-input');
  const pdfInput = document.getElementById('book-pdf-input');
  const selectedMedia = [
    ...(coverInput?.files?.length ? [coverInput.files[0]] : []),
    ...(imgInput?.files?.length ? Array.from(imgInput.files) : []),
    ...(pdfInput?.files?.length ? Array.from(pdfInput.files) : [])
  ];
  if (selectedMedia.length > 12) return alert('A book can have a maximum of 12 uploaded files.');
  for (const file of selectedMedia) {
    if (file.size > 5 * 1024 * 1024) return alert('Each book picture or PDF must be 5 MB or smaller: ' + file.name);
    if (!(file.type.startsWith('image/') || file.type === 'application/pdf')) return alert('Only image and PDF files are allowed.');
  }
  let uploadedMedia = [];
  if (selectedMedia.length) {
    const token = localStorage.getItem('sevenk_jwt');
    if (!token) return alert('Please sign in as an administrator before uploading book pictures or PDFs.');
    const mediaForm = new FormData();
    selectedMedia.forEach(file => mediaForm.append('files', file));
    let mediaResponse;
    try {
      mediaResponse = await fetch('/api/admin/book-media', { method: 'POST', headers: { Authorization: 'Bearer ' + token }, body: mediaForm });
    } catch (_) { return alert('Could not connect to the server to upload book files.'); }
    const mediaResult = await mediaResponse.json().catch(() => ({}));
    if (!mediaResponse.ok) return alert(mediaResult.error || 'Book file upload failed.');
    uploadedMedia = mediaResult.files || [];
  }
  let cursor = 0;
  let cover = coverInput?.files?.[0] ? (uploadedMedia[cursor++]?.url || '') : '';
  let images = (imgInput?.files?.length ? Array.from(imgInput.files) : []).map(file => {
    const item = uploadedMedia[cursor++];
    return item ? { src: item.url, name: file.name } : null;
  }).filter(Boolean);
  let attachments = (pdfInput?.files?.length ? Array.from(pdfInput.files) : []).map(file => {
    const item = uploadedMedia[cursor++];
    return item ? { name: file.name, url: item.url, type: file.type, size: file.size } : null;
  }).filter(Boolean);
  const urlLines = (document.getElementById('book-image-urls')?.value || '').split(/\n/).map(s => s.trim()).filter(Boolean);
  urlLines.forEach(u => images.push({ src: u, name: 'url' }));

  const quizRaw = (document.getElementById('book-questions')?.value || '').trim();
  const quiz = quizRaw ? quizRaw.split(/\n/).map(line => {
    const parts = line.split('|').map(s => s.trim());
    return { question: parts[0], answer: parts[1] || '' };
  }).filter(q => q.question) : [];

  const ksVal = document.getElementById('book-year')?.value || 'KS2';
  const editId = (document.getElementById('book-edit-id')?.value || '').trim();
  const existing = editId ? (DB.books || []).find(b => String(b.id) === String(editId)) : null;
  // When editing, keep previous cover/images unless new files/URLs were provided
  if (existing) {
    if (!cover && existing.cover) cover = existing.cover;
    if ((!images || !images.length) && Array.isArray(existing.images) && existing.images.length) {
      images = existing.images.slice();
    }
    if ((!attachments || !attachments.length) && Array.isArray(existing.attachments) && existing.attachments.length) {
      attachments = existing.attachments.slice();
    }
  }
  const book = {
    id: editId || ('bk' + Date.now()),
    subject, title, author, content, cover, images, attachments, quiz,
    year: ksVal, keyStage: ksVal,
    grade: document.getElementById('book-grade')?.value || 'Core',
    createdAt: (existing && existing.createdAt) || new Date().toISOString(),
    updatedAt: new Date().toISOString()
  };
  const token = localStorage.getItem('sevenk_jwt') || localStorage.getItem('7k_token');
  if (!token) { alert('Please sign in as admin again.'); return; }
  try {
    const response = await fetch('/api/admin/books', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + token },
      body: JSON.stringify(book)
    });
    const result = await response.json().catch(() => ({}));
    if (!response.ok) throw new Error(result.error || 'The server could not save this book.');
    const saved = result.book || book;
    DB.books = DB.books || [];
    DB.books = DB.books.filter(x => String(x.id) !== String(saved.id));
    DB.books.unshift(saved);
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(DB)); } catch (_) {}
    try { cancelBookEdit(); } catch (_) {}
    try { e.target.reset(); } catch (_) {}
    const subj = document.getElementById('book-subject');
    if (subj) subj.value = 'Story';
    renderAdminBooks();
    const st = document.getElementById('book-form-status');
    if (st) st.textContent = editId ? 'Book updated and saved online.' : 'Book added to the shared library.';
    alert(editId ? 'Book updated. Changes are live for all users.' : 'Book saved to the shared library. It will now appear on users’ shelves.');
  } catch (error) {
    console.error('[form-add-book]', error);
    alert(error.message || 'Book could not be saved.');
  }
});

document.getElementById('form-add-question')?.addEventListener('submit', (e) => {
  e.preventDefault();
  const subject = document.getElementById('question-subject').value;
  const question = document.getElementById('question-text').value.trim();
  const answer = document.getElementById('question-answer').value.trim();
  const hasDrawing = document.getElementById('question-drawing').checked;
  if (!question || !answer) return;
  DB.questions = DB.questions || [];
  DB.questions.push({
    id: 'q' + Date.now(),
    subject,
    question,
    answer,
    hasDrawing: hasDrawing || subject === 'Maths'
  });
  saveData(DB);
  e.target.reset();
  document.getElementById('question-subject').value = 'Maths';
  renderAdminQuestions();
  alert('Question added to ' + subject + '!');
});

// =====================================================
// LEARN – Subjects + Maths drawing pad
// =====================================================
let currentQuestion = null;
let drawing = false;

function renderSubjects() {
  const filters = document.getElementById('subject-filters');
  if (!filters) return;
  filters.innerHTML = SUBJECTS.map((s, i) =>
    `<button class="cat-btn ${i === 0 ? 'active' : ''}" data-subject="${s}">${s}</button>`
  ).join('');

  filters.querySelectorAll('.cat-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      filters.querySelectorAll('.cat-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      showQuestionsForSubject(btn.dataset.subject);
    });
  });

  showQuestionsForSubject(SUBJECTS[0]);
}

function showQuestionsForSubject(subject) {
  document.getElementById('question-solver').classList.add('hidden');
  document.getElementById('questions-list').classList.remove('hidden');

  const list = document.getElementById('questions-list');
  const qs = (DB.questions || []).filter(q => q.subject === subject);

  if (qs.length === 0) {
    list.innerHTML = '<p style="color:var(--muted)">No questions for this subject yet.</p>';
    return;
  }

  list.innerHTML = qs.map(q => `
    <div class="report-item" style="cursor:pointer" onclick="openQuestion('${q.id}')">
      <div class="meta">${q.subject}</div>
      <strong>${q.question}</strong>
      <p style="margin-top:0.4rem;font-size:0.85rem;color:var(--primary)">Tap to answer →</p>
    </div>
  `).join('');
}

function openQuestion(qid) {
  const q = (DB.questions || []).find(x => x.id === qid);
  if (!q) return;
  currentQuestion = q;

  document.getElementById('questions-list').classList.add('hidden');
  document.getElementById('question-solver').classList.remove('hidden');
  document.getElementById('solver-subject').textContent = q.subject;
  document.getElementById('solver-question').textContent = q.question;
  document.getElementById('solver-answer').value = '';
  document.getElementById('solver-feedback').textContent = '';

  const drawSec = document.getElementById('drawing-section');
  if (q.hasDrawing || q.subject === 'Maths') {
    drawSec.classList.remove('hidden');
    clearCanvas();
  } else {
    drawSec.classList.add('hidden');
  }
}

document.getElementById('btn-close-solver')?.addEventListener('click', () => {
  document.getElementById('question-solver').classList.add('hidden');
  document.getElementById('questions-list').classList.remove('hidden');
  currentQuestion = null;
});

document.getElementById('btn-submit-answer')?.addEventListener('click', () => {
  if (!currentQuestion) return;
  const given = (document.getElementById('solver-answer').value || '').trim().toLowerCase();
  const correct = (currentQuestion.answer || '').toLowerCase().trim();
  const feedback = document.getElementById('solver-feedback');

  // Allow some flexibility
  const ok = given === correct || given.replace(/\s+/g, '') === correct.replace(/\s+/g, '');

  if (ok) {
    feedback.style.color = '#15803D';
    feedback.textContent = '✓ Correct! Well done!';
    // small reward potential
    const user = DB.users.find(u => u.id === DB.currentUser.id);
    if (user) {
      user.potential = (user.potential || 0) + 10;
      DB.currentUser = user;
      saveData(DB);
      // refresh earnings display
      document.getElementById('kid-potential').textContent = formatMoney(user.potential);
    }
  } else {
    feedback.style.color = '#B91C1C';
    feedback.textContent = 'Not quite. Try again! Hint: check your working.';
  }
});

// Canvas drawing
function initCanvas() {
  const canvas = document.getElementById('draw-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  ctx.strokeStyle = '#1E40AF';
  ctx.lineWidth = 3;
  ctx.lineCap = 'round';

  function pos(e) {
    const rect = canvas.getBoundingClientRect();
    const scaleX = canvas.width / rect.width;
    const scaleY = canvas.height / rect.height;
    const src = e.touches ? e.touches[0] : e;
    return {
      x: (src.clientX - rect.left) * scaleX,
      y: (src.clientY - rect.top) * scaleY
    };
  }

  function start(e) {
    e.preventDefault();
    drawing = true;
    const p = pos(e);
    ctx.beginPath();
    ctx.moveTo(p.x, p.y);
  }
  function move(e) {
    if (!drawing) return;
    e.preventDefault();
    const p = pos(e);
    ctx.lineTo(p.x, p.y);
    ctx.stroke();
  }
  function end() { drawing = false; }

  canvas.addEventListener('mousedown', start);
  canvas.addEventListener('mousemove', move);
  canvas.addEventListener('mouseup', end);
  canvas.addEventListener('mouseleave', end);
  canvas.addEventListener('touchstart', start, { passive: false });
  canvas.addEventListener('touchmove', move, { passive: false });
  canvas.addEventListener('touchend', end);
}

function clearCanvas() {
  const canvas = document.getElementById('draw-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  ctx.clearRect(0, 0, canvas.width, canvas.height);
}

document.getElementById('btn-clear-canvas')?.addEventListener('click', clearCanvas);

// Hook into existing kid dashboard render
const _origRenderKid = renderKidDashboard;
renderKidDashboard = function () {
  _origRenderKid();
  renderKidProfile();
  renderLibrary();
  renderSubjects();
  initCanvas();
};

// Also refresh admin books when admin dashboard opens
const _origRenderAdmin = renderAdminDashboard;
renderAdminDashboard = function () {
  _origRenderAdmin();
  renderAdminBooks();
};


// Make functions available for onclick (CRITICAL – multi-page + inline handlers)
window.openReportModal = typeof openReportModal === 'function' ? openReportModal : window.openReportModal;
window.approveReport = typeof approveReport === 'function' ? approveReport : window.approveReport;
window.rejectReport = typeof rejectReport === 'function' ? rejectReport : window.rejectReport;
window.approveWithdrawal = typeof approveWithdrawal === 'function' ? approveWithdrawal : window.approveWithdrawal;
window.rejectWithdrawal = typeof rejectWithdrawal === 'function' ? rejectWithdrawal : window.rejectWithdrawal;
window.toggleUserActive = typeof toggleUserActive === 'function' ? toggleUserActive : window.toggleUserActive;
window.openBook = typeof openBook === 'function' ? openBook : window.openBook;
window.openQuestion = typeof openQuestion === 'function' ? openQuestion : window.openQuestion;
window.deleteBook = typeof deleteBook === 'function' ? deleteBook : window.deleteBook;
window.deleteQuestion = typeof deleteQuestion === 'function' ? deleteQuestion : window.deleteQuestion;
window.deleteVideo = typeof deleteVideo === 'function' ? deleteVideo : window.deleteVideo;
window.scoreWriting = typeof scoreWriting === 'function' ? scoreWriting : window.scoreWriting;
window.resolveFamilyRequest = typeof resolveFamilyRequest === 'function' ? resolveFamilyRequest : window.resolveFamilyRequest;
window.showScreen = typeof showScreen === 'function' ? showScreen : window.showScreen;

// =====================================================
// LEARNING VIDEOS (YouTube) + Parent Lock
// =====================================================

function extractYouTubeId(url) {
  if (!url) return null;
  url = url.trim();
  // youtu.be/ID
  let m = url.match(/youtu\.be\/([a-zA-Z0-9_-]{6,})/);
  if (m) return m[1];
  // youtube.com/watch?v=ID
  m = url.match(/[?&]v=([a-zA-Z0-9_-]{6,})/);
  if (m) return m[1];
  // youtube.com/embed/ID
  m = url.match(/\/embed\/([a-zA-Z0-9_-]{6,})/);
  if (m) return m[1];
  // youtube.com/shorts/ID
  m = url.match(/\/shorts\/([a-zA-Z0-9_-]{6,})/);
  if (m) return m[1];
  // bare id
  if (/^[a-zA-Z0-9_-]{11}$/.test(url)) return url;
  return null;
}

function addVideosFromLines(linkLines, titleLines = []) {
  DB.videos = DB.videos || [];
  let added = 0;
  let welcomeUpdated = false;
  linkLines.forEach((rawLine, i) => {
    const line = String(rawLine || '').trim();
    if (!line || line.startsWith('#')) return;
    const parts = line.split('|').map(x => x.trim());
    const url = parts[0];
    // Channel handle or video id
    let id = extractYouTubeId(url);
    if (!id) {
      const ch = url.match(/youtube\.com\/@([\w.-]+)/i);
      if (ch) id = '@' + ch[1];
    }
    if (!id) return;
    const title = parts[1] || (titleLines[i] || '').trim() || ('Learning video ' + (DB.videos.length + 1));
    const titleParts = title.split(/\s*·\s*/).map(x => x.trim()).filter(Boolean);
    let stage = null;
    const sm = (titleParts[0] || '').match(/KS[1-4]/i);
    if (sm) stage = sm[0].toUpperCase();
    let resourceType = /youtube\.com\/@/i.test(url) || /\bchannel\b/i.test(title) ? 'channel' : 'video';
    if (titleParts.some(p => /^channel$/i.test(p))) resourceType = 'channel';
    let category = titleParts[1] || parts[2] || (/moral|character|kindness|honesty|sharing|gratitude/i.test(title) ? 'Character Development' : 'Academic');
    if (/^channel$/i.test(category)) category = titleParts[2] || 'Channel';
    if (/^welcome$/i.test(title) || /^welcome$/i.test(category)) { DB.welcomeVideoUrl = url; welcomeUpdated = true; return; }
    // Allow same channel under different stages; unique by youtubeId+stage
    if (DB.videos.some(v => v.youtubeId === id && (v.stage || '') === (stage || ''))) return;
    DB.videos.push({
      id: 'vid' + Date.now() + '_' + i,
      youtubeId: id,
      title,
      category,
      url,
      stage: stage || null,
      resourceType,
      addedAt: new Date().toISOString()
    });
    added++;
  });
  saveData(DB);
  if (welcomeUpdated) updateWelcomeVideo();
  return added;
}

document.getElementById('btn-upload-video-file')?.addEventListener('click', () => {
  const input = document.getElementById('video-file-input');
  const file = input?.files?.[0];
  if (!file) {
    alert('Please choose a .txt file first');
    return;
  }
  const reader = new FileReader();
  reader.onload = () => {
    const lines = String(reader.result).split(/\r?\n/).map(l => l.trim()).filter(Boolean);
    const added = addVideosFromLines(lines, []);
    renderAdminVideos();
    alert(added ? `Added ${added} learning resource(s).` : 'No new valid YouTube links found.');
    input.value = '';
  };
  reader.readAsText(file);
});

document.getElementById('btn-add-video-links')?.addEventListener('click', () => {
  const links = (document.getElementById('video-links-paste').value || '').split(/\r?\n/).map(l => l.trim()).filter(Boolean);
  const titles = (document.getElementById('video-titles-paste').value || '').split(/\r?\n/);
  if (links.length === 0) {
    alert('Paste at least one YouTube link');
    return;
  }
  const added = addVideosFromLines(links, titles);
  document.getElementById('video-links-paste').value = '';
  document.getElementById('video-titles-paste').value = '';
  renderAdminVideos();
  alert(added ? `Added ${added} learning resource(s).` : 'No new valid YouTube links found.');
});

function renderAdminVideos() {
  const list = document.getElementById('admin-videos-list');
  if (!list) return;
  const videos = DB.videos || [];
  if (videos.length === 0) {
    list.innerHTML = '<p style="color:var(--muted)">No learning videos yet. Upload a .txt file or paste links.</p>';
    return;
  }
  list.innerHTML = videos.map(v => `
    <div class="report-item">
      <strong>${escapeHtml(v.title || 'Learning video')}</strong>
      <p class="meta">${escapeHtml(v.stage || '—')} · ${escapeHtml(v.resourceType || 'video')} · ${escapeHtml(v.category || 'Academic')}</p>
      <p style="font-size:0.8rem;color:var(--muted);word-break:break-all">${escapeHtml(v.url || v.youtubeId)}</p>
      <button class="btn btn-sm btn-danger" style="margin-top:0.4rem" onclick="deleteVideo('${v.id}')">Delete</button>
    </div>
  `).join('');
}

function deleteVideo(id) {
  if (!confirm('Remove this video?')) return;
  DB.videos = (DB.videos || []).filter(v => v.id !== id);
  saveData(DB);
  renderAdminVideos();
  renderKidVideos();
}

function renderKidVideos() {
  const select = document.getElementById('video-select');
  if (!select) return;
  const user = DB.currentUser;
  const stage = getKidStage(user);
  const videos = typeof videosForKid === 'function' ? videosForKid(user) : (DB.videos || []);
  const locked = DB.videoLock && (DB.videoLock.locked || DB.videoLock.lockAll);
  const lockMsg = document.getElementById('videos-locked-msg');
  const area = document.getElementById('videos-player-area');
  if (lockMsg) lockMsg.classList.toggle('hidden', !locked);
  if (area) area.classList.toggle('hidden', !!locked);
  const cur = select.value;
  const stageLabel = stage ? (' [' + stage + ']') : '';
  select.innerHTML = '<option value="">— Select a learning video' + stageLabel + ' —</option>' +
    videos.map(v => {
      const kind = (v.resourceType === 'channel') ? 'Channel' : 'Video';
      const extra = v.parentAllowed ? ' · parent allowed' : '';
      return `<option value="${escapeHtml(v.youtubeId)}" data-type="${kind.toLowerCase()}">${escapeHtml(v.title || 'Video')} — ${escapeHtml(kind)}${extra}</option>`;
    }).join('');
  if (cur && videos.some(v => v.youtubeId === cur)) select.value = cur;
  if (window.SevenKPlayers && window.SevenKPlayers.onKidVideosRendered) {
    window.SevenKPlayers.onKidVideosRendered();
  }
}

function updateVideoLockStatus() {
  const el = document.getElementById('video-lock-status');
  if (!el) return;
  const lock = DB.videoLock || { locked: false };
  const ids = lock.lockedIds || [];
  if (lock.locked && lock.lockAll) {
    el.textContent = 'Status: ALL videos LOCKED';
    el.style.color = '#B91C1C';
  } else if (ids.length) {
    el.textContent = 'Status: ' + ids.length + ' selected video(s) locked';
    el.style.color = '#B91C1C';
  } else {
    el.textContent = 'Status: Unlocked — kids can watch learning videos';
    el.style.color = '#15803D';
  }
}

function renderParentVideoLockList() {
  const host = document.getElementById('parent-video-lock-list');
  if (!host) return;
  const videos = DB.videos || [];
  const lockedIds = new Set((DB.videoLock && DB.videoLock.lockedIds) || []);
  const lockAll = document.getElementById('video-lock-all');
  if (lockAll) {
    lockAll.checked = !!(DB.videoLock && DB.videoLock.locked && !(DB.videoLock.lockedIds || []).length);
  }
  host.innerHTML = videos.map(v => `
    <label class="report-item" style="display:flex;gap:0.6rem;align-items:flex-start;cursor:pointer">
      <input type="checkbox" class="video-lock-pick" value="${v.youtubeId}" ${lockedIds.has(v.youtubeId) ? 'checked' : ''} />
      <span><strong>${escapeHtml(v.title || 'Video')}</strong><br><small class="hint">${escapeHtml(v.stage || '—')} · ${escapeHtml(v.resourceType || 'video')} · ${escapeHtml(v.category || '')} · ${escapeHtml(v.youtubeId)}</small></span>
    </label>`).join('') || '<p class="hint">No videos in the catalogue yet.</p>';

  // Parent age-override allows: pick a linked kid and tick resources outside their stage
  let allowHost = document.getElementById('parent-video-allow-list');
  if (!allowHost) {
    const panel = host.parentElement;
    if (panel) {
      const wrap = document.createElement('div');
      wrap.style.marginTop = '1rem';
      wrap.innerHTML = '<h4 style="margin:0.5rem 0">Allow outside age stage</h4>'
        + '<p class="hint">Select a linked child, then tick videos/channels from other stages to allow for them.</p>'
        + '<select id="parent-allow-kid" style="margin-bottom:0.5rem;width:100%"></select>'
        + '<div id="parent-video-allow-list"></div>';
      panel.appendChild(wrap);
      allowHost = document.getElementById('parent-video-allow-list');
      document.getElementById('parent-allow-kid')?.addEventListener('change', renderParentVideoAllowList);
    }
  }
  const kidSel = document.getElementById('parent-allow-kid');
  if (kidSel && DB.currentUser) {
    const parent = DB.currentUser;
    const linked = (parent.linkedKids || []).map(id => (DB.users || []).find(u => u.id === id)).filter(Boolean);
    const prev = kidSel.value;
    kidSel.innerHTML = '<option value="">— Choose child —</option>' + linked.map(k =>
      `<option value="${k.id}">${escapeHtml(k.fullName || k.username)} (${k.age || '?'} yrs · ${getKidStage(k)})</option>`
    ).join('');
    if (prev) kidSel.value = prev;
  }
  renderParentVideoAllowList();
}

function renderParentVideoAllowList() {
  const allowHost = document.getElementById('parent-video-allow-list');
  const kidSel = document.getElementById('parent-allow-kid');
  if (!allowHost || !kidSel) return;
  const kidId = kidSel.value;
  if (!kidId) { allowHost.innerHTML = ''; return; }
  const kid = (DB.users || []).find(u => u.id === kidId);
  const stage = getKidStage(kid);
  const allowed = new Set(getParentAllowedIds(kidId));
  const others = (DB.videos || []).filter(v => v.stage && v.stage !== stage);
  allowHost.innerHTML = others.length ? others.map(v => `
    <label class="report-item" style="display:flex;gap:0.6rem;align-items:flex-start;cursor:pointer">
      <input type="checkbox" data-allow-yt="${escapeHtml(v.youtubeId)}" ${allowed.has(v.youtubeId) ? 'checked' : ''} />
      <span><strong>${escapeHtml(v.title || 'Resource')}</strong><br><small class="hint">${escapeHtml(v.stage)} · ${escapeHtml(v.resourceType || 'video')}</small></span>
    </label>`).join('') : '<p class="hint">No out-of-stage resources to allow.</p>';
  allowHost.querySelectorAll('input[data-allow-yt]').forEach(cb => {
    cb.addEventListener('change', () => {
      setParentAllowed(kidId, cb.getAttribute('data-allow-yt'), cb.checked);
    });
  });
}

async function setRemoteVideoLock(locked) {
  const token = localStorage.getItem('sevenk_jwt');
  const code = (document.getElementById('video-passcode-set')?.value || '').trim();
  const statusEl = document.getElementById('video-lock-status');
  if (!token) return alert('Please sign in online to control videos across devices.');
  if (!code || code.length < 4) {
    return alert(locked
      ? 'Enter a passcode of at least 4 characters. It will be saved and required to unlock.'
      : 'Enter the passcode that was set when videos were locked.');
  }
  const lockAllBox = document.getElementById('video-lock-all');
  // Default TRUE when checkbox missing or checked (prevents silent locked:false)
  const lockAll = lockAllBox ? !!lockAllBox.checked : true;
  let lockedIds = [];
  if (locked && !lockAll) {
    lockedIds = Array.from(document.querySelectorAll('.video-lock-pick:checked')).map(el => el.value).filter(Boolean);
    if (!lockedIds.length) return alert('Tick at least one video, or turn on “Lock all videos”.');
  }
  if (statusEl) {
    statusEl.textContent = locked ? 'Saving passcode and applying lock…' : 'Unlocking…';
    statusEl.style.color = '';
  }
  try {
    const r = await fetch('/api/parent/video-lock', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + token },
      body: JSON.stringify({
        locked,
        passcode: code,
        lockedIds: locked ? lockedIds : [],
        lockAll: !!(locked && lockAll)
      })
    });
    const d = await r.json().catch(() => ({}));
    if (!r.ok) {
      const err = d.error || ('Lock failed (HTTP ' + r.status + ')');
      if (statusEl) { statusEl.textContent = err; statusEl.style.color = '#B91C1C'; }
      return alert(err);
    }
    // Confirm server actually locked (not locked:false success)
    if (locked && !d.locked && !d.lockAll) {
      const err = 'Server did not apply the lock. Link a child first, then try again. ' + (d.error || '');
      if (statusEl) { statusEl.textContent = err; statusEl.style.color = '#B91C1C'; }
      return alert(err);
    }
    DB.videoLock = {
      locked: !!d.locked || !!d.lockAll || !!(d.lockedIds && d.lockedIds.length),
      lockedIds: d.lockedIds || [],
      lockAll: !!d.lockAll
    };
    saveData(DB);
    updateVideoLockStatus();
    if (typeof enforceVideoLock === 'function') enforceVideoLock(DB.videoLock.locked, DB.videoLock);
    if (typeof renderParentVideoLockList === 'function') renderParentVideoLockList();
    const msg = locked
      ? ('Passcode saved. ' + (d.lockAll
          ? 'All videos locked for ' + (d.appliedToKids || 'linked') + ' child device(s).'
          : 'Locked ' + ((d.lockedIds || []).length) + ' video(s) on child devices.'))
      : 'Videos unlocked. Any linked guardian can unlock with this passcode.';
    if (statusEl) { statusEl.textContent = msg; statusEl.style.color = locked ? '#B91C1C' : '#15803D'; }
    // Keep passcode in field so parent can unlock without retyping (optional clear)
    alert(msg);
  } catch (err) {
    const msg = 'Could not reach server to save passcode. Check your connection and try again.';
    if (statusEl) { statusEl.textContent = msg; statusEl.style.color = '#B91C1C'; }
    alert(msg);
  }
}
document.getElementById('btn-lock-videos')?.addEventListener('click', () => setRemoteVideoLock(true));
document.getElementById('btn-unlock-videos')?.addEventListener('click', () => setRemoteVideoLock(false));
document.querySelector('[data-panel="video-lock"]')?.addEventListener('click', renderParentVideoLockList);
document.getElementById('video-lock-all')?.addEventListener('change', (e) => {
  document.querySelectorAll('.video-lock-pick').forEach(cb => { cb.disabled = e.target.checked; });
});

// Hook into dashboards
const _prevRenderKid = renderKidDashboard;
renderKidDashboard = function () {
  _prevRenderKid();
  renderKidVideos();
};

const _prevRenderAdmin2 = renderAdminDashboard;
renderAdminDashboard = function () {
  _prevRenderAdmin2();
  renderAdminVideos();
};

const _prevRenderParent = renderParentDashboard;
renderParentDashboard = function () {
  _prevRenderParent();
  updateVideoLockStatus();
};

window.deleteVideo = deleteVideo;

// =====================================================
// LANDING PAGE, SUPPORT FLOW, SHARE, GPS TRACKER
// =====================================================

function getAppShareUrl() {
  return window.location.href.split('?')[0].split('#')[0];
}

// updateWelcomeVideo defined later with default autoplay

// Landing buttons
document.getElementById('btn-enrol-kid')?.addEventListener('click', () => {
  const card = document.getElementById('auth-card');
  if (card) card.classList.remove('hidden');
  document.querySelector('.tab[data-tab="register"]')?.click();
  document.getElementById('form-register')?.scrollIntoView({ behavior: 'smooth', block: 'center' });
});

document.getElementById('btn-download-app')?.addEventListener('click', () => {
  window.open('https://drive.google.com/file/d/1g4nlvbsSuVBO3efrTN8w9ZnsbwmNNdhd/view?usp=sharing', '_blank', 'noopener');
});

document.getElementById('btn-share-app')?.addEventListener('click', () => {
  const panel = document.getElementById('share-panel');
  if (panel) panel.classList.toggle('hidden');
});

document.getElementById('btn-close-share')?.addEventListener('click', () => {
  document.getElementById('share-panel')?.classList.add('hidden');
});

document.getElementById('btn-go-login-landing')?.addEventListener('click', () => {
  // Standalone / SPA: show login card on the landing page (no separate login.html)
  document.querySelector('.landing-actions')?.classList.add('hidden');
  document.querySelector('.narrative-card')?.classList.add('hidden');
  document.querySelector('.logo-area-float')?.classList.add('hidden');
  document.querySelector('.welcome-video-wrap')?.classList.add('hidden');
  const card = document.getElementById('auth-card');
  if (card) {
    card.classList.remove('hidden');
    card.scrollIntoView({ behavior: 'smooth', block: 'center' });
  }
  // Ensure login tab is active
  document.querySelectorAll('#auth-card .tab').forEach((tab) => {
    const on = tab.getAttribute('data-tab') === 'login';
    tab.classList.toggle('active', on);
  });
  document.querySelectorAll('#auth-card .form-panel').forEach((panel) => {
    panel.classList.toggle('active', panel.id === 'form-login');
  });
});

document.getElementById('btn-back-to-landing')?.addEventListener('click', () => {
  document.getElementById('auth-card')?.classList.add('hidden');
  document.querySelector('.landing-actions')?.classList.remove('hidden');
  document.querySelector('.narrative-card')?.classList.remove('hidden');
  document.querySelector('.logo-area-float')?.classList.remove('hidden');
  document.querySelector('.welcome-video-wrap')?.classList.remove('hidden');
});

// Share links
(function setupShareLinks() {
  const url = encodeURIComponent(getAppShareUrl());
  const text = encodeURIComponent('Check out 7k Kid – a reward system that helps kids learn, improve and earn for good behaviour!');
  const fb = document.getElementById('share-facebook');
  const x = document.getElementById('share-x');
  const wa = document.getElementById('share-whatsapp');
  const tg = document.getElementById('share-telegram');
  if (fb) fb.href = 'https://www.facebook.com/sharer/sharer.php?u=' + url;
  if (x) x.href = 'https://twitter.com/intent/tweet?url=' + url + '&text=' + text;
  if (wa) wa.href = 'https://wa.me/?text=' + text + '%20' + url;
  if (tg) tg.href = 'https://t.me/share/url?url=' + url + '&text=' + text;

  document.getElementById('share-copy')?.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(getAppShareUrl());
      alert('App link copied to clipboard!');
    } catch (e) {
      prompt('Copy this link:', getAppShareUrl());
    }
  });
})();

// Enrol / Support flow
document.getElementById('btn-proceed-register')?.addEventListener('click', () => {
  // Save optional suggestion
  const suggestion = (document.getElementById('app-suggestions')?.value || '').trim();
  const note = (document.getElementById('support-note')?.value || '').trim();
  if (suggestion || note) {
    DB.suggestions = DB.suggestions || [];
    DB.suggestions.push({
      id: 'sug' + Date.now(),
      suggestion,
      note,
      createdAt: new Date().toISOString()
    });
    saveData(DB);
  }
  // Show registration
  showScreen('screen-landing');
  document.getElementById('auth-card')?.classList.remove('hidden');
  document.querySelector('.tab[data-tab="register"]')?.click();
  document.querySelector('.landing-actions')?.classList.add('hidden');
  document.querySelector('.narrative-card')?.classList.add('hidden');
  // keep welcome video fullscreen under overlays
});

document.getElementById('btn-go-support')?.addEventListener('click', () => {
  const suggestion = (document.getElementById('app-suggestions')?.value || '').trim();
  const note = (document.getElementById('support-note')?.value || '').trim();
  if (suggestion || note) {
    DB.suggestions = DB.suggestions || [];
    DB.suggestions.push({
      id: 'sug' + Date.now(),
      suggestion,
      note,
      createdAt: new Date().toISOString()
    });
    saveData(DB);
  }
  showScreen('screen-payment');
});

document.getElementById('btn-back-from-enrol')?.addEventListener('click', () => {
  showScreen('screen-landing');
});

document.getElementById('btn-send-support')?.addEventListener('click', () => {
  const amount = (document.getElementById('support-amount')?.value || '').trim();
  DB.supportMessages = DB.supportMessages || [];
  DB.supportMessages.push({
    id: 'sup' + Date.now(),
    amountNote: amount,
    createdAt: new Date().toISOString()
  });
  saveData(DB);
  showScreen('screen-support-thanks');
});

document.getElementById('btn-back-from-payment')?.addEventListener('click', () => {
  showScreen('screen-enrol-support');
});

document.getElementById('btn-thanks-to-register')?.addEventListener('click', () => {
  showScreen('screen-landing');
  document.getElementById('auth-card')?.classList.remove('hidden');
  document.querySelector('.tab[data-tab="register"]')?.click();
  document.querySelector('.landing-actions')?.classList.add('hidden');
  document.querySelector('.narrative-card')?.classList.add('hidden');
  // keep welcome video fullscreen under overlays
});

document.getElementById('btn-thanks-to-landing')?.addEventListener('click', () => {
  showScreen('screen-landing');
  document.getElementById('auth-card')?.classList.add('hidden');
  document.querySelector('.landing-actions')?.classList.remove('hidden');
  document.querySelector('.narrative-card')?.classList.remove('hidden');
  document.querySelector('.welcome-video-wrap')?.classList.remove('hidden');
});

// Link kid button
document.getElementById('btn-link-kid')?.addEventListener('click', () => {
  const code = document.getElementById('link-kid-code')?.value;
  linkKidByCode(code);
});

// =====================================================
// GPS TRACKER – update kid location on their device
// =====================================================
function updateKidLocation() {
  const user = DB.currentUser;
  if (!user || user.role !== 'kid') return;
  if (!navigator.geolocation) {
    console.log('Geolocation not supported');
    return;
  }

  navigator.geolocation.getCurrentPosition(
    (pos) => {
      const { latitude, longitude, accuracy } = pos.coords;
      user.lastLocation = {
        lat: latitude,
        lng: longitude,
        accuracy: accuracy,
        timestamp: new Date().toISOString()
      };
      // also update the simple location string
      user.location = `Lat ${latitude.toFixed(4)}, Lng ${longitude.toFixed(4)}`;
      // persist to the user in DB.users
      const idx = DB.users.findIndex(u => u.id === user.id);
      if (idx >= 0) {
        DB.users[idx].lastLocation = user.lastLocation;
        DB.users[idx].location = user.location;
      }
      saveData(DB);
      console.log('Kid location updated', user.lastLocation);
    },
    (err) => {
      console.log('Geolocation error:', err.message);
    },
    { enableHighAccuracy: true, timeout: 15000, maximumAge: 60000 }
  );
}

// Call when kid dashboard is rendered
const originalRenderKidDashboard = renderKidDashboard;
renderKidDashboard = function () {
  originalRenderKidDashboard();
  // Update location in background
  setTimeout(updateKidLocation, 800);
  // Also show unique code on profile if present
  const profileCode = document.getElementById('kid-unique-code-display');
  if (profileCode && DB.currentUser) {
    profileCode.textContent = DB.currentUser.uniqueCode || '—';
  }
};

// Also refresh location every 5 minutes while kid is active
setInterval(() => {
  if (DB.currentUser && DB.currentUser.role === 'kid') {
    updateKidLocation();
  }
}, 5 * 60 * 1000);

// PWA install prompt capture
window.addEventListener('beforeinstallprompt', (e) => {
  e.preventDefault();
  window.deferredPrompt = e;
});

// Landing page is static artwork. No welcome video is loaded or refreshed.
const originalShowScreen = showScreen;
showScreen = function (id) {
  originalShowScreen(id);
};

// Admin: allow setting welcome video URL
// We hook into existing video admin if possible, or add a simple setter
async function setWelcomeVideoFromAdmin(url) {
  const token = localStorage.getItem('sevenk_jwt');
  const response = await fetch('/api/admin/welcome-video', { method: 'PUT', headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + token }, body: JSON.stringify({ url }) });
  const data = await response.json().catch(() => ({}));
  if (!response.ok) throw new Error(data.error || 'Could not save welcome video.');
  DB.welcomeVideoUrl = data.url; localStorage.setItem(STORAGE_KEY, JSON.stringify(DB)); updateWelcomeVideo(); return data.url;
}

// Expose for console / future admin UI
window.setWelcomeVideo = setWelcomeVideoFromAdmin;

console.log('7k Kid upgrades loaded: Landing video, Enrol/Support flow, Share, Unique codes, Parent linking, GPS tracker');

// Admin: save welcome video
document.getElementById('btn-save-welcome-video')?.addEventListener('click', async () => {
  const input = document.getElementById('welcome-video-url');
  const status = document.getElementById('welcome-video-status');
  try { const saved = await setWelcomeVideoFromAdmin(input?.value || ''); if (status) status.textContent = 'Welcome video updated successfully.'; if (input) input.value = saved; }
  catch (error) { if (status) status.textContent = error.message; }
});



// =====================================================
// ADMIN CHANGE PASSWORD
// =====================================================
document.getElementById('btn-admin-change-password')?.addEventListener('click', async () => {
  const status = document.getElementById('admin-password-status');
  const current = (document.getElementById('admin-current-password')?.value || '');
  const next = (document.getElementById('admin-new-password')?.value || '');
  const next2 = (document.getElementById('admin-new-password2')?.value || '');
  const user = DB.currentUser;
  if (!user || user.role !== 'admin') {
    if (status) status.textContent = 'You must be logged in as admin.';
    return;
  }
  if (!current || !next || !next2) {
    if (status) status.textContent = 'Please fill all password fields.';
    return;
  }
  if (next !== next2) {
    if (status) status.textContent = 'New passwords do not match.';
    return;
  }
  if (next.length < 12 || !/[a-z]/.test(next) || !/[A-Z]/.test(next) || !/[0-9]/.test(next) || !/[^A-Za-z0-9]/.test(next)) {
    if (status) status.textContent = 'New password must be at least 12 characters with upper, lower, number, and special character.';
    return;
  }
  const token = localStorage.getItem('sevenk_jwt');
  if (!token) {
    if (status) status.textContent = 'Session expired. Sign in again via /admin.';
    return;
  }
  if (status) status.textContent = 'Updating password…';
  try {
    const res = await fetch('/api/auth/change-password', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + token },
      body: JSON.stringify({ currentPassword: current, newPassword: next })
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok) {
      if (status) status.textContent = data.error || 'Password update failed';
      return;
    }
    user.passwordChanged = true;
    delete user.password;
    DB.currentUser = user;
    const idx = DB.users.findIndex(u => u.id === user.id);
    if (idx >= 0) { DB.users[idx].passwordChanged = true; delete DB.users[idx].password; }
    saveData(DB);
    document.getElementById('admin-current-password').value = '';
    document.getElementById('admin-new-password').value = '';
    document.getElementById('admin-new-password2').value = '';
    if (status) status.textContent = 'Password updated successfully on the server. Use the new password next login.';
  } catch (e) {
    if (status) status.textContent = 'Network error while updating password.';
  }
});

// After first admin login, gently remind if still on default password
const _prevAdminLoginRemind = typeof renderAdminDashboard === 'function' ? renderAdminDashboard : null;
if (_prevAdminLoginRemind) {
  // Already wrapped multiple times; attach via login success path instead
}

document.getElementById('form-login')?.addEventListener('submit', function remindAdminPassword(e) {
  // runs after the main login handler (same event, order depends on registration)
  setTimeout(() => {
    const user = DB.currentUser;
    if (user && user.role === 'admin' && user.password === 'admin123' && !user.passwordChanged) {
      // Soft reminder once per session
      if (!window._adminPwdReminded) {
        window._adminPwdReminded = true;
        setTimeout(() => {
          alert('Security tip: You are using the default admin password.\n\nPlease go to Account → Change Password and set a new password.');
        }, 600);
      }
    }
  }, 100);
}, true);

// =====================================================
// PARENT REGISTRATION
// =====================================================

function openEmailVerifyModal(hintText) {
  return new Promise((resolve) => {
    const modal = document.getElementById('modal-email-verify');
    const input = document.getElementById('email-verify-code');
    const status = document.getElementById('email-verify-status');
    const hint = document.getElementById('email-verify-hint');
    const btnOk = document.getElementById('btn-email-verify-submit');
    const btnCancel = document.getElementById('btn-email-verify-cancel');
    if (!modal || !input) {
      const fallback = window.prompt(hintText || 'Enter the 6-digit verification code from your email:');
      resolve(fallback ? String(fallback).trim() : null);
      return;
    }
    if (hint && hintText) hint.textContent = hintText;
    input.value = '';
    if (status) status.textContent = '';
    modal.classList.remove('hidden');
    // Persist across visibility changes (user leaves to email app)
    try { sessionStorage.setItem('7k_email_verify_open', '1'); } catch (_) {}
    setTimeout(() => input.focus(), 120);

    function cleanup(val) {
      modal.classList.add('hidden');
      try { sessionStorage.removeItem('7k_email_verify_open'); } catch (_) {}
      btnOk && btnOk.removeEventListener('click', onOk);
      btnCancel && btnCancel.removeEventListener('click', onCancel);
      input && input.removeEventListener('keydown', onKey);
      resolve(val);
    }
    function onOk() {
      const code = String(input.value || '').trim();
      if (!code || code.length < 4) {
        if (status) status.textContent = 'Please enter the code from your email.';
        input.focus();
        return;
      }
      cleanup(code);
    }
    function onCancel() { cleanup(null); }
    function onKey(e) { if (e.key === 'Enter') onOk(); }
    btnOk && btnOk.addEventListener('click', onOk);
    btnCancel && btnCancel.addEventListener('click', onCancel);
    input && input.addEventListener('keydown', onKey);
  });
}
// Restore verify modal if page was backgrounded while waiting for code
(function restoreEmailVerifyIfNeeded() {
  try {
    if (sessionStorage.getItem('7k_email_verify_open') === '1') {
      const modal = document.getElementById('modal-email-verify');
      if (modal) modal.classList.remove('hidden');
    }
  } catch (_) {}
})();

document.getElementById('form-register-parent')?.addEventListener('submit', async (e) => {
  e.preventDefault();
  const fullName = document.getElementById('preg-fullname').value.trim();
  const email = (document.getElementById('preg-email')?.value || '').trim();
  const phone = (document.getElementById('preg-phone')?.value || '').trim();
  const username = document.getElementById('preg-username').value.trim().toLowerCase();
  const password = document.getElementById('preg-password').value;
  const password2 = document.getElementById('preg-password2').value;
  const kidCode = (document.getElementById('preg-kid-code')?.value || '').trim().toUpperCase();

  if (!fullName || !username || !password) {
    alert('Please fill required fields');
    return;
  }
  if (!email) {
    alert('Email is required for parent registration (used for two-factor verification).');
    return;
  }
  if (password !== password2) {
    alert('Passwords do not match');
    return;
  }
  if (password.length < 8) {
    alert('Password must be at least 8 characters');
    return;
  }
  const privacyAccepted = !!document.getElementById('preg-privacy')?.checked;
  const parentalConsent = !!document.getElementById('preg-parental-consent')?.checked;
  if (!privacyAccepted || !parentalConsent) {
    alert('Please accept the Privacy Policy and parental consent to create a parent account.');
    return;
  }
  try {
    let verificationCode = null;
    const regPayload = { role: 'parent', fullName, email, phone, username, password, kidCode, privacyAccepted, parentalConsent };
    // First attempt may return requiresVerification
    let response = await fetch('/api/auth/register', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(regPayload)
    });
    let result = await response.json();
    if (response.status === 202 && result.requiresVerification) {
      // Persistent modal — stays open if user leaves to check email
      verificationCode = await openEmailVerifyModal(
        result.message || 'A verification code was sent to your email. Enter it below. You can switch apps to open your inbox — this dialog stays open.'
      );
      if (!verificationCode) { alert('Verification cancelled.'); return; }
      response = await fetch('/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...regPayload, verificationCode })
      });
      result = await response.json();
    }
    if (!response.ok) { alert(result.error || 'Parent registration failed'); return; }
    localStorage.setItem('sevenk_jwt', result.token);
    DB.users.push(result.user); DB.currentUser = result.user;
    await syncFamilyFromServer();
    e.target.reset();
    alert('Parent account created and email verified. You can now sign in on any device using your email/username and password.');
    document.querySelector('.tab[data-tab="login"]')?.click();
    const roleSel = document.getElementById('login-role'); if (roleSel) roleSel.value = 'parent';
    return;
  } catch (err) {
    alert('Server connection required to create a multi-device parent account with email verification.');
    return;
  }
});

// =====================================================
// PARENT REWARD EDITOR (only parents set ₦ amounts)
// =====================================================
function renderParentRewardsEditor() {
  const box = document.getElementById('parent-edit-rewards');
  if (!box) return;
  const parent = DB.currentUser;
  const kids = (parent && parent.linkedKids || []).map(id => (DB.users || []).find(u => u.id === id)).filter(Boolean);
  DB.kidActivityOverrides = DB.kidActivityOverrides || {};
  // Remember selected kid across re-renders
  if (!window._parentRewardKidId && kids[0]) window._parentRewardKidId = kids[0].id;
  if (window._parentRewardKidId && !kids.find(k => k.id === window._parentRewardKidId)) {
    window._parentRewardKidId = kids[0] && kids[0].id;
  }
  const selectedKidId = window._parentRewardKidId || '';
  const overrides = (selectedKidId && DB.kidActivityOverrides[selectedKidId]) || {};

  const acts = (DB.activities || []).slice(0, 50);
  const kidOptions = kids.length
    ? kids.map(k => `<option value="${k.id}" ${k.id === selectedKidId ? 'selected' : ''}>${k.fullName || k.username}</option>`).join('')
    : '<option value="">No linked kids</option>';

  box.innerHTML = `
    <h4 style="margin-bottom:0.5rem">Set / Edit Reward Amounts</h4>
    <p class="hint">Reward amounts are shared. <strong>Add / remove activities per child</strong> using the selector — changes apply only to that kid’s spinning disc, not all children.</p>
    <div class="form-group" style="margin-bottom:0.8rem">
      <label>Child for activity list</label>
      <select id="parent-reward-kid-select">${kidOptions}</select>
    </div>
    <div style="margin-bottom:0.8rem;display:flex;gap:0.4rem;flex-wrap:wrap">
      <input type="text" id="parent-new-act-title" placeholder="New activity title" style="flex:1;min-width:140px" />
      <input type="number" id="parent-new-act-reward" min="0" step="10" value="50" style="width:90px" placeholder="₦" />
      <button type="button" class="btn btn-sm btn-primary" id="btn-parent-add-act-kid">Add for this child</button>
    </div>
  ` + (acts.length ? acts.map(a => {
    const onForKid = overrides[a.id] === true ? true : (overrides[a.id] === false ? false : a.active !== false);
    return `
    <div class="reward-edit-row" data-id="${a.id}">
      <span style="flex:1;min-width:140px"><strong>${a.title}</strong><br><small>${a.category || ''}${a.needsReward ? ' · needs reward' : ''}</small></span>
      <input type="number" min="0" step="10" value="${a.reward || 0}" class="reward-input" data-id="${a.id}" />
      <button class="btn btn-sm btn-primary btn-save-reward" data-id="${a.id}">Save ₦</button>
      <button class="btn btn-sm ${onForKid ? 'btn-secondary' : 'btn-primary'} btn-toggle-kid-act" data-id="${a.id}" data-on="${onForKid ? '1' : '0'}">${onForKid ? 'Remove for child' : 'Add for child'}</button>
      <button class="btn btn-sm btn-secondary btn-toggle-act" data-id="${a.id}" title="Global for all kids">${a.active !== false ? 'Disable all' : 'Enable all'}</button>
    </div>`;
  }).join('') : '<p class="hint">No activities yet.</p>');

  document.getElementById('parent-reward-kid-select')?.addEventListener('change', (e) => {
    window._parentRewardKidId = e.target.value;
    renderParentRewardsEditor();
  });

  document.getElementById('btn-parent-add-act-kid')?.addEventListener('click', () => {
    const title = (document.getElementById('parent-new-act-title')?.value || '').trim();
    const reward = Number(document.getElementById('parent-new-act-reward')?.value) || 0;
    if (!title) return alert('Enter an activity title');
    if (!selectedKidId) return alert('Select a child first');
    const id = 'custom_' + Date.now().toString(36);
    DB.activities = DB.activities || [];
    DB.activities.push({ id, category: 'Custom', title, desc: 'Added by parent', reward, active: true });
    DB.kidActivityOverrides[selectedKidId] = DB.kidActivityOverrides[selectedKidId] || {};
    DB.kidActivityOverrides[selectedKidId][id] = true;
    // Ensure other kids don't auto-get it unless global active — keep global active but others can remove
    saveData(DB);
    renderParentRewardsEditor();
    alert('Activity added for this child.');
  });

  box.querySelectorAll('.btn-save-reward').forEach(btn => {
    btn.addEventListener('click', () => {
      const id = btn.dataset.id;
      const input = box.querySelector(`.reward-input[data-id="${id}"]`);
      const act = DB.activities.find(a => a.id === id);
      if (!act || !input) return;
      act.reward = Number(input.value) || 0;
      act.needsReward = false;
      if (act.reward > 0) act.active = true;
      saveData(DB);
      renderParentRewardsEditor();
      alert('Reward updated to ₦' + act.reward);
    });
  });
  box.querySelectorAll('.btn-toggle-kid-act').forEach(btn => {
    btn.addEventListener('click', () => {
      if (!selectedKidId) return alert('Select a child first');
      const id = btn.dataset.id;
      DB.kidActivityOverrides[selectedKidId] = DB.kidActivityOverrides[selectedKidId] || {};
      const currentlyOn = btn.dataset.on === '1';
      DB.kidActivityOverrides[selectedKidId][id] = !currentlyOn;
      saveData(DB);
      renderParentRewardsEditor();
      if (typeof renderActivitiesGrid === 'function') renderActivitiesGrid('all');
    });
  });
  box.querySelectorAll('.btn-toggle-act').forEach(btn => {
    btn.addEventListener('click', () => {
      const act = DB.activities.find(a => a.id === btn.dataset.id);
      if (!act) return;
      act.active = act.active === false ? true : false;
      saveData(DB);
      renderParentRewardsEditor();
      if (typeof renderActivitiesGrid === 'function') renderActivitiesGrid('all');
    });
  });
}

// =====================================================
// WELCOME PAGE: STATIC ARTWORK (NO VIDEO)
// =====================================================
const DEFAULT_WELCOME_YT = ''; // Landing page uses static artwork; welcome video playback is disabled.

function updateWelcomeVideo() {
  if (window.SevenKPlayers && window.SevenKPlayers.refreshWelcome) {
    window.SevenKPlayers.refreshWelcome();
  }
}

// =====================================================
// READING PROGRESS + BOOK QUIZ
// =====================================================
function markBookProgress(bookId, percent) {
  if (!DB.currentUser) return;
  DB.readingProgress = DB.readingProgress || {};
  const key = DB.currentUser.id;
  DB.readingProgress[key] = DB.readingProgress[key] || {};
  DB.readingProgress[key][bookId] = {
    percent: Math.min(100, Math.max(0, percent)),
    updatedAt: new Date().toISOString()
  };
  saveData(DB);
}

function openBookQuiz(bookId) {
  const book = (DB.books || []).find(b => b.id === bookId);
  if (!book) return;
  const qs = book.quiz || [];
  if (!qs.length) {
    alert('No comprehension questions for this book yet.');
    return;
  }
  let score = 0;
  const answers = [];
  qs.forEach((q, i) => {
    const ans = prompt((i + 1) + '. ' + q.question + (q.hint ? '\n(Hint: ' + q.hint + ')' : ''), '');
    answers.push(ans || '');
    if (ans && q.answer && ans.trim().toLowerCase() === String(q.answer).trim().toLowerCase()) score++;
  });
  const pct = Math.round((score / qs.length) * 100);
  markBookProgress(bookId, Math.max(pct, (DB.readingProgress?.[DB.currentUser.id]?.[bookId]?.percent || 0)));
  alert('Quiz score: ' + score + ' / ' + qs.length + ' (' + pct + '%)');
}

// Hook book open to track reading
// openBook is defined with global reader + progress; expose for onclick
window.openBook = openBook;


// =====================================================
// PRACTICE EXAMS
// =====================================================
let _examState = null;

function getExamQuestionsForSubject(subject) {
  const fromAdmin = (DB.examQuestions || []).filter(q => (q.subject || '').toLowerCase() === subject.toLowerCase());
  if (fromAdmin.length) return fromAdmin;
  // Prefer expanded DEFAULT_QUESTIONS (British Key Stage tagged)
  const fromDefault = (DB.questions || DEFAULT_QUESTIONS || []).filter(q => (q.subject || '').toLowerCase() === subject.toLowerCase());
  if (fromDefault.length) {
    return fromDefault.map(q => ({
      type: q.hasDrawing ? 'subjective' : 'objective',
      question: q.question,
      answer: q.answer,
      keyStage: q.keyStage,
      grade: q.grade,
      year: q.year,
      hasDrawing: q.hasDrawing
    }));
  }
  // Fallback sample bank
  const samples = {
    Maths: [
      { type: 'objective', question: 'What is 12 × 8?', options: ['86', '96', '106', '88'], answer: '96' },
      { type: 'objective', question: 'What is 1/2 of 18?', options: ['6', '8', '9', '12'], answer: '9' }
    ],
    English: [
      { type: 'objective', question: 'Choose the correct spelling:', options: ['Recieve', 'Receive', 'Receeve', 'Receve'], answer: 'Receive' }
    ],
    Science: [
      { type: 'objective', question: 'Water freezes at:', options: ['0°C', '100°C', '50°C', '10°C'], answer: '0°C' }
    ]
  };
  return samples[subject] || samples.Maths;
}

document.getElementById('btn-start-exam')?.addEventListener('click', () => {
  const subject = document.getElementById('exam-subject')?.value;
  let count = Number(document.getElementById('exam-count')?.value) || 10;
  count = Math.min(50, Math.max(1, count));
  if (!subject) { alert('Select a subject'); return; }
  const examYear = document.getElementById('exam-year')?.value || 'KS2';
  const examGrade = document.getElementById('exam-grade')?.value || 'Core';
  let bank = getExamQuestionsForSubject(subject).filter(q => {
    const ksMatch = !q.keyStage || q.keyStage === examYear || String(q.year) === String(examYear);
    const gradeMatch = !q.grade || q.grade === examGrade || (examGrade === 'Higher' && q.grade === 'Advanced');
    return ksMatch && gradeMatch;
  });
  // pad by repeating if fewer than count
  while (bank.length < count && bank.length > 0) bank = bank.concat(bank);
  bank = bank.slice(0, count).map((q, i) => ({ ...q, _i: i, userAnswer: '' }));
  if (!bank.length) { alert(`No questions are available for ${examYear} · ${examGrade} in ${subject}. Ask an administrator to add questions for this Key Stage.`); return; }
  _examState = { subject, year: examYear, grade: examGrade, questions: bank, index: 0 };
  document.getElementById('exam-area')?.classList.remove('hidden');
  document.getElementById('exam-result')?.classList.add('hidden');
  renderExamQuestion();
});

function renderExamQuestion() {
  if (!_examState) return;
  const q = _examState.questions[_examState.index];
  const box = document.getElementById('exam-question-box');
  const prog = document.getElementById('exam-progress');
  if (prog) prog.textContent = `Question ${_examState.index + 1} of ${_examState.questions.length} · ${_examState.subject}`;
  if (!box || !q) return;
  let html = `<p><strong>${q.question}</strong></p><p class="hint">Type: ${q.type || 'objective'}</p>`;
  if (q.type === 'objective' && q.options) {
    const opts = Array.isArray(q.options) ? q.options : String(q.options).split('\n').filter(Boolean);
    html += opts.map((o, i) => `
      <label style="display:block;margin:0.35rem 0">
        <input type="radio" name="exam-opt" value="${String(o).replace(/"/g, '&quot;')}" ${q.userAnswer === o ? 'checked' : ''}/> ${o}
      </label>`).join('');
  } else if (q.type === 'oral') {
    html += `<p class="hint">Speak your answer, then type a short summary below.</p>
      <textarea id="exam-text-ans" rows="3">${q.userAnswer || ''}</textarea>
      <button type="button" class="btn btn-sm btn-secondary" id="btn-exam-voice" style="margin-top:0.4rem">🎤 Voice input</button>`;
  } else {
    html += `<textarea id="exam-text-ans" rows="4" placeholder="Write your answer...">${q.userAnswer || ''}</textarea>`;
  }
  box.innerHTML = html;
  box.querySelectorAll('input[name="exam-opt"]').forEach(r => {
    r.addEventListener('change', () => { q.userAnswer = r.value; });
  });
  const ta = document.getElementById('exam-text-ans');
  if (ta) ta.addEventListener('input', () => { q.userAnswer = ta.value; });
  document.getElementById('btn-exam-voice')?.addEventListener('click', () => {
    const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SR) { alert('Voice input not supported on this browser'); return; }
    const rec = new SR();
    rec.lang = 'en-US';
    rec.onresult = (ev) => {
      const text = ev.results[0][0].transcript;
      q.userAnswer = (q.userAnswer ? q.userAnswer + ' ' : '') + text;
      const t = document.getElementById('exam-text-ans');
      if (t) t.value = q.userAnswer;
    };
    rec.start();
  });
}

document.getElementById('btn-exam-next')?.addEventListener('click', () => {
  if (!_examState) return;
  if (_examState.index < _examState.questions.length - 1) {
    _examState.index++;
    renderExamQuestion();
  }
});
document.getElementById('btn-exam-prev')?.addEventListener('click', () => {
  if (!_examState) return;
  if (_examState.index > 0) {
    _examState.index--;
    renderExamQuestion();
  }
});
document.getElementById('btn-exam-submit')?.addEventListener('click', () => {
  if (!_examState) return;
  let scored = 0, total = 0;
  _examState.questions.forEach(q => {
    if (q.type === 'objective' && q.answer) {
      total++;
      if ((q.userAnswer || '').trim().toLowerCase() === String(q.answer).trim().toLowerCase()) scored++;
    }
  });
  const pct = total ? Math.round((scored / total) * 100) : 0;
  const result = document.getElementById('exam-result');
  if (result) {
    result.classList.remove('hidden');
    const award = pct > 90 ? 'Diamond' : pct >= 85 ? 'Gold' : pct >= 75 ? 'Silver' : pct >= 60 ? 'Bronze' : 'Keep Practising';
    const awardIcon = ({Diamond:'💎',Gold:'🥇',Silver:'🥈',Bronze:'🥉'})[award] || '🌱';
    result.innerHTML = `<div class="score-showcase">
      <div class="score-medal ${award.toLowerCase().replace(' ','-')}">${awardIcon}<span>${award}</span></div>
      <div class="score-main"><div class="score-number">${pct}%</div><p>Objective score · ${scored} correct out of ${total}</p>
      <div class="score-track"><span style="width:${pct}%"></span></div></div>
      <div class="score-bars"><div><i style="height:${pct}%"></i><b>${pct}%</b><small>Your score</small></div><div><i style="height:60%"></i><b>60%</b><small>Bronze</small></div><div><i style="height:75%"></i><b>75%</b><small>Silver</small></div><div><i style="height:85%"></i><b>85%</b><small>Gold</small></div><div><i style="height:91%"></i><b>90%+</b><small>Diamond</small></div></div>
      <p class="hint">Subjective/oral answers are saved for parent/teacher review. Awards are based on objectively marked questions only.</p></div>`;
  }
  DB.examAttempts = DB.examAttempts || [];
  DB.examAttempts.push({
    id: 'ex' + Date.now(),
    userId: DB.currentUser?.id,
    subject: _examState.subject, year: _examState.year, grade: _examState.grade, award: pct > 90 ? 'Diamond' : pct >= 85 ? 'Gold' : pct >= 75 ? 'Silver' : pct >= 60 ? 'Bronze' : 'Keep Practising',
    scored, total, pct,
    answers: _examState.questions.map(q => ({ q: q.question, a: q.userAnswer, type: q.type })),
    at: new Date().toISOString()
  });
  saveData(DB);
});

// Admin add exam question
document.getElementById('form-add-exam-q')?.addEventListener('submit', (e) => {
  e.preventDefault();
  const subject = document.getElementById('examq-subject').value.trim();
  const type = document.getElementById('examq-type').value;
  const question = document.getElementById('examq-text').value.trim();
  const optionsRaw = document.getElementById('examq-options').value.trim();
  const answer = document.getElementById('examq-answer').value.trim();
  if (!subject || !question) return;
  DB.examQuestions = DB.examQuestions || [];
  DB.examQuestions.push({
    id: 'eq' + Date.now(),
    subject, type, question,
    year: Number(document.getElementById('examq-year')?.value || 3),
    grade: document.getElementById('examq-grade')?.value || 'Core',
    options: optionsRaw ? optionsRaw.split(/\n/).map(s => s.trim()).filter(Boolean) : [],
    answer,
    createdAt: new Date().toISOString()
  });
  saveData(DB);
  e.target.reset();
  renderAdminExamList();
  alert('Exam question added');
});

function renderAdminExamList() {
  const list = document.getElementById('admin-exam-list');
  if (!list) return;
  const qs = DB.examQuestions || [];
  list.innerHTML = qs.length ? qs.slice().reverse().slice(0, 30).map(q =>
    `<div class="report-item"><div class="meta">Year ${q.year || '3–15'} · ${q.grade || 'All grades'} · ${q.subject} · ${q.type}</div><strong>${q.question}</strong></div>`
  ).join('') : '<p class="hint">No exam questions yet.</p>';
}

// =====================================================
// PRACTICE EXAM bulk text import / export (mirror Quiz Competition + Videos)
// =====================================================
function examBankToText(qs, forAi) {
  const header = forAi
    ? `# 7k Kids Practice Exam bank
# Instruct the AI: Replace with FRESH exam-standard questions in the same format.
# LEVEL must be KS1, KS2, KS3 or KS4.
# SUBJECT one of: Mathematics, English, Science, Biology, Geography, History, Civic Education, Computer Science, French, Spanish, Igbo, Yoruba, Hausa, Efik, Chinese
# TYPE: objective | subjective | oral
# For objective include A/B/C/D lines. ANSWER is required.
# Return ONLY the blocks below.

`
    : `# 7k Kids Practice Exam bank
# Exported ${new Date().toISOString().slice(0, 10)}
# Format: LEVEL / GRADE / SUBJECT / TYPE / QUESTION / A–D (optional) / ANSWER
# Blank line between items.

`;
  const body = (qs || []).map(q => {
    const lines = [
      `LEVEL: ${q.keyStage || q.year || q.level || 'KS2'}`,
      `GRADE: ${q.grade || 'Core'}`,
      `SUBJECT: ${q.subject || 'Mathematics'}`,
      `TYPE: ${q.type || 'objective'}`,
      `QUESTION: ${q.question || ''}`
    ];
    const opts = q.options || [];
    if (opts.length) {
      const letters = ['A', 'B', 'C', 'D', 'E', 'F'];
      opts.forEach((o, i) => {
        const text = typeof o === 'string' ? o : (o.text || o);
        const letter = (typeof o === 'object' && o.letter) ? o.letter : letters[i] || String(i + 1);
        // strip leading "A)" if already present
        const clean = String(text).replace(/^[A-F][\)\.\:]\s*/i, '');
        lines.push(`${letter}: ${clean}`);
      });
    }
    lines.push(`ANSWER: ${q.answer || ''}`);
    return lines.join('\n');
  }).join('\n\n');
  return header + body + '\n';
}

function parseExamText(text) {
  const blocks = String(text || '').split(/\n\s*\n+/);
  const out = [];
  const allowedLevels = new Set(['KS1', 'KS2', 'KS3', 'KS4']);
  for (const block of blocks) {
    const lines = block.split(/\r?\n/).map(l => l.trim()).filter(l => l && !l.startsWith('#'));
    if (!lines.length) continue;
    const map = {};
    const optionMap = {};
    for (const line of lines) {
      const m = line.match(/^(LEVEL|GRADE|SUBJECT|TYPE|QUESTION|ANSWER|A|B|C|D|E|F)\s*:\s*(.*)$/i);
      if (m) {
        const key = m[1].toUpperCase();
        const val = m[2].trim();
        if (['A','B','C','D','E','F'].includes(key)) optionMap[key] = val;
        else map[key] = val;
      }
    }
    if (!map.QUESTION || !map.ANSWER) continue;
    let level = String(map.LEVEL || 'KS2').toUpperCase();
    if (!allowedLevels.has(level)) level = 'KS2';
    const options = ['A','B','C','D','E','F'].filter(L => optionMap[L]).map(L => optionMap[L]);
    out.push({
      id: 'eq' + Date.now() + '-' + out.length,
      subject: map.SUBJECT || 'Mathematics',
      type: (map.TYPE || (options.length ? 'objective' : 'subjective')).toLowerCase(),
      question: map.QUESTION,
      options,
      answer: map.ANSWER,
      keyStage: level,
      year: level,
      grade: map.GRADE || 'Core',
      createdAt: new Date().toISOString()
    });
  }
  return out;
}

document.getElementById('btn-download-exam-txt')?.addEventListener('click', () => {
  const qs = DB.examQuestions || [];
  downloadTextFile('7k-practice-exam-bank.txt', examBankToText(qs, false));
  const st = document.getElementById('exam-import-status');
  if (st) st.textContent = `Downloaded ${qs.length} practice exam questions.`;
});

document.getElementById('btn-download-exam-ai')?.addEventListener('click', () => {
  const qs = DB.examQuestions || [];
  downloadTextFile('7k-practice-exam-bank-for-AI.txt', examBankToText(qs, true));
  const st = document.getElementById('exam-import-status');
  if (st) st.textContent = 'Downloaded AI template. Ask an AI to replace questions, then upload the result.';
});

document.getElementById('exam-file-input')?.addEventListener('change', async (e) => {
  const file = e.target.files && e.target.files[0];
  e.target.value = '';
  if (!file) return;
  const st = document.getElementById('exam-import-status');
  try {
    const text = await file.text();
    const parsed = parseExamText(text);
    if (!parsed.length) {
      if (st) st.textContent = 'No valid questions found. Use LEVEL/SUBJECT/TYPE/QUESTION/ANSWER format.';
      alert('No valid practice exam questions found in that file.');
      return;
    }
    const ok = confirm(
      `Replace the entire Practice Exam bank with ${parsed.length} questions from this file?\n\n` +
      'This removes the previous admin exam questions. Cancel to keep the current bank.'
    );
    if (!ok) return;
    DB.examQuestions = parsed;
    saveData(DB);
    renderAdminExamList();
    if (st) st.textContent = `Reloaded ${parsed.length} practice exam questions. Old bank replaced.`;
    alert(`Practice Exam bank updated: ${parsed.length} questions loaded.`);
  } catch (err) {
    console.warn(err);
    if (st) st.textContent = 'Could not read file.';
    alert('Could not read that file.');
  }
});



// =====================================================
// DRAWING PAD
// =====================================================
(function initArtCanvas() {
  const canvas = document.getElementById('art-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  let drawing = false, erasing = false;
  const colorEl = document.getElementById('draw-color');
  const sizeEl = document.getElementById('draw-size');

  function pos(e) {
    const r = canvas.getBoundingClientRect();
    const t = e.touches ? e.touches[0] : e;
    return {
      x: (t.clientX - r.left) * (canvas.width / r.width),
      y: (t.clientY - r.top) * (canvas.height / r.height)
    };
  }
  function start(e) { e.preventDefault(); drawing = true; const p = pos(e); ctx.beginPath(); ctx.moveTo(p.x, p.y); }
  function move(e) {
    if (!drawing) return;
    e.preventDefault();
    const p = pos(e);
    ctx.lineWidth = Number(sizeEl?.value) || 4;
    ctx.lineCap = 'round';
    ctx.strokeStyle = erasing ? '#ffffff' : (colorEl?.value || '#000');
    ctx.lineTo(p.x, p.y);
    ctx.stroke();
  }
  function end() { drawing = false; }
  canvas.addEventListener('mousedown', start);
  canvas.addEventListener('mousemove', move);
  canvas.addEventListener('mouseup', end);
  canvas.addEventListener('mouseleave', end);
  canvas.addEventListener('touchstart', start, { passive: false });
  canvas.addEventListener('touchmove', move, { passive: false });
  canvas.addEventListener('touchend', end);

  document.getElementById('btn-draw-clear')?.addEventListener('click', () => {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
  });
  document.getElementById('btn-draw-eraser')?.addEventListener('click', () => {
    erasing = !erasing;
    document.getElementById('btn-draw-eraser').textContent = erasing ? 'Pen' : 'Eraser';
  });
  document.getElementById('btn-draw-save')?.addEventListener('click', () => {
    if (!DB.currentUser) return;
    DB.drawings = DB.drawings || [];
    DB.drawings.push({
      id: 'd' + Date.now(),
      userId: DB.currentUser.id,
      dataUrl: canvas.toDataURL('image/png'),
      at: new Date().toISOString()
    });
    saveData(DB);
    renderSavedDrawings();
    alert('Drawing saved!');
  });
  document.getElementById('draw-reference')?.addEventListener('change', (e) => {
    const map = { apple: '🍎', house: '🏠', tree: '🌳', cat: '🐱', star: '⭐', flower: '🌸', car: '🚗', fish: '🐟' };
    const prev = document.getElementById('draw-ref-preview');
    if (prev) prev.textContent = map[e.target.value] || '';
  });
})();

function renderSavedDrawings() {
  const box = document.getElementById('saved-drawings');
  if (!box || !DB.currentUser) return;
  const mine = (DB.drawings || []).filter(d => d.userId === DB.currentUser.id).slice(-12).reverse();
  box.innerHTML = mine.map(d => `<div class="user-card"><img src="${d.dataUrl}" alt="drawing" style="max-width:100%;border-radius:8px"/></div>`).join('');
}

// =====================================================
// ENGLISH WRITING
// =====================================================
document.getElementById('btn-save-writing')?.addEventListener('click', () => {
  if (!DB.currentUser) return;
  const type = document.getElementById('write-type')?.value || 'narrative';
  const title = (document.getElementById('write-title')?.value || '').trim();
  const body = (document.getElementById('write-body')?.value || '').trim();
  if (!body && type !== 'handwriting') { alert('Write something first'); return; }
  DB.writings = DB.writings || [];
  DB.writings.push({
    id: 'w' + Date.now(),
    userId: DB.currentUser.id,
    type, title, body: body || '[Handwriting board]',
    status: 'saved',
    at: new Date().toISOString()
  });
  saveData(DB);
  renderWritings();
  alert(type === 'book' ? 'Book draft saved!' : 'Writing saved!');
});

document.getElementById('btn-submit-writing-parent')?.addEventListener('click', () => {
  if (!DB.currentUser) return;
  if (DB.currentUser.role !== 'kid') { alert('Only kids submit writings to parents.'); return; }
  if (!DB.currentUser.parentId && !(DB.users || []).some(p => p.role === 'parent' && (p.linkedKids || []).includes(DB.currentUser.id))) {
    alert('Your profile must be linked to a parent before you can submit for scoring. Ask your parent to link your Unique Code.');
    return;
  }
  const type = document.getElementById('write-type')?.value || 'narrative';
  const title = (document.getElementById('write-title')?.value || '').trim() || (type === 'book' ? 'My Book' : 'Untitled');
  const body = (document.getElementById('write-body')?.value || '').trim();
  if (!body && type !== 'handwriting') { alert('Write something first'); return; }
  DB.writings = DB.writings || [];
  const entry = {
    id: 'w' + Date.now(),
    userId: DB.currentUser.id,
    kidName: DB.currentUser.fullName || DB.currentUser.username,
    type, title, body: body || '[Handwriting board]',
    status: 'submitted',
    score: null,
    correctionNote: '',
    at: new Date().toISOString(),
    submittedAt: new Date().toISOString()
  };
  // attach handwriting image if present
  const canvas = document.getElementById('hw-canvas');
  if (type === 'handwriting' && canvas) {
    try { entry.imageData = canvas.toDataURL('image/png'); } catch (e) {}
  }
  DB.writings.push(entry);
  saveData(DB);
  renderWritings();
  alert('Writing submitted to your parent for scoring! They can send a correction note back to you.');
});

document.getElementById('btn-clear-writing')?.addEventListener('click', () => {
  const t = document.getElementById('write-title');
  const b = document.getElementById('write-body');
  if (t) t.value = '';
  if (b) b.value = '';
});

function renderWritings() {
  const list = document.getElementById('writing-list');
  if (!list || !DB.currentUser) return;
  // Pull latest parent scores before rendering
  if (typeof syncFamilyFromServer === 'function' && localStorage.getItem('sevenk_jwt')) {
    // non-blocking refresh; render current data first then refresh
    syncFamilyFromServer().then(() => {
      // re-render only if still on write panel
      if (document.getElementById('panel-write')?.classList.contains('active')) {
        _renderWritingsList();
      }
    }).catch(() => {});
  }
  _renderWritingsList();
}

function _renderWritingsList() {
  const list = document.getElementById('writing-list');
  if (!list || !DB.currentUser) return;
  const mine = (DB.writings || []).filter(w => w.userId === DB.currentUser.id).slice().reverse().slice(0, 20);
  list.innerHTML = mine.length ? mine.map(w => {
    const statusBadge = w.status === 'scored'
      ? `<span style="background:#16a34a;color:#fff;padding:0.15rem 0.5rem;border-radius:999px;font-size:0.75rem">✓ Parent scored: ${w.score}/10</span>`
      : w.status === 'submitted'
        ? `<span style="background:#2563eb;color:#fff;padding:0.15rem 0.5rem;border-radius:999px;font-size:0.75rem">Submitted – waiting for parent</span>`
        : `<span style="background:#64748b;color:#fff;padding:0.15rem 0.5rem;border-radius:999px;font-size:0.75rem">Saved draft</span>`;
    const feedback = w.status === 'scored' ? `
      <div class="writing-parent-result" style="margin-top:0.75rem;padding:0.85rem;background:linear-gradient(180deg,#ECFDF5,#D1FAE5);border-radius:12px;border:1px solid #6EE7B7">
        <div style="font-weight:700;color:#065F46;margin-bottom:0.35rem">📋 Parent result for this writing</div>
        <div style="font-size:1.1rem;font-weight:800;color:#047857">Score: ${w.score}/10</div>
        ${w.correctionNote ? `<div style="margin-top:0.5rem;padding:0.55rem;background:#fff;border-radius:8px;border-left:3px solid #F59E0B"><strong>Correction / note:</strong><br><span style="white-space:pre-wrap">${escapeHtml(w.correctionNote)}</span></div>` : ''}
        ${w.grammarNote ? `<div style="margin-top:0.4rem;padding:0.55rem;background:#fff;border-radius:8px;border-left:3px solid #3B82F6"><strong>Spelling / grammar:</strong><br><span style="white-space:pre-wrap">${escapeHtml(w.grammarNote)}</span></div>` : ''}
        ${w.encouragement ? `<div style="margin-top:0.4rem;padding:0.55rem;background:#fff;border-radius:8px;border-left:3px solid #8B5CF6"><strong>Encouragement:</strong><br><span style="white-space:pre-wrap">${escapeHtml(w.encouragement)}</span></div>` : ''}
        <p class="hint" style="margin-top:0.4rem;margin-bottom:0">Scored ${w.scoredAt ? new Date(w.scoredAt).toLocaleString() : ''}</p>
      </div>` : (w.correctionNote ? `
      <div style="margin-top:0.5rem;padding:0.6rem;background:#FEF3C7;border-radius:8px;border-left:3px solid #F59E0B"><strong>Parent note:</strong> ${escapeHtml(w.correctionNote)}</div>` : '');
    return `
    <div class="report-item" data-writing-id="${w.id}">
      <div class="meta">${escapeHtml(w.type || '')} · ${new Date(w.at).toLocaleString()} ${statusBadge}</div>
      <strong>${escapeHtml(w.title || 'Untitled')}</strong>
      <p style="white-space:pre-wrap;font-size:0.9rem;margin-top:0.4rem">${escapeHtml((w.body || '').slice(0, 500))}${(w.body || '').length > 500 ? '…' : ''}</p>
      ${w.imageData ? `<img src="${w.imageData}" alt="Handwriting" style="max-width:100%;margin-top:0.5rem;border-radius:8px;border:1px solid #e2e8f0" />` : ''}
      ${feedback}
    </div>`;
  }).join('') : '<p class="hint">No saved writings yet. Try "Write a Book" or submit one to your parent!</p>';
}

function escapeHtml(s) {
  return String(s || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

function renderParentWritings() {
  const list = document.getElementById('parent-writings-list');
  if (!list || !DB.currentUser || DB.currentUser.role !== 'parent') return;
  if (typeof syncFamilyFromServer === 'function' && localStorage.getItem('sevenk_jwt')) {
    syncFamilyFromServer().then(() => { if (document.getElementById('panel-writings-p')?.classList.contains('active')) _renderParentWritingsList(); }).catch(() => {});
  }
  _renderParentWritingsList();
}

function _renderParentWritingsList() {
  const list = document.getElementById('parent-writings-list');
  if (!list || !DB.currentUser || DB.currentUser.role !== 'parent') return;
  const linked = DB.currentUser.linkedKids || [];
  const items = (DB.writings || []).filter(w => linked.includes(w.userId) && (w.status === 'submitted' || w.status === 'scored')).slice().reverse().slice(0, 40);
  if (!items.length) {
    list.innerHTML = '<p class="hint">No writings submitted by your kids yet. Kids can use English Writing → Submit to Parent for Scoring.</p>';
    return;
  }
  list.innerHTML = items.map(w => {
    const kid = (DB.users || []).find(u => u.id === w.userId);
    const name = w.kidName || kid?.fullName || kid?.username || 'Kid';
    const scored = w.status === 'scored';
    return `
    <div class="report-item" id="pw-${w.id}" style="border:${scored ? '1px solid #86EFAC' : '1px solid #93C5FD'}">
      <div class="meta">${escapeHtml(name)} · ${escapeHtml(w.type || '')} · ${new Date(w.submittedAt || w.at).toLocaleString()}
        ${scored ? '<span style="background:#16a34a;color:#fff;padding:0.1rem 0.45rem;border-radius:999px;font-size:0.75rem;margin-left:0.35rem">Already scored</span>' : '<span style="background:#2563eb;color:#fff;padding:0.1rem 0.45rem;border-radius:999px;font-size:0.75rem;margin-left:0.35rem">Needs scoring</span>'}
      </div>
      <strong>${escapeHtml(w.title || 'Untitled')}</strong>
      <details style="margin-top:0.5rem" open>
        <summary style="cursor:pointer;font-weight:600">Full writing</summary>
        <p style="white-space:pre-wrap;font-size:0.92rem;margin-top:0.4rem;padding:0.6rem;background:#F8FAFC;border-radius:8px">${escapeHtml(w.body || '')}</p>
      </details>
      ${w.imageData ? `<img src="${w.imageData}" alt="Handwriting" style="max-width:100%;margin-top:0.5rem;border-radius:8px;border:1px solid #e2e8f0" />` : ''}
      <div class="withdraw-box" style="margin-top:0.9rem;background:#F0FDF4;border-color:#86EFAC">
        <p style="font-weight:700;margin-bottom:0.5rem">Score &amp; send feedback to ${escapeHtml(name)}</p>
        <div class="form-group">
          <label>Score (0–10) *</label>
          <input type="number" id="score-${w.id}" min="0" max="10" step="1" value="${w.score != null ? w.score : ''}" required style="width:100px" />
        </div>
        <div class="form-group">
          <label>Correction / improvement note (shown to the child under this writing)</label>
          <textarea id="note-${w.id}" rows="3" placeholder="e.g. Good structure. Check capital letters at the start of sentences. Try a stronger ending.">${escapeHtml(w.correctionNote || '')}</textarea>
        </div>
        <div class="form-group">
          <label>Spelling / grammar notes (optional)</label>
          <textarea id="grammar-${w.id}" rows="2" placeholder="e.g. 'recieve' → 'receive'; 'there' vs 'their'">${escapeHtml(w.grammarNote || '')}</textarea>
        </div>
        <div class="form-group">
          <label>Encouragement (optional)</label>
          <textarea id="encourage-${w.id}" rows="2" placeholder="e.g. Proud of your effort — keep writing every day!">${escapeHtml(w.encouragement || '')}</textarea>
        </div>
        <button type="button" class="btn btn-success" onclick="scoreWriting('${w.id}')">${scored ? 'Update &amp; re-send feedback' : 'Send score &amp; feedback to child'}</button>
        <p id="pw-status-${w.id}" class="hint" style="margin-top:0.4rem"></p>
      </div>
    </div>`;
  }).join('');
}

window.scoreWriting = async function(id) {
  const w = (DB.writings || []).find(x => x.id === id);
  if (!w) { alert('Writing not found'); return; }
  const scoreEl = document.getElementById('score-' + id);
  const noteEl = document.getElementById('note-' + id);
  const grammarEl = document.getElementById('grammar-' + id);
  const encourageEl = document.getElementById('encourage-' + id);
  const statusEl = document.getElementById('pw-status-' + id);
  const score = Number(scoreEl?.value);
  if (scoreEl?.value === '' || isNaN(score) || score < 0 || score > 10) {
    if (statusEl) statusEl.textContent = 'Please enter a score from 0 to 10.';
    alert('Enter a score from 0 to 10');
    return;
  }
  const note = (noteEl?.value || '').trim();
  if (!note) {
    if (statusEl) statusEl.textContent = 'Please add at least a short correction or encouragement note.';
    alert('Please write a correction or feedback note for your child.');
    return;
  }
  w.score = score;
  w.correctionNote = note;
  w.grammarNote = (grammarEl?.value || '').trim();
  w.encouragement = (encourageEl?.value || '').trim();
  w.status = 'scored';
  w.scoredAt = new Date().toISOString();
  w.scoredBy = DB.currentUser?.id;
  w.scoredByName = DB.currentUser?.fullName || DB.currentUser?.username || 'Parent';
  // Ensure writings array is the source of truth
  const idx = (DB.writings || []).findIndex(x => x.id === id);
  if (idx >= 0) DB.writings[idx] = w;
  saveData(DB);
  if (typeof syncFamilyToServer === 'function') {
    try { await syncFamilyToServer(DB); } catch (e) { console.warn(e); }
  }
  if (statusEl) statusEl.textContent = 'Saved. Your child will see this score and notes under this writing on their English Writing page.';
  renderParentWritings();
  alert('Score and feedback saved. Your child will see them under this specific writing on their saved essays page.');
};

// =====================================================
// LANGUAGES & SKILLS LIBRARY FILTER
// =====================================================
const LANG_SUBJECTS = ['English','French','Spanish','Igbo','Yoruba','Hausa','Efik','Chinese','Skill - Coding','Skill - Cooking','Skill - Craft','Skill - Music','Skill - Farming','Story'];

function renderLanguageBooks() {
  const filters = document.getElementById('lang-filters');
  const list = document.getElementById('lang-books-list');
  if (!filters || !list) return;
  filters.innerHTML = ['All', ...LANG_SUBJECTS].map(s =>
    `<button class="cat-btn${s === 'All' ? ' active' : ''}" data-lang="${s}">${s}</button>`
  ).join('');
  const show = (subject) => {
    let books = DB.books || [];
    if (subject && subject !== 'All') {
      books = books.filter(b => (b.subject || '').toLowerCase().includes(subject.toLowerCase().replace('Skill - ', '').toLowerCase())
        || (b.subject || '') === subject);
    }
    // Also show language-tagged defaults if empty
    list.innerHTML = books.length ? books.map(b => `
      <div class="activity-card">
        <h4>${b.title}</h4>
        <p>${b.subject || ''} · ${b.author || ''}</p>
        <button class="btn btn-sm btn-primary" onclick="openBook('${b.id}')">Read</button>
      </div>`).join('') : '<p class="hint">No books in this category yet. Admin can add language and skill books.</p>';
  };
  show('All');
  filters.querySelectorAll('.cat-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      filters.querySelectorAll('.cat-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      show(btn.dataset.lang);
    });
  });
}

// Enhance book add to parse quiz lines and file metadata
document.getElementById('form-add-book')?.addEventListener('submit', function bookQuizHook(e) {
  setTimeout(() => {
    const quizRaw = (document.getElementById('book-questions')?.value || '').trim();
    if (!quizRaw || !DB.books?.length) return;
    const last = DB.books[DB.books.length - 1];
    if (!last) return;
    last.quiz = quizRaw.split(/\n/).map(line => {
      const parts = line.split('|').map(s => s.trim());
      return { question: parts[0], answer: parts[1] || '' };
    }).filter(q => q.question);
    saveData(DB);
  }, 50);
}, true);

// Seed a few language/skill sample books once
(function seedLanguageBooks() {
  DB.books = DB.books || [];
  const samples = [
    { id: 'bible_holy', subject: 'Character', title: 'The Holy Bible (Selected Readings)', author: 'Scripture', content: `In the beginning God created the heaven and the earth.\n\nAnd God said, Let there be light: and there was light.\n\nThe Lord is my shepherd; I shall not want.\nHe maketh me to lie down in green pastures: he leadeth me beside the still waters.\nHe restoreth my soul.\n\nFor God so loved the world, that he gave his only begotten Son, that whosoever believeth in him should not perish, but have everlasting life.\n\nLove your enemies, bless them that curse you, do good to them that hate you.\n\nLet the little children come to me, and do not hinder them, for the kingdom of heaven belongs to such as these.\n\nBe strong and courageous. Do not be afraid; do not be discouraged, for the Lord your God will be with you wherever you go.\n\n(Selected public-domain style readings for family devotion. Parents may guide further study from a preferred Bible translation.)` },
    { id: 'lang_fr1', subject: 'French', title: 'Bonjour! Basic French Greetings', author: '7k Languages', content: 'Bonjour means Hello.\nMerci means Thank you.\nAu revoir means Goodbye.\nPractice saying them every day.' },
    { id: 'lang_es1', subject: 'Spanish', title: 'Hola! Spanish for Kids', author: '7k Languages', content: 'Hola = Hello\nGracias = Thank you\nAdiós = Goodbye\nPor favor = Please' },
    { id: 'lang_ig1', subject: 'Igbo', title: 'Igbo Greetings', author: '7k Languages', content: 'Ndewo = Hello\nDaalụ = Thank you\nKedu? = How are you?' },
    { id: 'lang_yo1', subject: 'Yoruba', title: 'Yoruba Greetings', author: '7k Languages', content: 'Bawo = Hello\nE se = Thank you\nO daaro = Good night' },
    { id: 'lang_ha1', subject: 'Hausa', title: 'Hausa Greetings', author: '7k Languages', content: 'Sannu = Hello\nNa gode = Thank you\nIna kwana = Good morning' },
    { id: 'lang_ef1', subject: 'Efik', title: 'Efik Greetings', author: '7k Languages', content: 'Mókóm = Welcome / Greetings\nSósóngó = Thank you' },
    { id: 'lang_zh1', subject: 'Chinese', title: 'Chinese Basics (Pinyin)', author: '7k Languages', content: 'Nǐ hǎo = Hello\nXièxiè = Thank you\nZàijiàn = Goodbye' },
    { id: 'skill_code1', subject: 'Skill - Coding', title: 'What is Coding?', author: '7k Skills', content: 'Coding is how we give instructions to computers.\nA sequence of steps is called an algorithm.\nStart with simple steps: make a sandwich algorithm!' },
    { id: 'skill_cook1', subject: 'Skill - Cooking', title: 'Kitchen Safety for Kids', author: '7k Skills', content: 'Always ask an adult before using the stove.\nWash your hands first.\nKeep handles turned inward.' }
  ];
  let added = 0;
  samples.forEach(s => {
    const existing = DB.books.find(b => b.id === s.id);
    if (!existing) {
      DB.books.push({ ...s, quiz: [] });
      added++;
    } else if (!existing.content) {
      existing.content = s.content;
      existing.title = s.title;
      existing.subject = s.subject;
      added++;
    }
  });
  if (added) saveData(DB);
})();

// Refresh new panels when kid opens related tabs
document.querySelectorAll('.dash-tab').forEach(tab => {
  tab.addEventListener('click', () => {
    const p = tab.dataset.panel;
    if (p === 'languages') renderLanguageBooks();
    if (p === 'write') renderWritings();
    if (p === 'draw') renderSavedDrawings();
    if (p === 'exams') {
      const hist = document.getElementById('exam-history');
      if (hist && DB.currentUser) {
        const mine = (DB.examAttempts || []).filter(a => a.userId === DB.currentUser.id).slice(-5).reverse();
        hist.innerHTML = mine.length ? '<h3>Recent attempts</h3>' + mine.map(a =>
          `<div class="report-item"><div class="meta">${new Date(a.at).toLocaleString()}</div>${a.subject}: ${a.scored}/${a.total} (${a.pct}%)</div>`
        ).join('') : '';
      }
    }
  });
});

// Call update welcome on load
/* static landing artwork; no welcome video */
try { renderAdminExamList(); } catch (e) {}

console.log('7k Kid major upgrade loaded: parent register, rewards, exams, draw, write, languages');

// =====================================================
// ADMIN: Download / Export YouTube links file
// =====================================================
function buildVideoLinksText() {
  const lines = (DB.videos || []).map(v => {
    const url = v.url || ('https://www.youtube.com/watch?v=' + v.youtubeId);
    return v.title ? (url + ' | ' + v.title + ' | ' + (v.category || 'Academic')) : url;
  });
  if (DB.welcomeVideoUrl) {
    lines.unshift('# Welcome video\n' + DB.welcomeVideoUrl + ' | Welcome');
  }
  return lines.join('\n') || '# Add one YouTube URL per line\n# Optional title: https://youtube.com/watch?v=ID | My Title\n';
}

function downloadTextFile(filename, text) {
  const blob = new Blob([text], { type: 'text/plain;charset=utf-8' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  setTimeout(() => {
    URL.revokeObjectURL(a.href);
    a.remove();
  }, 500);
}

document.getElementById('btn-download-video-links')?.addEventListener('click', () => {
  downloadTextFile('7k-kid-youtube-links.txt', buildVideoLinksText());
});

document.getElementById('btn-export-video-links-ai')?.addEventListener('click', () => {
  const header = '# 7k Kid YouTube links – update this file (one URL per line, optional "| Title") then reload in Admin\n';
  downloadTextFile('7k-kid-youtube-links-for-AI.txt', header + buildVideoLinksText());
});

// Support "url | title" when loading file
const _oldAddVideos = typeof addVideosFromLines === 'function' ? addVideosFromLines : null;
if (_oldAddVideos) {
  window.addVideosFromLines = function (linkLines, titleLines) {
    const links = [];
    const titles = [];
    (linkLines || []).forEach((line, i) => {
      line = String(line || '').trim();
      if (!line || line.startsWith('#')) return;
      const parts = line.split('|').map(s => s.trim());
      links.push(parts[0]);
      titles.push(parts[1] || (titleLines && titleLines[i]) || '');
    });
    return _oldAddVideos(links, titles);
  };
}

// =====================================================
// PARENT PERFORMANCE CHARTS
// =====================================================
function renderParentPerformance() {
  const parent = DB.currentUser;
  if (!parent || parent.role !== 'parent') return;
  const linked = parent.linkedKids || [];
  const kids = DB.users.filter(u => u.role === 'kid' && linked.includes(u.id));

  const sum = kids.reduce((acc, k) => {
    acc.earned += Number(k.totalEarned) || 0;
    acc.withdrawn += Number(k.expended) || 0;
    acc.balance += Number(k.balance) || 0;
    return acc;
  }, { earned: 0, withdrawn: 0, balance: 0 });

  const summary = document.getElementById('parent-performance-summary');
  if (summary) {
    summary.innerHTML = `
      <div class="earn-card total"><span class="label">Kids Linked</span><span class="value">${kids.length}</span></div>
      <div class="earn-card potential"><span class="label">Total Earned</span><span class="value">${formatMoney(sum.earned)}</span></div>
      <div class="earn-card expended"><span class="label">Withdrawn</span><span class="value">${formatMoney(sum.withdrawn)}</span></div>
      <div class="earn-card balance"><span class="label">Balance</span><span class="value">${formatMoney(sum.balance)}</span></div>
    `;
  }

  const maxVal = Math.max(sum.earned, sum.withdrawn, sum.balance, 1);
  const charts = document.getElementById('parent-performance-charts');
  if (charts) {
    const bar = (label, val, cls) => {
      const pct = Math.round((val / maxVal) * 100);
      return `<div class="perf-bar-row"><span>${label}</span><div class="perf-bar-track"><div class="perf-bar-fill ${cls}" style="width:${pct}%"></div></div><span>${formatMoney(val)}</span></div>`;
    };
    charts.innerHTML = `<div class="perf-chart-card"><h3>Family funding overview</h3>
      ${bar('Earned', sum.earned, 'earned')}
      ${bar('Withdrawn', sum.withdrawn, 'withdrawn')}
      ${bar('Balance', sum.balance, 'balance')}
    </div>`;

    kids.forEach(k => {
      const ke = Number(k.totalEarned) || 0;
      const kw = Number(k.expended) || 0;
      const kb = Number(k.balance) || 0;
      const m = Math.max(ke, kw, kb, 1);
      charts.innerHTML += `<div class="perf-chart-card"><h4>${k.fullName}</h4>
        <div class="perf-bar-row"><span>Earned</span><div class="perf-bar-track"><div class="perf-bar-fill earned" style="width:${Math.round(ke/m*100)}%"></div></div><span>${formatMoney(ke)}</span></div>
        <div class="perf-bar-row"><span>Withdrawn</span><div class="perf-bar-track"><div class="perf-bar-fill withdrawn" style="width:${Math.round(kw/m*100)}%"></div></div><span>${formatMoney(kw)}</span></div>
        <div class="perf-bar-row"><span>Balance</span><div class="perf-bar-track"><div class="perf-bar-fill balance" style="width:${Math.round(kb/m*100)}%"></div></div><span>${formatMoney(kb)}</span></div>
        <p class="hint" style="margin-top:0.5rem">Reports: ${(DB.reports||[]).filter(r=>r.kidId===k.id).length} · Code: ${k.uniqueCode || '—'}</p>
      </div>`;
    });
    if (!kids.length) {
      charts.innerHTML += '<p class="hint">Link kids with their unique codes to see performance charts.</p>';
    }
  }

  const table = document.getElementById('parent-performance-table');
  if (table) {
    table.innerHTML = kids.length ? `<div class="withdraw-box"><table style="width:100%;border-collapse:collapse;font-size:0.9rem">
      <tr style="text-align:left;border-bottom:1px solid var(--border)"><th>Kid</th><th>Earned</th><th>Withdrawn</th><th>Balance</th></tr>
      ${kids.map(k => `<tr style="border-bottom:1px solid var(--border)"><td>${k.fullName}</td><td>${formatMoney(k.totalEarned||0)}</td><td>${formatMoney(k.expended||0)}</td><td>${formatMoney(k.balance||0)}</td></tr>`).join('')}
    </table></div>` : '';
  }
}

// Hook parent dashboard tabs
document.querySelectorAll('#screen-parent .dash-tab').forEach(tab => {
  tab.addEventListener('click', () => {
    if (tab.dataset.panel === 'performance') renderParentPerformance();
  });
});

const _prevRenderParentPerf = typeof renderParentDashboard === 'function' ? renderParentDashboard : null;
if (_prevRenderParentPerf) {
  renderParentDashboard = function () {
    _prevRenderParentPerf();
    // keep performance ready
  };
}

// =====================================================
// MULTI-DEVICE LOGIN – account export / import + API sync
// =====================================================
function exportUserAccount() {
  const user = DB.currentUser;
  if (!user) {
    alert('Log in first, then export your account to use on another device.');
    return;
  }
  const payload = {
    app: '7k-kid-account',
    version: 1,
    exportedAt: new Date().toISOString(),
    user: { ...user },
    // include kid-related slice for parents
    linkedKidsData: user.role === 'parent'
      ? DB.users.filter(u => (user.linkedKids || []).includes(u.id))
      : [],
    readingProgress: user.role === 'kid' ? (DB.readingProgress || {})[user.id] : undefined,
    writings: (DB.writings || []).filter(w => w.userId === user.id),
    drawings: (DB.drawings || []).filter(d => d.userId === user.id),
    examAttempts: (DB.examAttempts || []).filter(a => a.userId === user.id)
  };
  downloadTextFile('7k-kid-account-' + user.username + '.json', JSON.stringify(payload, null, 2));
}

function importUserAccountFile(file) {
  const reader = new FileReader();
  reader.onload = () => {
    try {
      const data = JSON.parse(reader.result);
      if (!data.user || !data.user.username) throw new Error('Invalid account file');
      const existing = DB.users.find(u => u.username === data.user.username && u.role === data.user.role);
      if (existing) {
        Object.assign(existing, data.user);
      } else {
        DB.users.push(data.user);
      }
      (data.linkedKidsData || []).forEach(k => {
        if (!DB.users.find(u => u.id === k.id)) DB.users.push(k);
      });
      if (data.readingProgress && data.user.id) {
        DB.readingProgress = DB.readingProgress || {};
        DB.readingProgress[data.user.id] = data.readingProgress;
      }
      saveData(DB);
      alert('Account imported. You can log in with that username and password on this device.');
    } catch (e) {
      alert('Could not import account: ' + e.message);
    }
  };
  reader.readAsText(file);
}

// Add multi-device buttons into backup panels if present
(function injectMultiDeviceUI() {
  const parentBackup = document.getElementById('panel-backup-p');
  const adminBackup = document.getElementById('panel-backup-a');
  const kidProfile = document.getElementById('panel-profile');
  const block = `
    <div class="withdraw-box" style="margin-top:1rem;background:linear-gradient(180deg,#EFF6FF,#DBEAFE);border-color:#93C5FD">
      <p><strong>Multi-device login</strong></p>
      <p style="font-size:0.9rem;margin-top:0.3rem">Export your account file and import it on another phone/computer, or use Family Code cloud sync so the same login works everywhere.</p>
      <div class="btn-row" style="margin-top:0.8rem">
        <button type="button" class="btn btn-primary btn-export-account">Export My Account</button>
        <button type="button" class="btn btn-secondary btn-import-account-trigger">Import Account File</button>
      </div>
      <input type="file" class="import-account-file" accept=".json,application/json" style="display:none" />
    </div>`;
  [parentBackup, adminBackup, kidProfile].forEach(el => {
    if (el && !el.querySelector('.btn-export-account')) {
      el.insertAdjacentHTML('beforeend', block);
    }
  });
  document.querySelectorAll('.btn-export-account').forEach(btn => {
    btn.addEventListener('click', exportUserAccount);
  });
  document.querySelectorAll('.btn-import-account-trigger').forEach(btn => {
    btn.addEventListener('click', () => {
      const input = btn.parentElement.parentElement.querySelector('.import-account-file');
      input?.click();
    });
  });
  document.querySelectorAll('.import-account-file').forEach(input => {
    input.addEventListener('change', function () {
      if (this.files?.[0]) importUserAccountFile(this.files[0]);
      this.value = '';
    });
  });
})();

// Server API login helper (when hosted with Node server)
window.API_BASE = window.API_BASE || '';
async function apiLogin(username, password, role, extra) {
  try {
    const deviceId = (typeof getOrCreateDeviceId === 'function') ? getOrCreateDeviceId() : (localStorage.getItem('sevenk_device_id_v1') || '');
    const body = Object.assign({ username, password, role, deviceId }, extra || {});
    const res = await fetch((window.API_BASE || '') + '/api/auth/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body)
    });
    if (!res.ok) { const error = await res.json().catch(() => ({})); return { authError: true, error: error.error || 'Sign-in failed.' }; }
    const data = await res.json();
    if (data.token) localStorage.setItem('sevenk_jwt', data.token);
    return data;
  } catch {
    return null;
  }
}

// Wait for other device to approve / deny (poll)
async function waitForDeviceApproval(requestId, username, password, role) {
  const maxAttempts = 90; // ~3 minutes at 2s
  for (let i = 0; i < maxAttempts; i++) {
    await new Promise(r => setTimeout(r, 2000));
    try {
      const res = await fetch((window.API_BASE || '') + '/api/auth/pending-login-status?requestId=' + encodeURIComponent(requestId), { cache: 'no-store' });
      const data = await res.json().catch(() => ({}));
      if (data.status === 'approved') {
        return await apiLogin(username, password, role, { forceAfterApproval: true, pendingRequestId: requestId });
      }
      if (data.status === 'denied' || data.status === 'expired') {
        return { authError: true, error: data.status === 'denied' ? 'Login was denied on the other device.' : 'Approval request expired. Try again.' };
      }
    } catch (_) {}
  }
  return { authError: true, error: 'Timed out waiting for approval on the other device.' };
}

// Poll while a kid is logged in: show allow/deny if another device tries to log in
let _sessionCheckTimer = null;
function startKidSessionWatch() {
  stopKidSessionWatch();
  _sessionCheckTimer = setInterval(async () => {
    const token = localStorage.getItem('sevenk_jwt');
    if (!token || !DB.currentUser || DB.currentUser.role !== 'kid') { stopKidSessionWatch(); return; }
    try {
      const res = await fetch((window.API_BASE || '') + '/api/auth/session-check', {
        headers: { Authorization: 'Bearer ' + token },
        cache: 'no-store'
      });
      if (res.status === 401) { stopKidSessionWatch(); return; }
      const data = await res.json().catch(() => ({}));
      if (data.pending && data.pending.requestId) {
        if (document.getElementById('device-approval-dialog')) return;
        const dlg = document.createElement('div');
        dlg.id = 'device-approval-dialog';
        dlg.className = 'modal';
        dlg.style.cssText = 'z-index:10060;display:flex;';
        dlg.innerHTML = '<div class="modal-content app-feedback-panel is-warn" style="max-width:400px;text-align:center">' +
          '<div class="app-feedback-icon" style="font-size:2.4rem">📱</div>' +
          '<h3 style="margin:0 0 0.45rem;color:#92400e;font-weight:800">Another device is signing in</h3>' +
          '<p class="app-feedback-message" style="margin:0 0 1.2rem">Someone is trying to log in with this account on another device. Allow or deny?</p>' +
          '<div class="app-feedback-actions" style="display:flex;gap:0.55rem;justify-content:center">' +
          '<button id="btn-device-allow" class="btn btn-success" style="min-width:110px;font-weight:700;border-radius:12px">Allow</button>' +
          '<button id="btn-device-deny" class="btn btn-danger" style="min-width:110px;font-weight:700;border-radius:12px">Deny</button>' +
          '</div></div>';
        document.body.appendChild(dlg);
        const finish = async (allow) => {
          try {
            await fetch((window.API_BASE || '') + '/api/auth/device-approval', {
              method: 'POST',
              headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + token },
              body: JSON.stringify({ requestId: data.pending.requestId, allow: !!allow })
            });
          } catch (_) {}
          dlg.remove();
          if (allow) {
            DB.currentUser = null;
            localStorage.removeItem('sevenk_jwt');
            if (typeof saveData === 'function') saveData(DB);
            stopKidSessionWatch();
            if (typeof showScreen === 'function') showScreen('screen-landing');
            alert('You approved another device. This device has been signed out.');
          }
        };
        document.getElementById('btn-device-allow') && document.getElementById('btn-device-allow')?.addEventListener('click', function(){ finish(true); });
        document.getElementById('btn-device-deny') && document.getElementById('btn-device-deny')?.addEventListener('click', function(){ finish(false); });
      }
    } catch (_) {}
  }, 4000);
}
function stopKidSessionWatch() {
  if (_sessionCheckTimer) { clearInterval(_sessionCheckTimer); _sessionCheckTimer = null; }
}

// Ensure language books always present when library renders
const _prevRenderLibrary = typeof renderLibrary === 'function' ? renderLibrary : null;
if (_prevRenderLibrary) {
  renderLibrary = function () {
    // re-seed language books if missing
    const samples = ['lang_fr1','lang_es1','lang_ig1','lang_yo1','lang_ha1','lang_ef1','lang_zh1','skill_code1','skill_cook1'];
    samples.forEach(id => {
      if (!(DB.books || []).find(b => b.id === id)) {
        // trigger seed by ensuring books array
        DB.books = DB.books || [];
      }
    });
    _prevRenderLibrary();
  };
}

// Library list: show progress %
const _prevRenderLibraryList = typeof renderLibraryList === 'function' ? renderLibraryList : null;
if (_prevRenderLibraryList) {
  renderLibraryList = function (filterSubject) {
    _prevRenderLibraryList(filterSubject);
    // annotate cards with progress
    const list = document.getElementById('library-list');
    if (!list || !DB.currentUser) return;
    list.querySelectorAll('.activity-card').forEach(card => {
      const btn = card.querySelector('button[onclick*="openBook"]');
      if (!btn) return;
      const m = btn.getAttribute('onclick').match(/openBook\('([^']+)'\)/);
      if (!m) return;
      const p = getUserReadingProgress(m[1]);
      if (p.percent > 0) {
        const tag = document.createElement('p');
        tag.className = 'hint';
        tag.textContent = 'Reading progress: ' + p.percent + '%' + (p.percent >= 100 ? ' ✓' : ' – continue anytime');
        card.appendChild(tag);
      }
    });
  };
}

console.log('7k Kid: icons, reading progress, welcome video, multi-device, parent charts ready');


// =====================================================
// SEVENK YOUTUBE PLAYERS (IFrame API + fallback)
// =====================================================

window.onYouTubeIframeAPIReady = function () {
  try {
    if (window.SevenKPlayers && typeof window.SevenKPlayers._markApiReady === 'function') {
      window.SevenKPlayers._markApiReady();
    }
  } catch (e) {}
};

window.SevenKPlayers = (function () {
  // Welcome-page playback has been deliberately removed. Learning videos below
  // remain available only through the child's explicit Play action.
  let apiReady = false;
  let kidPlayer = null;
  let kidVolume = 80;
  let kidMuted = false;
  let pendingKidId = null;
  function stopWelcomeVideo() { /* no landing video exists */ }
  function refreshWelcome() { /* static welcome artwork only */ }
  function createWelcomePlayer() { /* disabled by design */ }

  function resetKidPlayer(selectedId) {
    try { if (kidPlayer?.stopVideo) kidPlayer.stopVideo(); if (kidPlayer?.destroy) kidPlayer.destroy(); } catch (_) {}
    kidPlayer = null; pendingKidId = selectedId || null;
    const host=document.getElementById('kid-player-host'); if(host) host.innerHTML='';
    const iframe=document.getElementById('youtube-player'); if(iframe){ iframe.removeAttribute('src'); iframe.style.display='none'; }
    const ph=document.getElementById('kid-video-placeholder'); if(ph){ ph.style.display='flex'; ph.innerHTML='<div class="play-icon">▶</div><p>'+(selectedId?'Press Play to start this video':'Select a video above, then press Play')+'</p>'; }
    const title=document.getElementById('video-title-display'); if(title) title.textContent=selectedId?(((DB.videos||[]).find(v=>v.youtubeId===selectedId)||{}).title||'') : '';
  }

  function fallbackKid(videoId) {
    // ONE player only — never mount API host + static iframe together (causes echo)
    try { if (kidPlayer?.stopVideo) kidPlayer.stopVideo(); if (kidPlayer?.destroy) kidPlayer.destroy(); } catch (_) {}
    kidPlayer = null;
    const host = document.getElementById('kid-player-host');
    if (host) host.innerHTML = '';
    const iframe = document.getElementById('youtube-player');
    if (!iframe || !videoId) return;
    const origin = encodeURIComponent(location.origin || '');
    iframe.setAttribute('allow', 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share');
    iframe.setAttribute('allowfullscreen', 'true');
    iframe.setAttribute('referrerpolicy', 'strict-origin-when-cross-origin');
    // Single embed only (no second iframe in host)
    iframe.src = 'https://www.youtube-nocookie.com/embed/' + encodeURIComponent(videoId)
      + '?rel=0&playsinline=1&modestbranding=1&controls=1&fs=1&autoplay=1&enablejsapi=1'
      + (origin ? ('&origin=' + origin) : '');
    iframe.style.display = 'block';
    iframe.style.zIndex = '5';
    iframe.style.visibility = 'visible';
    const ph = document.getElementById('kid-video-placeholder');
    if (ph) { ph.style.display = 'none'; ph.style.zIndex = '0'; }
  }

  function createKidPlayer(videoId) {
    const host = document.getElementById('kid-player-host');
    const iframe = document.getElementById('youtube-player');
    const wrap = document.getElementById('youtube-wrap');
    if (wrap) wrap.classList.remove('hidden');
    // Never embed channels or non-video ids
    const rec = (DB.videos || []).find(v => v.youtubeId === videoId);
    if (rec && rec.resourceType === 'channel') return;
    if (videoId && (String(videoId).startsWith('@') || String(videoId).length !== 11)) {
      // Not a standard watch id — do not load iframe
      resetKidPlayer(null);
      return;
    }
    if (!videoId) {
      const ph = document.getElementById('kid-video-placeholder');
      if (ph) ph.style.display = 'flex';
      if (host) host.innerHTML = '';
      if (iframe) { iframe.removeAttribute('src'); iframe.style.display = 'none'; }
      return;
    }
    pendingKidId = videoId;
    const titleEl = document.getElementById('video-title-display');
    if (titleEl) {
      titleEl.textContent = ((DB.videos || []).find(v => v.youtubeId === videoId) || {}).title || '';
    }
    // Always silence any previous fallback embed before creating API player
    if (iframe) {
      iframe.style.display = 'none';
      iframe.removeAttribute('src');
    }
    if (!apiReady || typeof YT === 'undefined' || !YT.Player) {
      fallbackKid(videoId);
      return;
    }
    if (host) host.innerHTML = '';
    const div = document.createElement('div');
    div.id = 'kid-yt-api-player';
    host.appendChild(div);
    try {
      if (kidPlayer && kidPlayer.destroy) {
        try { kidPlayer.destroy(); } catch (e) {}
      }
      kidPlayer = new YT.Player('kid-yt-api-player', {
        width: '100%',
        height: '100%',
        videoId: videoId,
        playerVars: { rel: 0, modestbranding: 1, playsinline: 1, autoplay: 0, controls: 1, fs: 1 },
        events: {
          onReady: function (e) {
            try {
              // Ensure fallback iframe is still silent
              const fb = document.getElementById('youtube-player');
              if (fb) { fb.removeAttribute('src'); fb.style.display = 'none'; }
              e.target.setVolume(kidVolume);
              if (kidMuted) e.target.mute();
              e.target.playVideo();
            } catch (err) {}
            const ph = document.getElementById('kid-video-placeholder');
            if (ph) ph.style.display = 'none';
          },
          onError: function () { fallbackKid(videoId); }
        }
      });
    } catch (err) {
      fallbackKid(videoId);
    }
  }

  function callPlayer(player, method, arg) {
    if (!player) return false;
    try {
      if (typeof player[method] === 'function') {
        if (arg !== undefined) player[method](arg);
        else player[method]();
        return true;
      }
    } catch (e) {}
    return false;
  }

  function onKidVideosRendered() {
    const select = document.getElementById('video-select');
    if (!select) return;
    // Never create a learning player merely because the dashboard rendered.
    if (!select.value) resetKidPlayer();
  }

  function bindKidControls() {
    document.getElementById('kid-btn-play')?.addEventListener('click', async () => {
      const token=localStorage.getItem('sevenk_jwt');
      if (!token) return alert('Please sign in to watch learning videos.');
      // Selective / full video lock from parent
      {
        const lock = DB.videoLock || {};
        const lockAll = !!(lock.locked && (lock.lockAll || !(lock.lockedIds || []).length));
        const sel = document.getElementById('video-select')?.value;
        if (lockAll) return alert('Videos are locked by your parent.');
        if (sel && (lock.lockedIds || []).includes(sel)) return alert('This video is locked by your parent.');
      }

      // Check server lock; if offline, fall back to last known local lock state (do not block forever)
      let lockAll = !!(DB.videoLock && (DB.videoLock.lockAll || (DB.videoLock.locked && !(DB.videoLock.lockedIds || []).length)));
      let lockedIds = (DB.videoLock && DB.videoLock.lockedIds) || [];
      try {
        const r = await fetch('/api/video-lock', { headers: { Authorization: 'Bearer ' + token, 'Cache-Control': 'no-cache' } });
        if (r.ok) {
          const st = await r.json();
          lockedIds = st.lockedIds || [];
          lockAll = !!st.lockAll || (!!st.locked && !lockedIds.length);
          DB.videoLock = { locked: !!st.locked || lockAll || lockedIds.length > 0, lockAll, lockedIds };
          enforceVideoLock(lockAll);
        }
      } catch (_) {
        console.warn('Video lock check offline – using local state');
      }
      const id = document.getElementById('video-select')?.value || pendingKidId;
      if (!id) return alert('Select a video first.');
      if (lockAll || (lockedIds && lockedIds.includes(id))) {
        return alert('This video is locked by a parent. Ask them to unlock with the passcode.');
      }
      // Single playback path — never stack API + fallback
      try {
        // Clear any leftover fallback iframe first
        const fb = document.getElementById('youtube-player');
        if (kidPlayer && typeof kidPlayer.playVideo === 'function') {
          if (fb) { fb.removeAttribute('src'); fb.style.display = 'none'; }
          callPlayer(kidPlayer, 'unMute');
          callPlayer(kidPlayer, 'playVideo');
        } else {
          createKidPlayer(id);
          // Give API a moment; only fall back if player never attached
          setTimeout(() => {
            if (!kidPlayer || typeof kidPlayer.playVideo !== 'function') {
              fallbackKid(id);
            }
          }, 900);
        }
      } catch (err) {
        fallbackKid(id);
      }
      kidMuted = false;
    });
    document.getElementById('kid-btn-pause')?.addEventListener('click', () => {
      // API player
      if (kidPlayer && typeof kidPlayer.pauseVideo === 'function') {
        callPlayer(kidPlayer, 'pauseVideo');
        return;
      }
      // Fallback iframe: postMessage pause + soft-reload without autoplay
      const iframe = document.getElementById('youtube-player');
      const host = document.getElementById('kid-player-host');
      const iframes = [];
      if (iframe) iframes.push(iframe);
      if (host) iframes.push(...host.querySelectorAll('iframe'));
      iframes.forEach(f => {
        try {
          f.contentWindow?.postMessage(JSON.stringify({ event: 'command', func: 'pauseVideo', args: [] }), '*');
          f.contentWindow?.postMessage('{"event":"command","func":"pauseVideo","args":""}', '*');
        } catch (_) {}
        // Force pause visually by stripping autoplay from src
        if (f.src && f.src.includes('autoplay=1')) {
          const t = f.src.replace('autoplay=1', 'autoplay=0');
          f.src = t;
        }
      });
    });
    document.getElementById('kid-btn-vol-up')?.addEventListener('click', () => {
      kidVolume = Math.min(100, kidVolume + 10);
      callPlayer(kidPlayer, 'setVolume', kidVolume);
      callPlayer(kidPlayer, 'unMute');
      kidMuted = false;
      const sl = document.getElementById('kid-volume');
      if (sl) sl.value = kidVolume;
    });
    document.getElementById('kid-btn-vol-down')?.addEventListener('click', () => {
      kidVolume = Math.max(0, kidVolume - 10);
      callPlayer(kidPlayer, 'setVolume', kidVolume);
      const sl = document.getElementById('kid-volume');
      if (sl) sl.value = kidVolume;
    });
    document.getElementById('kid-btn-mute')?.addEventListener('click', () => {
      kidMuted = !kidMuted;
      if (kidMuted) callPlayer(kidPlayer, 'mute');
      else callPlayer(kidPlayer, 'unMute');
    });
    document.getElementById('kid-volume')?.addEventListener('input', (e) => {
      kidVolume = Number(e.target.value) || 0;
      callPlayer(kidPlayer, 'setVolume', kidVolume);
    });
    document.getElementById('video-select')?.addEventListener('change', (e) => {
      const id = e.target.value || null;
      const rec = (DB.videos || []).find(v => v.youtubeId === id);
      // Channels: never embed full feed — show open link only
      if (rec && rec.resourceType === 'channel') {
        try { if (kidPlayer?.stopVideo) kidPlayer.stopVideo(); if (kidPlayer?.destroy) kidPlayer.destroy(); } catch (_) {}
        kidPlayer = null; pendingKidId = null;
        const host = document.getElementById('kid-player-host'); if (host) host.innerHTML = '';
        const iframe = document.getElementById('youtube-player'); if (iframe) { iframe.removeAttribute('src'); iframe.style.display = 'none'; }
        const ph = document.getElementById('kid-video-placeholder');
        if (ph) {
          ph.style.display = 'flex';
          ph.innerHTML = '<div class="play-icon">↗</div><p><strong>Channel resource</strong><br>Open on YouTube under adult supervision. Teachers should pick individual videos, not the whole channel feed.</p>'
            + (rec.url ? ('<p><a href="' + rec.url + '" target="_blank" rel="noopener" style="color:var(--primary,#1a73e8)">Open channel</a></p>') : '');
        }
        const title = document.getElementById('video-title-display');
        if (title) title.textContent = rec.title || '';
        return;
      }
      resetKidPlayer(id);
    });
  }

  function _markApiReady() {
    apiReady = true;
  }
  if (typeof YT !== 'undefined' && YT.Player) apiReady = true;

  // CRITICAL: bind Play/Pause controls (was defined but never called)
  try { bindKidControls(); } catch (e) { console.warn('bindKidControls', e); }

  return {
    refreshWelcome,
    stopWelcomeVideo,
    onKidVideosRendered,
    createKidPlayer,
    resetKidPlayer,
    fallbackKid,
    stopKidVideo: () => {
      try { if (kidPlayer?.pauseVideo) kidPlayer.pauseVideo(); if (kidPlayer?.stopVideo) kidPlayer.stopVideo(); if (kidPlayer?.mute) kidPlayer.mute(); } catch(_) {}
      const iframe = document.getElementById('youtube-player');
      if (iframe) { try { iframe.contentWindow?.postMessage('{"event":"command","func":"pauseVideo","args":""}', '*'); } catch(_){} iframe.removeAttribute('src'); iframe.style.display = 'none'; }
      const host = document.getElementById('kid-player-host');
      if (host) host.querySelectorAll('iframe').forEach(f => { f.removeAttribute('src'); f.remove(); });
    },
    createWelcomePlayer,
    _markApiReady
  };
})();


// Enforce the server-side global video lock across devices (fail closed for playback).
function enforceVideoLock(locked, meta) {
  DB.videoLock = DB.videoLock || {};
  if (meta && typeof meta === 'object') {
    if (typeof meta.lockAll === 'boolean') DB.videoLock.lockAll = meta.lockAll;
    if (Array.isArray(meta.lockedIds)) DB.videoLock.lockedIds = meta.lockedIds;
    if (typeof meta.locked === 'boolean') DB.videoLock.locked = meta.locked;
  }
  const lockAll = !!(locked && (DB.videoLock.lockAll || (!(DB.videoLock.lockedIds || []).length && DB.videoLock.locked !== false)));
  const lockedIds = new Set(DB.videoLock.lockedIds || []);
  DB.videoLock.locked = !!locked || lockAll || lockedIds.size > 0;

  if ((lockAll || lockedIds.size) && window.SevenKPlayers) {
    // Always stop playback when any lock is active (all or selective currently playing)
    const sel = document.getElementById('video-select')?.value;
    if (lockAll || (sel && lockedIds.has(sel))) {
      window.SevenKPlayers.stopKidVideo?.();
      ['youtube-player', 'kid-player-host'].forEach(id => {
        const el = document.getElementById(id);
        if (!el) return;
        if (el.tagName === 'IFRAME') { el.removeAttribute('src'); el.style.display = 'none'; }
        else el.querySelectorAll('iframe').forEach(f => { f.removeAttribute('src'); });
      });
      if (lockAll) window.SevenKPlayers.resetKidPlayer?.();
    }
  }
  const msg = document.getElementById('videos-locked-msg');
  if (msg) {
    msg.classList.toggle('hidden', !lockAll);
    const strong = msg.querySelector('p strong');
    if (lockAll && strong) strong.textContent = 'Videos are locked by parent.';
  }
  const area = document.getElementById('videos-player-area');
  if (area) area.classList.toggle('hidden', !!lockAll);

  // Grey out locked options in select
  const select = document.getElementById('video-select');
  if (select) {
    Array.from(select.options).forEach(opt => {
      if (!opt.value) return;
      const isLocked = lockAll || lockedIds.has(opt.value);
      opt.disabled = isLocked;
      if (isLocked && !/🔒/.test(opt.textContent)) opt.textContent = '🔒 ' + opt.textContent;
      if (!isLocked) opt.textContent = opt.textContent.replace(/^🔒\s*/, '');
    });
  }
}
async function refreshRemoteVideoLock() {
  const token = localStorage.getItem('sevenk_jwt');
  if (!token) return;
  try {
    const r = await fetch('/api/video-lock', {
      headers: { Authorization: 'Bearer ' + token, 'Cache-Control': 'no-cache' }
    });
    if (!r.ok) return;
    const d = await r.json();
    // If server says locked but omits lockAll, treat empty lockedIds as lock-all
    if (d && d.locked && d.lockAll == null && !(d.lockedIds && d.lockedIds.length)) {
      d.lockAll = true;
    }
    enforceVideoLock(!!d.locked || !!d.lockAll || !!(d.lockedIds && d.lockedIds.length), d);
  } catch (_) {
    /* keep last known lock on network failure */
  }
}
setInterval(refreshRemoteVideoLock, 3000);
window.addEventListener('online', refreshRemoteVideoLock);

// Keep updateWelcomeVideo in sync after admin saves

window.addEventListener('online',refreshRemoteVideoLock);


// =====================================================
// ADMIN SUPPORT DETAILS
// =====================================================
function loadSupportDetailsForm() {
  const d = DB.supportDetails || {};
  const set = (id, val) => { const el = document.getElementById(id); if (el) el.value = val || ''; };
  set('support-bank', d.bank);
  set('support-account-name', d.accountName);
  set('support-account-number', d.accountNumber);
  set('support-mobile', d.mobile);
  set('support-extra-note', d.note);
}

function applySupportDetailsToPaymentPage() {
  const d = DB.supportDetails || {};
  const set = (id, val, fallback) => {
    const el = document.getElementById(id);
    if (el) el.textContent = val || fallback || '—';
  };
  set('pay-bank', d.bank, 'Contact admin for bank details');
  set('pay-account-name', d.accountName, '—');
  set('pay-account-number', d.accountNumber, '—');
  set('pay-mobile', d.mobile, '—');
  const note = document.getElementById('pay-extra-note');
  if (note) note.textContent = d.note || '';
}

document.getElementById('btn-save-support-details')?.addEventListener('click', () => {
  DB.supportDetails = {
    bank: (document.getElementById('support-bank')?.value || '').trim(),
    accountName: (document.getElementById('support-account-name')?.value || '').trim(),
    accountNumber: (document.getElementById('support-account-number')?.value || '').trim(),
    mobile: (document.getElementById('support-mobile')?.value || '').trim(),
    note: (document.getElementById('support-extra-note')?.value || '').trim()
  };
  saveData(DB);
  const st = document.getElementById('support-details-status');
  if (st) st.textContent = 'Support account details saved. They appear on the Support page.';
  applySupportDetailsToPaymentPage();
});

// Prefill when admin dashboard opens
(function hookAdminSupportForm() {
  const prev = typeof renderAdminDashboard === 'function' ? renderAdminDashboard : null;
  if (!prev || prev._supportHooked) return;
  const wrapped = function () {
    prev.apply(this, arguments);
    loadSupportDetailsForm();
  };
  wrapped._supportHooked = true;
  renderAdminDashboard = wrapped;
})();

// When opening payment screen
document.getElementById('btn-go-support')?.addEventListener('click', () => {
  setTimeout(applySupportDetailsToPaymentPage, 50);
});
applySupportDetailsToPaymentPage();

// =====================================================
// PARENT: DISALLOW BOOKS
// =====================================================

// =====================================================
// Alternative payment details when Paystack fails / is unavailable
// =====================================================
function getAltPaymentDetailsHtml() {
  const d = (DB.supportDetails || DB.settings || {});
  const bankName = d.bankName || d.BANK_NAME || '';
  const accountName = d.accountName || d.bankAccountName || '';
  const accountNumber = d.accountNumber || d.bankAccountNumber || '';
  const mobile = d.mobile || d.mobileMoney || '';
  const extra = d.extraNote || d.note || '';
  const supportLink = d.supportLink || d.paystackSupportLink || 'https://paystack.com/pay';
  const lines = [];
  if (bankName) lines.push(`<div><strong>Bank:</strong> ${bankName}</div>`);
  if (accountName) lines.push(`<div><strong>Account name:</strong> ${accountName}</div>`);
  if (accountNumber) lines.push(`<div><strong>Account number:</strong> ${accountNumber}</div>`);
  if (mobile) lines.push(`<div><strong>Mobile money / other:</strong> ${mobile}</div>`);
  if (extra) lines.push(`<div style="margin-top:0.4rem">${extra}</div>`);
  lines.push(`<div style="margin-top:0.5rem"><a href="${supportLink}" target="_blank" rel="noopener">Paystack support / pay link</a></div>`);
  if (lines.length <= 1) {
    return '<p class="hint">No bank details saved yet. Admin can set them under <strong>Account → Support / Payment Account Details</strong>.</p>' + lines.join('');
  }
  return lines.join('');
}

function showAltPaymentPanel(forceOpen) {
  const panel = document.getElementById('alt-payment-panel');
  const details = document.getElementById('alt-payment-details');
  if (details) details.innerHTML = getAltPaymentDetailsHtml();
  if (panel) {
    panel.style.display = forceOpen === false ? 'none' : 'block';
  }
}

document.getElementById('btn-show-alt-payment')?.addEventListener('click', () => {
  const panel = document.getElementById('alt-payment-panel');
  const open = panel && panel.style.display !== 'none';
  showAltPaymentPanel(!open);
});

// When Paystack start fails, auto-show alternative details
(function patchPaystackFailureUI() {
  const origFetch = window.fetch;
  // Lightweight: also hook the status text observers on known premium buttons
  const watchIds = ['parent-premium-action-status', 'paywall-status', 'premium-status'];
  // Direct enhancement of existing error messages is done in click handlers below if present
})();

// Enhance parent subscribe error path by wrapping the button listener after load
document.addEventListener('DOMContentLoaded', () => {
  showAltPaymentPanel(false);
});

// Helper used by paywall code paths: call showAltPaymentPanel(true) on failure
window.showSubscriptionPaymentFallback = function (message) {
  const status = document.getElementById('parent-premium-action-status');
  if (status && message) status.textContent = message;
  showAltPaymentPanel(true);
};


function getBlockedBookIdsForCurrentFamily() {
  // If kid: collect blocked from linked parent(s)
  const user = DB.currentUser;
  if (!user) return [];
  if (user.role === 'parent') return user.blockedBooks || [];
  if (user.role === 'kid') {
    const parents = DB.users.filter(u => u.role === 'parent' && Array.isArray(u.linkedKids) && u.linkedKids.includes(user.id));
    const set = new Set();
    parents.forEach(p => (p.blockedBooks || []).forEach(id => set.add(id)));
    // also parentId link
    if (user.parentId) {
      const p = DB.users.find(u => u.id === user.parentId);
      (p?.blockedBooks || []).forEach(id => set.add(id));
    }
    return [...set];
  }
  return [];
}

function renderParentBookAllowList() {
  const box = document.getElementById('parent-book-allow-list');
  if (!box || !DB.currentUser || DB.currentUser.role !== 'parent') return;
  const blocked = new Set(DB.currentUser.blockedBooks || []);
  const books = DB.books || [];
  if (!books.length) {
    box.innerHTML = '<p class="hint">No books in the library yet.</p>';
    return;
  }
  box.innerHTML = books.map(b => `
    <label style="display:flex;gap:0.5rem;align-items:flex-start;padding:0.35rem 0;border-bottom:1px solid var(--border);font-size:0.9rem">
      <input type="checkbox" class="parent-book-check" data-id="${b.id}" ${blocked.has(b.id) ? '' : 'checked'} />
      <span><strong>${b.title}</strong><br><small style="color:var(--muted)">${b.subject || ''} · ${b.author || ''}</small></span>
    </label>
  `).join('');
}

document.getElementById('btn-save-blocked-books')?.addEventListener('click', () => {
  const parent = DB.currentUser;
  if (!parent || parent.role !== 'parent') return;
  const blocked = [];
  document.querySelectorAll('.parent-book-check').forEach(cb => {
    if (!cb.checked) blocked.push(cb.dataset.id);
  });
  parent.blockedBooks = blocked;
  const idx = DB.users.findIndex(u => u.id === parent.id);
  if (idx >= 0) DB.users[idx].blockedBooks = blocked;
  saveData(DB);
  const st = document.getElementById('blocked-books-status');
  if (st) st.textContent = 'Saved. ' + blocked.length + ' book(s) hidden from your kids.';
});

// Refresh list when parent opens video-lock panel
document.querySelectorAll('#screen-parent .dash-tab').forEach(tab => {
  tab.addEventListener('click', () => {
    if (tab.dataset.panel === 'video-lock') renderParentBookAllowList();
  });
});

// Filter library list by blocked books
(function filterLibraryByParent() {
  const prev = typeof renderLibraryList === 'function' ? renderLibraryList : null;
  if (!prev || prev._blockHooked) return;
  renderLibraryList = function (filterSubject) {
    const blocked = new Set(getBlockedBookIdsForCurrentFamily());
    const origBooks = DB.books;
    DB.books = (origBooks || []).filter(b => !blocked.has(b.id));
    try {
      prev(filterSubject);
    } finally {
      DB.books = origBooks;
    }
  };
  renderLibraryList._blockHooked = true;
})();

// Filter language books similarly
(function filterLangBooks() {
  const prev = typeof renderLanguageBooks === 'function' ? renderLanguageBooks : null;
  if (!prev || prev._blockHooked) return;
  // patch inside by wrapping
  const orig = prev;
  window.renderLanguageBooks = function () {
    const blocked = new Set(getBlockedBookIdsForCurrentFamily());
    const filters = document.getElementById('lang-filters');
    const list = document.getElementById('lang-books-list');
    if (!filters || !list) return orig();
    const LANG_SUBJECTS = ['English','French','Spanish','Igbo','Yoruba','Hausa','Efik','Chinese','Skill - Coding','Skill - Cooking','Skill - Craft','Skill - Music','Skill - Farming','Story','Character'];
    filters.innerHTML = ['All', ...LANG_SUBJECTS].map(s =>
      `<button class="cat-btn${s === 'All' ? ' active' : ''}" data-lang="${s}">${s}</button>`
    ).join('');
    const show = (subject) => {
      let books = (DB.books || []).filter(b => !blocked.has(b.id));
      if (subject && subject !== 'All') {
        books = books.filter(b => (b.subject || '').toLowerCase().includes(subject.toLowerCase().replace('Skill - ', '').toLowerCase())
          || (b.subject || '') === subject);
      }
      list.innerHTML = books.length ? books.map(b => `
        <div class="activity-card">
          <h4>${b.title}</h4>
          <p>${b.subject || ''} · ${b.author || ''}</p>
          <button class="btn btn-sm btn-primary" onclick="openBook('${b.id}')">Read</button>
        </div>`).join('') : '<p class="hint">No books in this category (or parent has restricted them).</p>';
    };
    show('All');
    filters.querySelectorAll('.cat-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        filters.querySelectorAll('.cat-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        show(btn.dataset.lang);
      });
    });
  };
  window.renderLanguageBooks._blockHooked = true;
})();

console.log('7k Kid: 30s welcome loop, support details, parent book blocks, Holy Bible');


// 7K Kids v3: parent control helpers and cross-device sync status.
window.addEventListener('online', () => { if (localStorage.getItem('sevenk_jwt')) syncFamilyFromServer(); });
setInterval(() => { if (DB.currentUser && localStorage.getItem('sevenk_jwt')) syncFamilyFromServer(); }, 12000);

function renderRemoteChildControls() {
  const parent = DB.currentUser;
  if (!parent || parent.role !== 'parent') return;
  const host = document.getElementById('parent-kids-list');
  if (!host || host.querySelector('.remote-controls-note')) return;
  const note = document.createElement('div'); note.className = 'activity-card remote-controls-note';
  note.innerHTML = '<h3>🌐 Remote family controls</h3><p>Changes sync across signed-in devices. Select a child below to pause access or set a daily learning limit.</p>';
  host.prepend(note);
  (parent.linkedKids || []).forEach(id => {
    const kid = DB.users.find(u => u.id === id && u.role === 'kid'); if (!kid) return;
    const card = document.createElement('div'); card.className = 'activity-card';
    const paused = !!kid.paused;
    card.innerHTML = `<strong>${escapeHtml(kid.fullName || kid.username)}</strong><p class="hint">${paused ? 'Access paused' : 'Access active'}</p><label>Daily learning limit (minutes; 0 = unlimited)<input type="number" min="0" max="720" value="${Number(kid.dailyLimitMinutes || 0)}" class="remote-limit" /></label><div class="form-row"><label>Allowed from<input type="time" class="remote-start" value="${escapeHtml(kid.schedule?.start || '')}" /></label><label>Allowed until<input type="time" class="remote-end" value="${escapeHtml(kid.schedule?.end || '')}" /></label></div><p class="hint">Leave both times blank for no time window. Uses this parent's device time zone.</p><div class="btn-row"><button type="button" class="btn ${paused ? 'btn-success' : 'btn-secondary'} remote-pause">${paused ? 'Reactivate child' : 'Pause child'}</button><button type="button" class="btn btn-primary remote-save">Save controls</button></div>`;
    card.querySelector('.remote-pause').addEventListener('click', async () => { await updateChildControls(kid, { paused: !kid.paused }); });
    card.querySelector('.remote-save').addEventListener('click', async () => { const n = Number(card.querySelector('.remote-limit').value); if (!Number.isFinite(n) || n < 0 || n > 720) return alert('Enter a limit from 0 to 720 minutes.'); const start = card.querySelector('.remote-start').value; const end = card.querySelector('.remote-end').value; if (!!start !== !!end) return alert('Enter both schedule times or leave both blank.'); await updateChildControls(kid, { dailyLimitMinutes:n, schedule:{ start, end, timezoneOffsetMinutes:new Date().getTimezoneOffset() } }); });
    host.appendChild(card);
  });
}
async function updateChildControls(kid, patch) {
  const token = localStorage.getItem('sevenk_jwt'); if (!token) return alert('Please sign in online to manage remote controls.');
  try { const res = await fetch('/api/parent/children/' + encodeURIComponent(kid.id) + '/controls', { method:'PATCH', headers:{'Content-Type':'application/json',Authorization:'Bearer '+token}, body:JSON.stringify(patch) }); const data = await res.json(); if (!res.ok) return alert(data.error || 'Could not update controls.'); Object.assign(kid, data.controls); saveData(DB); renderParentDashboard(); }
  catch { alert('Could not reach the server. Please try again.'); }
}
const _renderParentDashboardV3 = renderParentDashboard;
renderParentDashboard = function() { _renderParentDashboardV3(); setTimeout(renderRemoteChildControls, 0); };

let _kidUsageHeartbeat = null;
function startKidUsageHeartbeat() {
  if (_kidUsageHeartbeat) clearInterval(_kidUsageHeartbeat);
  if (!DB.currentUser || DB.currentUser.role !== 'kid' || !localStorage.getItem('sevenk_jwt')) return;
  const heartbeat = async () => {
    try {
      const res = await fetch('/api/kid/heartbeat', { method:'POST', headers:{ Authorization:'Bearer '+localStorage.getItem('sevenk_jwt') } });
      const data = await res.json();
      if (!res.ok || data.limitReached) {
        clearInterval(_kidUsageHeartbeat); _kidUsageHeartbeat = null;
        localStorage.removeItem('sevenk_jwt'); DB.currentUser = null; showScreen('screen-landing');
        alert(data.error || 'Your daily learning time is complete. Please ask your parent if you need more time.');
      }
    } catch (_) { /* offline: preserve local learning; server checks resume when online */ }
  };
  heartbeat();
  _kidUsageHeartbeat = setInterval(heartbeat, 60000);
}
const _renderKidDashboardV3 = renderKidDashboard;
renderKidDashboard = function() { _renderKidDashboardV3(); startKidUsageHeartbeat(); };


// Administrator global resource manager (PostgreSQL-backed API).
async function loadGlobalResources() {
  const host=document.getElementById('global-resource-list'); if(!host) return;
  const token=localStorage.getItem('sevenk_jwt'); if(!token){host.textContent='Sign in as administrator to manage global resources.';return;}
  try { const r=await fetch('/api/resources',{headers:{Authorization:'Bearer '+token,'Cache-Control':'no-cache'}}); const d=await r.json(); if(!r.ok) throw new Error(d.error||'Load failed');
    host.innerHTML=(d.resources||[]).map(x=>`<div class="report-item"><strong>${escapeHtml(x.title)}</strong><p class="hint">${escapeHtml(x.type)} · ${escapeHtml(x.description||'')}</p><a href="${escapeHtml(x.url)}" target="_blank" rel="noopener">Open resource</a><button class="btn btn-sm btn-danger" data-resource-delete="${escapeHtml(x.id)}" style="margin-left:.5rem">Remove</button></div>`).join('') || '<p class="hint">No global resources published yet.</p>';
    host.querySelectorAll('[data-resource-delete]').forEach(b=>b.addEventListener('click',async()=>{if(!confirm('Remove this global resource?'))return;const rr=await fetch('/api/admin/resources/'+encodeURIComponent(b.dataset.resourceDelete),{method:'DELETE',headers:{Authorization:'Bearer '+token}});if(rr.ok)loadGlobalResources();else alert('Could not remove resource.');}));
  } catch(e){host.textContent=e.message;}
}
document.getElementById('form-global-resource')?.addEventListener('submit',async e=>{
  e.preventDefault(); const token=localStorage.getItem('sevenk_jwt'); const status=document.getElementById('global-resource-status');
  if(!token){status.textContent='Please sign in as administrator.';return;}
  const form=new FormData(); form.append('title',document.getElementById('global-resource-title').value.trim()); form.append('type',document.getElementById('global-resource-type').value); form.append('description',document.getElementById('global-resource-description').value.trim()); form.append('url',document.getElementById('global-resource-url').value.trim());
  form.append('keyStage', document.getElementById('global-resource-ks')?.value || '');
  form.append('grade', document.getElementById('global-resource-grade')?.value || 'Core');
  const file=document.getElementById('global-resource-file').files[0]; if(file) form.append('file',file);
  status.textContent='Publishing…';
  try {const r=await fetch('/api/admin/resources',{method:'POST',headers:{Authorization:'Bearer '+token},body:form});const d=await r.json();if(!r.ok)throw new Error(d.error||'Publish failed');status.textContent='Published globally.';e.target.reset();loadGlobalResources();if(d.resource?.type==='video'||d.resource?.type==='welcome')syncFamilyFromServer();}
  catch(err){status.textContent=err.message;}
});
// Global resources removed — use Library Books instead.
// document.querySelector('[data-panel="admin-resources"]')?.addEventListener('click',loadGlobalResources);


async function loadKidGlobalResources() {
  const host=document.getElementById('kid-global-resources'); if(!host) return;
  const token=localStorage.getItem('sevenk_jwt'); if(!token){host.innerHTML='<p class="hint">Sign in to access shared learning resources.</p>';return;}
  try { const r=await fetch('/api/resources',{headers:{Authorization:'Bearer '+token,'Cache-Control':'no-cache'}}); const d=await r.json(); if(!r.ok) throw new Error(d.error||'Unable to load resources');
    host.innerHTML=(d.resources||[]).map(x=>`<div class="report-item"><strong>${escapeHtml(x.title)}</strong><p class="hint">${escapeHtml(x.type)} · ${escapeHtml(x.keyStage||'All stages')} · ${escapeHtml(x.grade||'')} · ${escapeHtml(x.description||'')}</p><a href="${escapeHtml(x.url)}" target="_blank" rel="noopener">Open resource ↗</a></div>`).join('') || '<p class="hint">New shared books, PDFs and learning resources will appear here.</p>';
  } catch(e) { host.innerHTML='<p class="hint">Global resources are temporarily unavailable. Please reconnect and try again.</p>'; }
}
document.querySelector('[data-panel="library"]')?.addEventListener('click',() => { refreshSharedLibrary(); });

// =====================================================
// UPGRADE: Drawing stamps — free drag inside board + expandable + undo
(function upgradeDrawingStamps() {
  const canvas = document.getElementById('art-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  const STAMPS = {
    eye:'👁', ear:'👂', leg:'🦵', arm:'💪', hand:'✋', foot:'🦶',
    tyre:'🛞', door:'🚪', wheel:'⚙️', window:'🪟', smile:'😊', nose:'👃', mouth:'👄',
    star:'⭐', heart:'❤️', sun:'☀️', cloud:'☁️', tree:'🌳', flower:'🌸',
    car:'🚗', house:'🏠', rocket:'🚀', book:'📚', ball:'⚽'
  };
  const REFS = { apple:'🍎', house:'🏠', tree:'🌳', cat:'🐱', star:'⭐', flower:'🌸', car:'🚗', fish:'🐟', robot:'🤖', face:'🙂' };

  let layer = document.getElementById('art-object-layer');
  const wrap = canvas.closest('.draw-canvas-wrap') || canvas.parentElement;
  if (!layer && wrap) {
    layer = document.createElement('div');
    layer.id = 'art-object-layer';
    wrap.appendChild(layer);
  }
  if (wrap) wrap.style.position = 'relative';
  function syncLayerSize() {
    if (!layer || !canvas) return;
    layer.style.position = 'absolute';
    layer.style.left = '0';
    layer.style.top = '0';
    layer.style.width = '100%';
    layer.style.height = '100%';
    layer.style.pointerEvents = 'none';
    layer.style.zIndex = '20';
  }
  syncLayerSize();
  try { window.addEventListener('resize', syncLayerSize); } catch (_) {}

  /** @type {{id:string,emoji:string,x:number,y:number,scale:number}[]} */
  let objects = [];
  let selectedId = null;
  let history = [];
  let dragState = null; // { id, startX, startY, origX, origY }

  function canvasPointFromClient(clientX, clientY) {
    const rect = canvas.getBoundingClientRect();
    return {
      x: ((clientX - rect.left) / Math.max(1, rect.width)) * canvas.width,
      y: ((clientY - rect.top) / Math.max(1, rect.height)) * canvas.height
    };
  }

  function snapshot() {
    try {
      history.push({ objects: JSON.parse(JSON.stringify(objects)), ink: canvas.toDataURL('image/png') });
      if (history.length > 40) history.shift();
    } catch (_) {}
  }

  function restoreSnap(snap) {
    objects = snap.objects || [];
    selectedId = null;
    const img = new Image();
    img.onload = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.drawImage(img, 0, 0);
      renderObjects();
    };
    if (snap.ink) img.src = snap.ink;
    else {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      renderObjects();
    }
  }

  function fontPx(scale) {
    // scale 40–220 maps to readable emoji size relative to canvas
    const base = Math.max(28, Math.round(canvas.width * 0.10));
    return Math.round(base * (Number(scale) || 100) / 100);
  }

  function renderObjects() {
    if (!layer) return;
    layer.innerHTML = '';
    objects.forEach(o => {
      const el = document.createElement('div');
      el.className = 'art-obj' + (o.id === selectedId ? ' selected' : '');
      el.dataset.id = o.id;
      el.textContent = o.emoji;
      el.style.left = (o.x / canvas.width * 100) + '%';
      el.style.top = (o.y / canvas.height * 100) + '%';
      el.style.transform = 'translate(-50%, -50%)';
      el.style.fontSize = fontPx(o.scale) + 'px';
      el.style.touchAction = 'none';
      // Resize handle for expand/shrink
      const handle = document.createElement('span');
      handle.className = 'art-obj-handle';
      handle.title = 'Drag to resize';
      handle.addEventListener('pointerdown', (e) => {
        e.preventDefault();
        e.stopPropagation();
        selectedId = o.id;
        const scaleEl = document.getElementById('stamp-scale');
        if (scaleEl) scaleEl.value = String(o.scale || 100);
        const pt = canvasPointFromClient(e.clientX, e.clientY);
        dragState = { id: o.id, lastX: pt.x, lastY: pt.y, mode: 'scale' };
        try { handle.setPointerCapture(e.pointerId); } catch (_) {}
        layer.querySelectorAll('.art-obj').forEach(n => n.classList.toggle('selected', n.dataset.id === o.id));
      }, { passive: false });
      el.appendChild(handle);
      el.addEventListener('pointerdown', (e) => {
        if (e.target === handle || (e.target && e.target.classList && e.target.classList.contains('art-obj-handle'))) return;
        e.preventDefault();
        e.stopPropagation();
        selectedId = o.id;
        const scaleEl = document.getElementById('stamp-scale');
        if (scaleEl) scaleEl.value = String(o.scale || 100);
        const pt = canvasPointFromClient(e.clientX, e.clientY);
        dragState = { id: o.id, lastX: pt.x, lastY: pt.y, mode: 'move' };
        try { el.setPointerCapture(e.pointerId); } catch (_) {}
        layer.querySelectorAll('.art-obj').forEach(n => n.classList.toggle('selected', n.dataset.id === o.id));
      }, { passive: false });
      layer.appendChild(el);
    });
  }

  // Robust stamp dragging (pointer + touch). Do not re-render mid-drag.
  function onStampPointerMove(e) {
    if (!dragState) return;
    e.preventDefault();
    e.stopPropagation();
    const obj = objects.find(x => x.id === dragState.id);
    if (!obj) return;
    const clientX = e.clientX != null ? e.clientX : (e.touches && e.touches[0] && e.touches[0].clientX);
    const clientY = e.clientY != null ? e.clientY : (e.touches && e.touches[0] && e.touches[0].clientY);
    if (clientX == null || clientY == null) return;
    const pt = canvasPointFromClient(clientX, clientY);
    if (dragState.mode === 'scale') {
      const dx = pt.x - dragState.lastX;
      obj.scale = Math.max(40, Math.min(220, (obj.scale || 100) + dx * 0.35));
      dragState.lastX = pt.x;
      dragState.lastY = pt.y;
      const el = layer && layer.querySelector('[data-id="' + CSS.escape(obj.id) + '"]');
      if (el) {
        el.style.fontSize = fontPx(obj.scale) + 'px';
        const scaleEl = document.getElementById('stamp-scale');
        if (scaleEl) scaleEl.value = String(Math.round(obj.scale));
      }
      return;
    }
    const dx = pt.x - dragState.lastX;
    const dy = pt.y - dragState.lastY;
    dragState.lastX = pt.x;
    dragState.lastY = pt.y;
    obj.x = Math.max(8, Math.min(canvas.width - 8, obj.x + dx));
    obj.y = Math.max(8, Math.min(canvas.height - 8, obj.y + dy));
    const el = layer && layer.querySelector('[data-id="' + CSS.escape(obj.id) + '"]');
    if (el) {
      el.style.left = (obj.x / canvas.width * 100) + '%';
      el.style.top = (obj.y / canvas.height * 100) + '%';
      el.style.transform = 'translate(-50%, -50%)';
    }
  }
  function onStampPointerUp(e) {
    if (!dragState) return;
    try {
      const el = layer && layer.querySelector('[data-id="' + CSS.escape(dragState.id) + '"]');
      if (el && e && e.pointerId != null) el.releasePointerCapture(e.pointerId);
    } catch (_) {}
    dragState = null;
    snapshot();
  }
  // Capture phase so canvas / scroll cannot steal the gesture
  document.addEventListener('pointermove', onStampPointerMove, { passive: false, capture: true });
  document.addEventListener('pointerup', onStampPointerUp, { capture: true });
  document.addEventListener('pointercancel', onStampPointerUp, { capture: true });
  document.addEventListener('touchmove', function(e) {
    if (dragState) { e.preventDefault(); }
  }, { passive: false, capture: true });
  // Prevent the freehand canvas from stealing the gesture while a stamp is dragged
  const _artCanvasPointerDown = canvas.onpointerdown;
  canvas.addEventListener('pointerdown', (e) => {
    if (dragState) {
      e.preventDefault();
      e.stopPropagation();
    }
  }, true);

  function addObject(emoji, clientX, clientY) {
    snapshot();
    const pt = canvasPointFromClient(clientX, clientY);
    const scale = Number(document.getElementById('stamp-scale')?.value || 100);
    const obj = {
      id: 'o' + Date.now() + Math.random().toString(36).slice(2, 5),
      emoji,
      x: pt.x,
      y: pt.y,
      scale
    };
    objects.push(obj);
    selectedId = obj.id;
    renderObjects();
  }

  document.querySelectorAll('.stamp-btn').forEach(btn => {
    btn.setAttribute('draggable', 'true');
    btn.addEventListener('dragstart', (e) => {
      e.dataTransfer.setData('text/stamp', btn.dataset.stamp || '');
      e.dataTransfer.effectAllowed = 'copy';
    });
    btn.addEventListener('click', () => {
      const emoji = STAMPS[btn.dataset.stamp] || '⭐';
      const r = canvas.getBoundingClientRect();
      addObject(emoji, r.left + r.width / 2, r.top + r.height / 2);
    });
  });

  function onDrop(e) {
    e.preventDefault();
    e.stopPropagation();
    const key = e.dataTransfer.getData('text/stamp') || e.dataTransfer.getData('text/plain');
    const emoji = STAMPS[key] || (key && key.length <= 4 ? key : null) || '⭐';
    addObject(emoji, e.clientX, e.clientY);
  }
  canvas.addEventListener('dragover', (e) => e.preventDefault());
  canvas.addEventListener('drop', onDrop);
  if (wrap) {
    wrap.addEventListener('dragover', (e) => e.preventDefault());
    wrap.addEventListener('drop', onDrop);
  }
  if (layer) {
    layer.addEventListener('dragover', (e) => e.preventDefault());
    layer.addEventListener('drop', onDrop);
  }

  // Expand selected stamp
  document.getElementById('stamp-scale')?.addEventListener('input', (e) => {
    if (!selectedId) return;
    const obj = objects.find(o => o.id === selectedId);
    if (!obj) return;
    obj.scale = Number(e.target.value) || 100;
    const el = layer && layer.querySelector('[data-id="' + obj.id + '"]');
    if (el) el.style.fontSize = fontPx(obj.scale) + 'px';
  });
  document.getElementById('stamp-scale')?.addEventListener('change', () => snapshot());

  document.getElementById('btn-draw-undo')?.addEventListener('click', () => {
    if (history.length <= 1) {
      objects = [];
      selectedId = null;
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      renderObjects();
      history = [];
      snapshot();
      return;
    }
    history.pop();
    restoreSnap(history[history.length - 1]);
  });

  document.getElementById('btn-draw-clear')?.addEventListener('click', () => {
    snapshot();
    objects = [];
    selectedId = null;
    renderObjects();
  });

  // Bake stamps into pixels before existing save handler runs
  document.getElementById('btn-draw-save')?.addEventListener('click', () => {
    objects.forEach(o => {
      ctx.save();
      ctx.font = fontPx(o.scale) + 'px serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(o.emoji, o.x, o.y);
      ctx.restore();
    });
    objects = [];
    selectedId = null;
    renderObjects();
    snapshot();
  }, true);

  document.getElementById('draw-reference')?.addEventListener('change', (e) => {
    const prev = document.getElementById('draw-ref-preview');
    if (!prev) return;
    if (!e.target.value) {
      prev.textContent = '';
      prev.classList.remove('ref-top-center');
      return;
    }
    prev.textContent = REFS[e.target.value] || '';
    prev.classList.add('ref-top-center');
  });

  // Prevent pen from drawing while interacting with stamps
  const blockPen = (e) => {
    if (e.target && e.target.classList && e.target.classList.contains('art-obj')) {
      e.stopPropagation();
    }
  };
  layer?.addEventListener('pointerdown', blockPen, true);

  snapshot();
})();

// Picture puzzle game – full image sliced into numbered tiles
(function picturePuzzle() {
  let tiles = [], size = 4, empty = 0, timer = null, seconds = 60, score = 0, solved = false;
  let pieceBg = {}; // index -> dataURL for correct piece
  const PUZZLE_IMAGES = {
    cat: null, house: null, car: null, tree: null, robot: null
  };

  function drawSourceImage(key, sizePx) {
    const canvas = document.createElement('canvas');
    canvas.width = sizePx;
    canvas.height = sizePx;
    const ctx = canvas.getContext('2d');
    // Colourful full-scene drawings so each puzzle is a real picture
    const scenes = {
      cat: () => {
        ctx.fillStyle = '#87CEEB'; ctx.fillRect(0,0,sizePx,sizePx);
        ctx.fillStyle = '#7CB342'; ctx.fillRect(0, sizePx*0.7, sizePx, sizePx*0.3);
        ctx.fillStyle = '#FFB74D'; // cat body
        ctx.beginPath(); ctx.ellipse(sizePx*0.5, sizePx*0.55, sizePx*0.28, sizePx*0.22, 0, 0, Math.PI*2); ctx.fill();
        ctx.beginPath(); ctx.arc(sizePx*0.5, sizePx*0.38, sizePx*0.16, 0, Math.PI*2); ctx.fill(); // head
        ctx.fillStyle = '#FFB74D';
        ctx.beginPath(); ctx.moveTo(sizePx*0.38, sizePx*0.28); ctx.lineTo(sizePx*0.34, sizePx*0.12); ctx.lineTo(sizePx*0.46, sizePx*0.28); ctx.fill();
        ctx.beginPath(); ctx.moveTo(sizePx*0.62, sizePx*0.28); ctx.lineTo(sizePx*0.66, sizePx*0.12); ctx.lineTo(sizePx*0.54, sizePx*0.28); ctx.fill();
        ctx.fillStyle = '#5D4037';
        ctx.beginPath(); ctx.arc(sizePx*0.44, sizePx*0.36, sizePx*0.025, 0, Math.PI*2); ctx.fill();
        ctx.beginPath(); ctx.arc(sizePx*0.56, sizePx*0.36, sizePx*0.025, 0, Math.PI*2); ctx.fill();
        ctx.strokeStyle = '#5D4037'; ctx.lineWidth = 2;
        ctx.beginPath(); ctx.moveTo(sizePx*0.5, sizePx*0.4); ctx.lineTo(sizePx*0.5, sizePx*0.45); ctx.stroke();
        ctx.fillStyle = '#E91E63';
        ctx.beginPath(); ctx.moveTo(sizePx*0.5, sizePx*0.46); ctx.lineTo(sizePx*0.47, sizePx*0.49); ctx.lineTo(sizePx*0.53, sizePx*0.49); ctx.fill();
        // sun
        ctx.fillStyle = '#FFEB3B';
        ctx.beginPath(); ctx.arc(sizePx*0.85, sizePx*0.15, sizePx*0.08, 0, Math.PI*2); ctx.fill();
      },
      house: () => {
        ctx.fillStyle = '#81D4FA'; ctx.fillRect(0,0,sizePx,sizePx);
        ctx.fillStyle = '#66BB6A'; ctx.fillRect(0, sizePx*0.75, sizePx, sizePx*0.25);
        ctx.fillStyle = '#EF5350'; // roof
        ctx.beginPath(); ctx.moveTo(sizePx*0.15, sizePx*0.45); ctx.lineTo(sizePx*0.5, sizePx*0.18); ctx.lineTo(sizePx*0.85, sizePx*0.45); ctx.closePath(); ctx.fill();
        ctx.fillStyle = '#FFE0B2'; ctx.fillRect(sizePx*0.22, sizePx*0.45, sizePx*0.56, sizePx*0.35);
        ctx.fillStyle = '#5D4037'; ctx.fillRect(sizePx*0.42, sizePx*0.58, sizePx*0.16, sizePx*0.22); // door
        ctx.fillStyle = '#29B6F6'; ctx.fillRect(sizePx*0.28, sizePx*0.52, sizePx*0.12, sizePx*0.12);
        ctx.fillRect(sizePx*0.6, sizePx*0.52, sizePx*0.12, sizePx*0.12);
        ctx.fillStyle = '#FFEB3B';
        ctx.beginPath(); ctx.arc(sizePx*0.85, sizePx*0.15, sizePx*0.08, 0, Math.PI*2); ctx.fill();
      },
      car: () => {
        ctx.fillStyle = '#BBDEFB'; ctx.fillRect(0,0,sizePx,sizePx);
        ctx.fillStyle = '#81C784'; ctx.fillRect(0, sizePx*0.7, sizePx, sizePx*0.3);
        ctx.fillStyle = '#E53935';
        ctx.fillRect(sizePx*0.15, sizePx*0.45, sizePx*0.7, sizePx*0.2);
        ctx.beginPath(); ctx.moveTo(sizePx*0.28, sizePx*0.45); ctx.lineTo(sizePx*0.38, sizePx*0.32); ctx.lineTo(sizePx*0.62, sizePx*0.32); ctx.lineTo(sizePx*0.72, sizePx*0.45); ctx.fill();
        ctx.fillStyle = '#90CAF9'; ctx.fillRect(sizePx*0.4, sizePx*0.35, sizePx*0.2, sizePx*0.1);
        ctx.fillStyle = '#212121';
        ctx.beginPath(); ctx.arc(sizePx*0.3, sizePx*0.68, sizePx*0.08, 0, Math.PI*2); ctx.fill();
        ctx.beginPath(); ctx.arc(sizePx*0.7, sizePx*0.68, sizePx*0.08, 0, Math.PI*2); ctx.fill();
        ctx.fillStyle = '#FFEB3B';
        ctx.beginPath(); ctx.arc(sizePx*0.12, sizePx*0.15, sizePx*0.07, 0, Math.PI*2); ctx.fill();
      },
      tree: () => {
        ctx.fillStyle = '#81D4FA'; ctx.fillRect(0,0,sizePx,sizePx);
        ctx.fillStyle = '#8BC34A'; ctx.fillRect(0, sizePx*0.8, sizePx, sizePx*0.2);
        ctx.fillStyle = '#6D4C41'; ctx.fillRect(sizePx*0.44, sizePx*0.5, sizePx*0.12, sizePx*0.35);
        ctx.fillStyle = '#2E7D32';
        ctx.beginPath(); ctx.arc(sizePx*0.5, sizePx*0.38, sizePx*0.22, 0, Math.PI*2); ctx.fill();
        ctx.beginPath(); ctx.arc(sizePx*0.38, sizePx*0.45, sizePx*0.16, 0, Math.PI*2); ctx.fill();
        ctx.beginPath(); ctx.arc(sizePx*0.62, sizePx*0.45, sizePx*0.16, 0, Math.PI*2); ctx.fill();
        ctx.fillStyle = '#E91E63';
        ctx.beginPath(); ctx.arc(sizePx*0.42, sizePx*0.35, sizePx*0.03, 0, Math.PI*2); ctx.fill();
        ctx.beginPath(); ctx.arc(sizePx*0.58, sizePx*0.4, sizePx*0.03, 0, Math.PI*2); ctx.fill();
        ctx.fillStyle = '#FFEB3B';
        ctx.beginPath(); ctx.arc(sizePx*0.85, sizePx*0.15, sizePx*0.08, 0, Math.PI*2); ctx.fill();
      },
      robot: () => {
        ctx.fillStyle = '#E3F2FD'; ctx.fillRect(0,0,sizePx,sizePx);
        ctx.fillStyle = '#90A4AE'; ctx.fillRect(sizePx*0.3, sizePx*0.25, sizePx*0.4, sizePx*0.28); // head
        ctx.fillStyle = '#546E7A'; ctx.fillRect(sizePx*0.25, sizePx*0.52, sizePx*0.5, sizePx*0.28); // body
        ctx.fillStyle = '#42A5F5';
        ctx.beginPath(); ctx.arc(sizePx*0.4, sizePx*0.38, sizePx*0.04, 0, Math.PI*2); ctx.fill();
        ctx.beginPath(); ctx.arc(sizePx*0.6, sizePx*0.38, sizePx*0.04, 0, Math.PI*2); ctx.fill();
        ctx.fillStyle = '#FF7043'; ctx.fillRect(sizePx*0.4, sizePx*0.44, sizePx*0.2, sizePx*0.04);
        ctx.fillStyle = '#78909C';
        ctx.fillRect(sizePx*0.12, sizePx*0.55, sizePx*0.12, sizePx*0.08);
        ctx.fillRect(sizePx*0.76, sizePx*0.55, sizePx*0.12, sizePx*0.08);
        ctx.fillRect(sizePx*0.32, sizePx*0.8, sizePx*0.1, sizePx*0.12);
        ctx.fillRect(sizePx*0.58, sizePx*0.8, sizePx*0.1, sizePx*0.12);
        ctx.fillStyle = '#FFEB3B';
        ctx.beginPath(); ctx.arc(sizePx*0.5, sizePx*0.12, sizePx*0.04, 0, Math.PI*2); ctx.fill();
        ctx.strokeStyle = '#FFEB3B'; ctx.lineWidth = 3;
        ctx.beginPath(); ctx.moveTo(sizePx*0.5, sizePx*0.16); ctx.lineTo(sizePx*0.5, sizePx*0.25); ctx.stroke();
      }
    };
    (scenes[key] || scenes.cat)();
    return canvas;
  }

  function sliceImage(key, n) {
    const sizePx = n * 96;
    const src = drawSourceImage(key, sizePx);
    const piece = sizePx / n;
    const map = {};
    for (let r = 0; r < n; r++) {
      for (let c = 0; c < n; c++) {
        const idx = r * n + c;
        const cnv = document.createElement('canvas');
        cnv.width = piece; cnv.height = piece;
        cnv.getContext('2d').drawImage(src, c * piece, r * piece, piece, piece, 0, 0, piece, piece);
        map[idx] = cnv.toDataURL('image/png');
      }
    }
    return map;
  }

  function shuffle(arr) {
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    if (arr.every((v, i) => v === i)) return shuffle(arr);
    return arr;
  }

  function renderBoard() {
    const board = document.getElementById('puzzle-board');
    if (!board) return;
    board.classList.add('image-puzzle');
    board.style.gridTemplateColumns = `repeat(${size}, 1fr)`;
    board.innerHTML = tiles.map((val, idx) => {
      if (val === size * size - 1) {
        return `<div class="puzzle-tile img-tile empty" data-i="${idx}"></div>`;
      }
      const bg = pieceBg[val] || '';
      return `<div class="puzzle-tile img-tile" data-i="${idx}" style="background-image:url('${bg}')"><span class="tile-num">${val + 1}</span></div>`;
    }).join('');
    board.querySelectorAll('.puzzle-tile:not(.empty)').forEach(el => {
      el.addEventListener('click', () => moveTile(+el.dataset.i));
    });
  }

  function moveTile(i) {
    if (solved) return;
    const er = Math.floor(empty / size), ec = empty % size;
    const r = Math.floor(i / size), c = i % size;
    if (Math.abs(er - r) + Math.abs(ec - c) !== 1) return;
    [tiles[empty], tiles[i]] = [tiles[i], tiles[empty]];
    empty = i;
    renderBoard();
    if (tiles.every((v, idx) => v === idx)) {
      solved = true;
      clearInterval(timer);
      score = Math.max(10, seconds * 5 + (6 - size) * 20);
      document.getElementById('puzzle-score').textContent = score;
      document.getElementById('puzzle-msg').textContent = '🎉 Perfect picture! Well done.';
      if (DB.currentUser) {
        DB.puzzleScores = DB.puzzleScores || [];
        DB.puzzleScores.push({ userId: DB.currentUser.id, score, size, at: new Date().toISOString() });
        saveData(DB);
      }
    }
  }

  let customImageDataUrl = null;
  document.getElementById('puzzle-upload')?.addEventListener('change', (e) => {
    const file = e.target.files && e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      customImageDataUrl = reader.result;
      const sel = document.getElementById('puzzle-image');
      if (sel) sel.value = 'custom';
      document.getElementById('puzzle-msg').textContent = 'Picture loaded! Press Start Puzzle.';
    };
    reader.readAsDataURL(file);
  });

  function sliceCustomImage(dataUrl, n) {
    return new Promise((resolve) => {
      const img = new Image();
      img.onload = () => {
        const sizePx = n * 96;
        const canvas = document.createElement('canvas');
        canvas.width = sizePx; canvas.height = sizePx;
        const ctx = canvas.getContext('2d');
        // cover fit
        const scale = Math.max(sizePx / img.width, sizePx / img.height);
        const w = img.width * scale, h = img.height * scale;
        ctx.drawImage(img, (sizePx - w) / 2, (sizePx - h) / 2, w, h);
        const piece = sizePx / n;
        const map = {};
        for (let r = 0; r < n; r++) {
          for (let c = 0; c < n; c++) {
            const idx = r * n + c;
            const cnv = document.createElement('canvas');
            cnv.width = piece; cnv.height = piece;
            cnv.getContext('2d').drawImage(canvas, c * piece, r * piece, piece, piece, 0, 0, piece, piece);
            map[idx] = cnv.toDataURL('image/png');
          }
        }
        resolve(map);
      };
      img.onerror = () => resolve(sliceImage('cat', n));
      img.src = dataUrl;
    });
  }

  async function startPuzzle() {
    const mode = document.getElementById('puzzle-mode')?.value || 'picture';
    const board = document.getElementById('puzzle-board');
    const wordBoard = document.getElementById('word-puzzle-board');
    const durationInput = document.getElementById('puzzle-duration');
    const userDuration = Math.max(30, Math.min(600, Number(durationInput?.value) || 120));

    if (mode === 'word') {
      if (board) board.classList.add('hidden');
      if (wordBoard) { wordBoard.classList.remove('hidden'); wordBoard.innerHTML = ''; }
      startWordPuzzle(userDuration);
      return;
    }

    if (board) board.classList.remove('hidden');
    if (wordBoard) wordBoard.classList.add('hidden');

    size = Number(document.getElementById('puzzle-size')?.value || 4);
    const pic = document.getElementById('puzzle-image')?.value || 'cat';
    if (pic === 'custom' && customImageDataUrl) {
      pieceBg = await sliceCustomImage(customImageDataUrl, size);
    } else {
      pieceBg = sliceImage(pic === 'custom' ? 'cat' : pic, size);
    }
    tiles = Array.from({ length: size * size }, (_, i) => i);
    tiles = shuffle(tiles);
    empty = tiles.indexOf(size * size - 1);
    solved = false;
    // Kid-adjustable duration (increased default / lap)
    seconds = userDuration;
    score = 0;
    document.getElementById('puzzle-score').textContent = '0';
    document.getElementById('puzzle-msg').textContent = 'Arrange the pieces to complete the picture!';
    document.getElementById('puzzle-timer').textContent = seconds;
    clearInterval(timer);
    timer = setInterval(() => {
      seconds--;
      document.getElementById('puzzle-timer').textContent = Math.max(0, seconds);
      if (seconds <= 0) {
        clearInterval(timer);
        document.getElementById('puzzle-msg').textContent = '⏰ Time up! Try again or give yourself more time.';
        solved = true;
      }
    }, 1000);
    renderBoard();
  }

  // ——— Word Search puzzle (grid + draw straight line through letters) ———
  const WORD_BANK = ['CAT','DOG','SUN','MOON','STAR','BOOK','TREE','FISH','BIRD','HOME','PLAY','READ','LOVE','KIND','HOPE','RAIN','WIND','FIRE','WATER','EARTH','SCHOOL','FRIEND','FAMILY','HAPPY','LEARN','WRITE','MUSIC','DANCE','SMILE','PEACE'];

  function speakWord(text) {
    try {
      if (!window.speechSynthesis) return;
      window.speechSynthesis.cancel();
      const u = new SpeechSynthesisUtterance(String(text));
      u.rate = 0.9;
      u.pitch = 1.05;
      u.volume = 1;
      // Prefer a clearer English voice when available
      const voices = window.speechSynthesis.getVoices() || [];
      const preferred = voices.find(v => /en(-|_)?(US|GB|NG|AU)?/i.test(v.lang) && /female|samantha|google|microsoft/i.test(v.name))
        || voices.find(v => /^en/i.test(v.lang));
      if (preferred) u.voice = preferred;
      window.speechSynthesis.speak(u);
    } catch (e) { console.warn('TTS', e); }
  }

  function startWordPuzzle(duration) {
    const wordBoard = document.getElementById('word-puzzle-board');
    if (!wordBoard) return;
    const custom = (document.getElementById('word-puzzle-word')?.value || '').trim().toUpperCase().replace(/[^A-Z, ]/g, '');
    let targetWords;
    if (custom) {
      targetWords = custom.split(/[,\s]+/).map(w => w.replace(/[^A-Z]/g, '')).filter(w => w.length >= 3).slice(0, 8);
    }
    if (!targetWords || !targetWords.length) {
      const shuffled = WORD_BANK.slice().sort(() => Math.random() - 0.5);
      targetWords = shuffled.slice(0, 6);
    }
    const gridSize = Math.max(8, Math.min(12, Math.max(...targetWords.map(w => w.length)) + 2));
    const grid = Array.from({ length: gridSize }, () => Array(gridSize).fill(null));
    const placed = []; // { word, cells: [{r,c}, ...] }
    const dirs = [
      [0, 1], [1, 0], [1, 1], [0, -1], [-1, 0], [-1, -1], [1, -1], [-1, 1]
    ];

    function canPlace(word, r, c, dr, dc) {
      for (let i = 0; i < word.length; i++) {
        const nr = r + dr * i, nc = c + dc * i;
        if (nr < 0 || nc < 0 || nr >= gridSize || nc >= gridSize) return false;
        if (grid[nr][nc] && grid[nr][nc] !== word[i]) return false;
      }
      return true;
    }
    function placeWord(word) {
      const attempts = 80;
      for (let a = 0; a < attempts; a++) {
        const [dr, dc] = dirs[Math.floor(Math.random() * dirs.length)];
        const r = Math.floor(Math.random() * gridSize);
        const c = Math.floor(Math.random() * gridSize);
        if (!canPlace(word, r, c, dr, dc)) continue;
        const cells = [];
        for (let i = 0; i < word.length; i++) {
          const nr = r + dr * i, nc = c + dc * i;
          grid[nr][nc] = word[i];
          cells.push({ r: nr, c: nc });
        }
        placed.push({ word, cells });
        return true;
      }
      return false;
    }
    targetWords.forEach(w => placeWord(w));
    // fill empty cells with random letters
    const alphabet = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
    for (let r = 0; r < gridSize; r++) {
      for (let c = 0; c < gridSize; c++) {
        if (!grid[r][c]) grid[r][c] = alphabet[Math.floor(Math.random() * 26)];
      }
    }

    const foundWords = new Set();
    let selecting = false;
    let path = []; // [{r,c,el}]
    let lineDir = null;

    solved = false;
    seconds = duration;
    score = 0;
    document.getElementById('puzzle-score').textContent = '0 / ' + placed.length;
    document.getElementById('puzzle-timer').textContent = seconds;
    document.getElementById('puzzle-msg').textContent = 'Draw a straight line through letters to find each word. Correct lines stay; the word is spoken aloud.';
    clearInterval(timer);
    timer = setInterval(() => {
      seconds--;
      document.getElementById('puzzle-timer').textContent = Math.max(0, seconds);
      if (seconds <= 0) {
        clearInterval(timer);
        solved = true;
        const total = placed.length;
        const got = foundWords.size;
        score = total ? Math.round((got / total) * 100) : 0;
        document.getElementById('puzzle-score').textContent = got + ' / ' + total + ' (' + score + '%)';
        document.getElementById('puzzle-msg').textContent = '⏰ Time up! You found ' + got + ' of ' + total + ' words.';
        if (DB.currentUser) {
          DB.puzzleScores = DB.puzzleScores || [];
          DB.puzzleScores.push({ userId: DB.currentUser.id, score, type: 'wordsearch', found: got, total, at: new Date().toISOString() });
          saveData(DB);
        }
      }
    }, 1000);

    wordBoard.classList.add('is-fullscreen-play');
    wordBoard.innerHTML = `
      <div style="margin-bottom:0.6rem">
        <strong style="color:#0f172a;font-size:1.1rem">Find these words:</strong>
        <div id="ws-word-list" style="display:flex;flex-wrap:wrap;gap:0.4rem;margin-top:0.4rem"></div>
      </div>
      <div id="ws-grid-wrap" style="position:relative;display:inline-block;touch-action:none;user-select:none">
        <div id="ws-grid" style="display:grid;gap:2px;background:#CBD5E1;padding:4px;border-radius:12px"></div>
        <svg id="ws-lines" style="position:absolute;left:0;top:0;width:100%;height:100%;pointer-events:none;overflow:visible"></svg>
      </div>
      <p class="hint" style="margin-top:0.6rem">Press and drag in a straight line (horizontal, vertical or diagonal). Lift to check.</p>
    `;
    const listEl = document.getElementById('ws-word-list');
    listEl.innerHTML = placed.map(p =>
      `<span id="ws-tag-${p.word}" class="ws-word-tag" style="padding:0.35rem 0.7rem;border-radius:999px;background:#1e293b;color:#f8fafc;border:2px solid #38bdf8;font-weight:800;letter-spacing:0.05em;font-size:0.95rem">${p.word}</span>`
    ).join('');

    const gridEl = document.getElementById('ws-grid');
    const svg = document.getElementById('ws-lines');
    gridEl.style.gridTemplateColumns = `repeat(${gridSize}, minmax(36px, 48px))`;
    const cellEls = {};
    for (let r = 0; r < gridSize; r++) {
      for (let c = 0; c < gridSize; c++) {
        const cell = document.createElement('div');
        cell.className = 'ws-cell';
        cell.dataset.r = r;
        cell.dataset.c = c;
        cell.textContent = grid[r][c];
        cell.style.cssText = 'aspect-ratio:1;display:flex;align-items:center;justify-content:center;background:#fff;font-weight:800;font-size:0.95rem;border-radius:6px;cursor:pointer;color:#0F172A';
        gridEl.appendChild(cell);
        cellEls[r + ',' + c] = cell;
      }
    }

    function cellCenter(el) {
      const wrap = document.getElementById('ws-grid-wrap').getBoundingClientRect();
      const b = el.getBoundingClientRect();
      return { x: b.left + b.width / 2 - wrap.left, y: b.top + b.height / 2 - wrap.top };
    }

    function clearTempHighlights() {
      Object.values(cellEls).forEach(el => {
        if (!el.dataset.found) el.style.background = '#fff';
      });
    }

    function drawTempLine() {
      const old = svg.querySelector('#ws-temp');
      if (old) old.remove();
      if (path.length < 2) return;
      const pts = path.map(p => cellCenter(p.el));
      const line = document.createElementNS('http://www.w3.org/2000/svg', 'line');
      line.id = 'ws-temp';
      line.setAttribute('x1', pts[0].x);
      line.setAttribute('y1', pts[0].y);
      line.setAttribute('x2', pts[pts.length - 1].x);
      line.setAttribute('y2', pts[pts.length - 1].y);
      line.setAttribute('stroke', '#3B82F6');
      line.setAttribute('stroke-width', '6');
      line.setAttribute('stroke-linecap', 'round');
      line.setAttribute('opacity', '0.55');
      svg.appendChild(line);
    }

    function keepLine(pathCells, color) {
      if (pathCells.length < 2) return;
      const pts = pathCells.map(p => cellCenter(p.el));
      const line = document.createElementNS('http://www.w3.org/2000/svg', 'line');
      line.setAttribute('x1', pts[0].x);
      line.setAttribute('y1', pts[0].y);
      line.setAttribute('x2', pts[pts.length - 1].x);
      line.setAttribute('y2', pts[pts.length - 1].y);
      line.setAttribute('stroke', color || '#16A34A');
      line.setAttribute('stroke-width', '8');
      line.setAttribute('stroke-linecap', 'round');
      line.setAttribute('opacity', '0.45');
      svg.appendChild(line);
    }

    function cellFromPoint(clientX, clientY) {
      const el = document.elementFromPoint(clientX, clientY);
      if (!el || !el.classList.contains('ws-cell')) return null;
      return { r: +el.dataset.r, c: +el.dataset.c, el };
    }

    function sameDirection(a, b, c) {
      // b is between a and c in a straight line (8 directions)
      const dr1 = b.r - a.r, dc1 = b.c - a.c;
      const dr2 = c.r - b.r, dc2 = c.c - b.c;
      // normalize to unit steps
      const n1 = Math.max(Math.abs(dr1), Math.abs(dc1)) || 1;
      const n2 = Math.max(Math.abs(dr2), Math.abs(dc2)) || 1;
      const u1 = [Math.sign(dr1), Math.sign(dc1)];
      const u2 = [Math.sign(dr2), Math.sign(dc2)];
      // allow only single-step neighbours in same direction
      if (Math.abs(dr2) > 1 || Math.abs(dc2) > 1) return false;
      if (Math.abs(dr2) === 0 && Math.abs(dc2) === 0) return false;
      if (!lineDir) {
        lineDir = u2;
        return true;
      }
      return lineDir[0] === u2[0] && lineDir[1] === u2[1];
    }

    function startSelect(e) {
      if (solved) return;
      e.preventDefault();
      const t = e.touches ? e.touches[0] : e;
      const cell = cellFromPoint(t.clientX, t.clientY);
      if (!cell) return;
      selecting = true;
      path = [cell];
      lineDir = null;
      clearTempHighlights();
      cell.el.style.background = '#BFDBFE';
    }

    function moveSelect(e) {
      if (!selecting || solved) return;
      e.preventDefault();
      const t = e.touches ? e.touches[0] : e;
      const cell = cellFromPoint(t.clientX, t.clientY);
      if (!cell) return;
      const last = path[path.length - 1];
      if (last.r === cell.r && last.c === cell.c) return;
      // avoid duplicates
      if (path.some(p => p.r === cell.r && p.c === cell.c)) return;
      if (path.length === 1) {
        const dr = cell.r - last.r, dc = cell.c - last.c;
        if (Math.abs(dr) > 1 || Math.abs(dc) > 1) return;
        if (dr === 0 && dc === 0) return;
        lineDir = [Math.sign(dr), Math.sign(dc)];
        path.push(cell);
      } else {
        if (!sameDirection(path[path.length - 2], last, cell)) return;
        // must be adjacent step in lineDir
        const dr = cell.r - last.r, dc = cell.c - last.c;
        if (Math.sign(dr) !== lineDir[0] || Math.sign(dc) !== lineDir[1]) return;
        if (Math.abs(dr) > 1 || Math.abs(dc) > 1) return;
        path.push(cell);
      }
      cell.el.style.background = '#BFDBFE';
      drawTempLine();
    }

    function endSelect(e) {
      if (!selecting) return;
      selecting = false;
      const temp = svg.querySelector('#ws-temp');
      if (temp) temp.remove();
      if (path.length < 2 || solved) {
        clearTempHighlights();
        path = [];
        lineDir = null;
        return;
      }
      const selected = path.map(p => grid[p.r][p.c]).join('');
      const reversed = selected.split('').reverse().join('');
      const match = placed.find(p => !foundWords.has(p.word) && (p.word === selected || p.word === reversed));
      if (match) {
        foundWords.add(match.word);
        path.forEach(p => {
          p.el.style.background = '#86EFAC';
          p.el.dataset.found = '1';
          p.el.style.color = '#14532D';
        });
        keepLine(path, '#16A34A');
        const tag = document.getElementById('ws-tag-' + match.word);
        if (tag) {
          tag.style.background = '#16A34A';
          tag.style.color = '#fff';
          tag.style.textDecoration = 'line-through';
        }
        speakWord(match.word);
        const got = foundWords.size;
        const total = placed.length;
        document.getElementById('puzzle-score').textContent = got + ' / ' + total;
        document.getElementById('puzzle-msg').textContent = '✓ Found “' + match.word + '”! (' + got + ' of ' + total + ')';
        if (got >= total) {
          solved = true;
          clearInterval(timer);
          score = 100;
          document.getElementById('puzzle-score').textContent = total + ' / ' + total + ' (100%)';
          document.getElementById('puzzle-msg').textContent = '🎉 All words found! Great job!';
          if (DB.currentUser) {
            DB.puzzleScores = DB.puzzleScores || [];
            DB.puzzleScores.push({ userId: DB.currentUser.id, score: 100, type: 'wordsearch', found: total, total, at: new Date().toISOString() });
            saveData(DB);
          }
        }
      } else {
        clearTempHighlights();
        document.getElementById('puzzle-msg').textContent = 'Not a listed word — try another line.';
      }
      path = [];
      lineDir = null;
    }

    const wrap = document.getElementById('ws-grid-wrap');
    wrap.addEventListener('mousedown', startSelect);
    wrap.addEventListener('mousemove', moveSelect);
    window.addEventListener('mouseup', endSelect);
    wrap.addEventListener('touchstart', startSelect, { passive: false });
    wrap.addEventListener('touchmove', moveSelect, { passive: false });
    wrap.addEventListener('touchend', endSelect);
    wrap.addEventListener('touchcancel', endSelect);
  }

  // Toggle UI for mode
  document.getElementById('puzzle-mode')?.addEventListener('change', () => {
    const mode = document.getElementById('puzzle-mode')?.value;
    const imgLabel = document.getElementById('puzzle-image-label');
    const setup = document.getElementById('word-puzzle-setup');
    if (mode === 'word') {
      if (imgLabel) imgLabel.classList.add('hidden');
      if (setup) setup.classList.remove('hidden');
    } else {
      if (imgLabel) imgLabel.classList.remove('hidden');
      if (setup) setup.classList.add('hidden');
    }
  });

  document.getElementById('btn-puzzle-start')?.addEventListener('click', startPuzzle);
})();

// Handwriting board for English writing
(function handwritingBoard() {
  const typeSel = document.getElementById('write-type');
  const typedArea = document.getElementById('write-typed-area');
  const hwArea = document.getElementById('write-handwriting-area');
  const canvas = document.getElementById('hw-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  let drawing = false;

  function showMode() {
    const isHw = typeSel?.value === 'handwriting';
    if (typedArea) typedArea.classList.toggle('hidden', isHw);
    if (hwArea) hwArea.classList.toggle('hidden', !isHw);
  }
  typeSel?.addEventListener('change', showMode);
  showMode();

  function pos(e) {
    const r = canvas.getBoundingClientRect();
    const t = e.touches ? e.touches[0] : e;
    return {
      x: (t.clientX - r.left) * (canvas.width / r.width),
      y: (t.clientY - r.top) * (canvas.height / r.height)
    };
  }
  function start(e) { e.preventDefault(); drawing = true; const p = pos(e); ctx.beginPath(); ctx.moveTo(p.x, p.y); }
  function move(e) {
    if (!drawing) return;
    e.preventDefault();
    const p = pos(e);
    ctx.lineWidth = Number(document.getElementById('hw-size')?.value || 5);
    ctx.strokeStyle = document.getElementById('hw-color')?.value || '#1e293b';
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.lineTo(p.x, p.y);
    ctx.stroke();
  }
  function end() { drawing = false; }
  canvas.addEventListener('mousedown', start);
  canvas.addEventListener('mousemove', move);
  canvas.addEventListener('mouseup', end);
  canvas.addEventListener('mouseleave', end);
  canvas.addEventListener('touchstart', start, { passive: false });
  canvas.addEventListener('touchmove', move, { passive: false });
  canvas.addEventListener('touchend', end);
  document.getElementById('btn-hw-clear')?.addEventListener('click', () => {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
  });

  // Extend save writing to include handwriting image
  const origSave = document.getElementById('btn-save-writing');
  if (origSave) {
    origSave.addEventListener('click', () => {
      if (typeSel?.value !== 'handwriting' || !DB.currentUser) return;
      // If body empty, still allow saving the canvas
      const title = (document.getElementById('write-title')?.value || 'Handwriting practice').trim();
      DB.writings = DB.writings || [];
      // Avoid double-save from existing handler if body was empty – push only if we have canvas content
      const dataUrl = canvas.toDataURL('image/png');
      const last = DB.writings[DB.writings.length - 1];
      if (!last || last.type !== 'handwriting' || last.title !== title || Date.now() - new Date(last.at).getTime() > 2000) {
        DB.writings.push({
          id: 'hw' + Date.now(),
          userId: DB.currentUser.id,
          type: 'handwriting',
          title,
          body: '[Handwriting board]',
          imageDataUrl: dataUrl,
          score: null,
          at: new Date().toISOString()
        });
        saveData(DB);
        if (typeof renderWritings === 'function') renderWritings();
      }
    }, true);
  }
})();

// Seed sample family request structure if missing
if (typeof DB !== 'undefined') {
  DB.familyRequests = DB.familyRequests || [];
}

// Filter practice questions by Key Stage when exam-year select changes (British system)
document.getElementById('btn-start-exam')?.addEventListener('click', () => {
  // Existing exam start logic uses DB.questions; ensure keyStage filter is applied if present
}, { once: false });

// Library year filter now uses KS values – map legacy year numbers if needed
const _origRenderLibraryList = typeof renderLibraryList === 'function' ? renderLibraryList : null;



// =====================================================
// Parent → Admin requests + Admin family statistics
// =====================================================
function ensureFamilyRequests() {
  DB.familyRequests = DB.familyRequests || [];
}

document.getElementById('form-parent-request')?.addEventListener('submit', (e) => {
  e.preventDefault();
  ensureFamilyRequests();
  if (!DB.currentUser || DB.currentUser.role !== 'parent') {
    alert('Only parents can send family requests.');
    return;
  }
  const type = document.getElementById('parent-req-type')?.value || 'support';
  const title = (document.getElementById('parent-req-title')?.value || '').trim();
  const message = (document.getElementById('parent-req-message')?.value || '').trim();
  if (!title || !message) return;
  const req = {
    id: 'freq' + Date.now(),
    parentId: DB.currentUser.id,
    parentName: DB.currentUser.fullName,
    type,
    title,
    message,
    status: 'pending',
    at: new Date().toISOString()
  };
  DB.familyRequests.unshift(req);
  saveData(DB);
  e.target.reset();
  const st = document.getElementById('parent-req-status');
  if (st) st.textContent = 'Request sent to Admin. They will see it on the family dashboard.';
  renderParentRequestsList();
});

function renderParentRequestsList() {
  ensureFamilyRequests();
  const list = document.getElementById('parent-requests-list');
  if (!list || !DB.currentUser) return;
  const mine = DB.familyRequests.filter(r => r.parentId === DB.currentUser.id).slice(0, 12);
  list.innerHTML = mine.length
    ? mine.map(r => `<div class="report-item"><strong>${escapeHtml(r.title)}</strong>
        <p class="hint">${escapeHtml(r.type)} · ${escapeHtml(r.status)} · ${new Date(r.at).toLocaleString()}</p>
        <p>${escapeHtml(r.message)}</p></div>`).join('')
    : '<p class="hint">No requests yet.</p>';
}

function renderAdminFamilyStats() {
  ensureFamilyRequests();
  const host = document.getElementById('admin-family-stats');
  if (!host) return;
  const parents = (DB.users || []).filter(u => u.role === 'parent');
  const kids = (DB.users || []).filter(u => u.role === 'kid');
  const reports = DB.reports || [];
  const drawings = DB.drawings || [];
  const writings = DB.writings || [];
  const pendingReq = (DB.familyRequests || []).filter(r => r.status === 'pending');

  const totalActions = reports.length + drawings.length + writings.length + (DB.puzzleScores || []).length;
  host.innerHTML = `
    <div class="family-stat-grid">
      <div class="family-stat-card"><strong>${parents.length}</strong><span>Families (parents)</span></div>
      <div class="family-stat-card"><strong>${kids.length}</strong><span>Kids</span></div>
      <div class="family-stat-card"><strong>${totalActions}</strong><span>App actions</span></div>
      <div class="family-stat-card"><strong>${pendingReq.length}</strong><span>Open requests</span></div>
    </div>
    <h3 style="margin:0.5rem 0">Pending family requests</h3>
    <div class="reports-list">
      ${pendingReq.length ? pendingReq.map(r => `
        <div class="report-item">
          <strong>${escapeHtml(r.title)}</strong>
          <p class="hint">From ${escapeHtml(r.parentName || 'Parent')} · ${escapeHtml(r.type)} · ${new Date(r.at).toLocaleString()}</p>
          <p>${escapeHtml(r.message)}</p>
          <button class="btn btn-sm btn-success" onclick="resolveFamilyRequest('${r.id}','approved')">Mark done</button>
          <button class="btn btn-sm btn-secondary" onclick="resolveFamilyRequest('${r.id}','rejected')">Dismiss</button>
        </div>`).join('') : '<p class="hint">No pending requests from families.</p>'}
    </div>
  `;
}

window.resolveFamilyRequest = function(id, status) {
  ensureFamilyRequests();
  const r = DB.familyRequests.find(x => x.id === id);
  if (!r) return;
  r.status = status;
  r.resolvedAt = new Date().toISOString();
  saveData(DB);
  renderAdminFamilyStats();
  if (typeof renderAdminUsers === 'function') renderAdminUsers();
};

// Hook parent dashboard
const _prevParentDash = typeof renderParentDashboard === 'function' ? renderParentDashboard : null;
if (_prevParentDash) {
  renderParentDashboard = function () {
    _prevParentDash();
    renderParentRequestsList();
  };
}
document.querySelector('[data-panel="parent-requests"]')?.addEventListener('click', renderParentRequestsList);

// Hook admin dashboard
const _prevAdminDashStats = typeof renderAdminDashboard === 'function' ? renderAdminDashboard : null;
if (_prevAdminDashStats) {
  renderAdminDashboard = function () {
    _prevAdminDashStats();
    renderAdminFamilyStats();
  };
}
document.querySelector('[data-panel="progress"]')?.addEventListener('click', renderAdminFamilyStats);


// =====================================================
// Session restore – refresh must NOT log the user out
// =====================================================
(async function restoreSessionOnLoad() {
  try {
    const token = localStorage.getItem('sevenk_jwt');
    let savedUser = DB.currentUser;
    if (!token && !savedUser) return; // truly logged out

    // Prefer server validation when online
    if (token) {
      try {
        // Resolve profile from token (critical for admin login page which seeds JWT first)
        const meRes = await fetch('/api/auth/me', { headers: { Authorization: 'Bearer ' + token, 'Cache-Control': 'no-cache' } });
        if (meRes.ok) {
          const me = await meRes.json();
          if (me.user) {
            DB.users = Array.isArray(DB.users) ? DB.users : [];
            const idx = DB.users.findIndex(u => u.id === me.user.id);
            if (idx >= 0) DB.users[idx] = { ...DB.users[idx], ...me.user };
            else DB.users.push(me.user);
            DB.currentUser = DB.users.find(u => u.id === me.user.id) || me.user;
            savedUser = DB.currentUser;
            saveData(DB);
          }
        } else if (meRes.status === 401) {
          if (!savedUser) {
            localStorage.removeItem('sevenk_jwt');
            return;
          }
        }

        const r = await fetch('/api/sync', { headers: { Authorization: 'Bearer ' + token, 'Cache-Control': 'no-cache' } });
        if (r.status === 401) {
          if (!savedUser) {
            localStorage.removeItem('sevenk_jwt');
            return;
          }
        } else if (r.ok) {
          await syncFamilyFromServer();
          // After sync, re-bind currentUser by id if we know it
          if (savedUser?.id) {
            DB.currentUser = DB.users.find(u => u.id === savedUser.id) || DB.currentUser || savedUser;
          }
        }
      } catch (_) {
        // offline: keep local session
      }
    }

    const user = DB.currentUser || savedUser;
    if (!user || user.active === false) return;
    DB.currentUser = user;
    saveData(DB);
    localStorage.removeItem('sevenk_force_admin');
    if (user.role === 'kid') { renderKidDashboard(); showScreen('screen-kid'); }
    else if (user.role === 'parent') { renderParentDashboard(); showScreen('screen-parent'); }
    else if (user.role === 'admin') { renderAdminDashboard(); showScreen('screen-admin'); }
  } catch (err) {
    console.warn('Session restore failed', err);
  }
})();



// ---- Book quiz handwriting pad + spoken solution ----
(function bookQuizHandwriting() {
  const canvas = document.getElementById('book-hw-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  let drawing = false;
  function pos(e) {
    const r = canvas.getBoundingClientRect();
    const t = e.touches ? e.touches[0] : e;
    return { x: (t.clientX - r.left) * (canvas.width / r.width), y: (t.clientY - r.top) * (canvas.height / r.height) };
  }
  function start(e) { e.preventDefault(); drawing = true; const p = pos(e); ctx.beginPath(); ctx.moveTo(p.x, p.y); }
  function move(e) {
    if (!drawing) return;
    e.preventDefault();
    const p = pos(e);
    ctx.lineWidth = 4; ctx.lineCap = 'round'; ctx.strokeStyle = '#1e293b';
    ctx.lineTo(p.x, p.y); ctx.stroke();
  }
  function end() { drawing = false; }
  canvas.addEventListener('mousedown', start);
  canvas.addEventListener('mousemove', move);
  canvas.addEventListener('mouseup', end);
  canvas.addEventListener('mouseleave', end);
  canvas.addEventListener('touchstart', start, { passive: false });
  canvas.addEventListener('touchmove', move, { passive: false });
  canvas.addEventListener('touchend', end);
  document.getElementById('btn-book-hw-clear')?.addEventListener('click', () => ctx.clearRect(0,0,canvas.width,canvas.height));
  document.getElementById('btn-book-hw-save')?.addEventListener('click', () => {
    if (!DB.currentUser) return;
    DB.writings = DB.writings || [];
    DB.writings.push({
      id: 'bhw' + Date.now(),
      userId: DB.currentUser.id,
      type: 'book-quiz-handwriting',
      title: (window._currentBookId || 'book') + ' quiz handwriting',
      body: '[Book quiz handwriting]',
      imageDataUrl: canvas.toDataURL('image/png'),
      bookId: window._currentBookId || null,
      at: new Date().toISOString()
    });
    saveData(DB);
    alert('Handwriting saved for parent review.');
  });
  document.getElementById('btn-book-solution-voice')?.addEventListener('click', () => {
    const book = (DB.books || []).find(b => b.id === window._currentBookId);
    const quiz = book?.quiz || [];
    const solEl = document.getElementById('book-solution-text');
    let explanation = '';
    if (quiz.length) {
      explanation = quiz.map((q, i) => {
        const qtext = q.question || q.q || '';
        const ans = q.answer || q.a || '';
        return `Question ${i + 1}: ${qtext}. Solution: ${ans}.`;
      }).join(' ');
    } else {
      explanation = 'No quiz solutions were added for this book yet. Ask your teacher or parent to add answers in the library book.';
    }
    if (solEl) solEl.textContent = explanation;
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      const u = new SpeechSynthesisUtterance(explanation);
      u.rate = 0.92;
      window.speechSynthesis.speak(u);
    } else {
      alert(explanation);
    }
  });

  // Show handwriting pad for Maths / subjects that need written work when quiz opens
  const origQuizBtn = document.getElementById('btn-book-quiz');
  // Also wire when opening books with quiz
  const showHwForBook = () => {
    const box = document.getElementById('book-quiz-handwriting');
    if (!box) return;
    const book = (DB.books || []).find(b => b.id === window._currentBookId);
    const sub = (book?.subject || '').toLowerCase();
    const needs = /math|maths|science|physics|chemistry|write|hand/.test(sub) || (book?.quiz && book.quiz.length);
    box.classList.toggle('hidden', !needs);
  };
  document.getElementById('btn-book-quiz')?.addEventListener('click', showHwForBook);
  const _ob = typeof openBook === 'function' ? openBook : null;
  if (_ob) {
    window.openBook = function(id) {
      _ob(id);
      setTimeout(showHwForBook, 50);
    };
  }
})();

// =====================================================
// EMERGENCY HELP — kid button → parent alarm + location
// =====================================================
(function emergencyHelpSystem() {
  DB.emergencies = DB.emergencies || [];
  let alarmAudioCtx = null;
  let alarmOsc = null;
  let alarmInterval = null;
  let shownAlertIds = new Set(JSON.parse(localStorage.getItem('sevenk_seen_emergencies') || '[]'));

  function persistSeen() {
    localStorage.setItem('sevenk_seen_emergencies', JSON.stringify([...shownAlertIds].slice(-50)));
  }

  function getFreshLocation() {
    return new Promise((resolve) => {
      if (!navigator.geolocation) return resolve(DB.currentUser?.lastLocation || null);
      navigator.geolocation.getCurrentPosition(
        (pos) => {
          const loc = {
            lat: pos.coords.latitude,
            lng: pos.coords.longitude,
            accuracy: pos.coords.accuracy,
            timestamp: new Date().toISOString()
          };
          resolve(loc);
        },
        () => resolve(DB.currentUser?.lastLocation || null),
        { enableHighAccuracy: true, timeout: 12000, maximumAge: 15000 }
      );
    });
  }

  function startAlarmSound() {
    stopAlarmSound();
    try {
      alarmAudioCtx = new (window.AudioContext || window.webkitAudioContext)();
      const beep = () => {
        if (!alarmAudioCtx) return;
        const osc = alarmAudioCtx.createOscillator();
        const gain = alarmAudioCtx.createGain();
        osc.type = 'square';
        osc.frequency.value = 880;
        gain.gain.value = 0.08;
        osc.connect(gain);
        gain.connect(alarmAudioCtx.destination);
        osc.start();
        setTimeout(() => { try { osc.stop(); } catch (_) {} }, 220);
      };
      beep();
      alarmInterval = setInterval(beep, 700);
    } catch (_) {}
    try { if (navigator.vibrate) navigator.vibrate([300, 120, 300, 120, 300]); } catch (_) {}
  }

  function stopAlarmSound() {
    if (alarmInterval) clearInterval(alarmInterval);
    alarmInterval = null;
    try { if (alarmAudioCtx) alarmAudioCtx.close(); } catch (_) {}
    alarmAudioCtx = null;
    try { if (navigator.vibrate) navigator.vibrate(0); } catch (_) {}
  }

  function showParentAlarm(alert) {
    const modal = document.getElementById('emergency-alarm-modal');
    if (!modal) return;
    const title = document.getElementById('emergency-alarm-title');
    const body = document.getElementById('emergency-alarm-body');
    const locEl = document.getElementById('emergency-alarm-location');
    const maps = document.getElementById('emergency-alarm-maps');
    const name = alert.kidName || 'Your child';
    if (title) title.textContent = name + ' needs help';
    if (body) body.textContent = 'Emergency alert from ' + name + ' · ' + new Date(alert.at || Date.now()).toLocaleString();
    const loc = alert.location || {};
    if (loc.lat != null && loc.lng != null) {
      if (locEl) locEl.innerHTML = '📍 Last location: <strong>' + Number(loc.lat).toFixed(5) + ', ' + Number(loc.lng).toFixed(5) + '</strong>'
        + (loc.accuracy ? ' (±' + Math.round(loc.accuracy) + 'm)' : '');
      if (maps) {
        maps.href = 'https://www.google.com/maps?q=' + loc.lat + ',' + loc.lng;
        maps.style.display = '';
      }
    } else {
      if (locEl) locEl.textContent = '📍 Location not available yet — check My Kids when the device shares GPS.';
      if (maps) maps.style.display = 'none';
    }
    modal.classList.remove('hidden');
    startAlarmSound();
    // Browser notification if permitted
    try {
      if (window.Notification && Notification.permission === 'granted') {
        new Notification(name + ' needs help', { body: 'Open 7k Kid for location and details.', tag: alert.id });
      } else if (window.Notification && Notification.permission === 'default') {
        Notification.requestPermission();
      }
    } catch (_) {}
  }

  function hideParentAlarm() {
    document.getElementById('emergency-alarm-modal')?.classList.add('hidden');
    stopAlarmSound();
  }

  async function sendEmergency() {
    const user = DB.currentUser;
    if (!user || user.role !== 'kid') return;
    if (!confirm('Send an emergency alert to your parent now?')) return;
    const btn = document.getElementById('btn-kid-emergency');
    if (btn) { btn.disabled = true; btn.textContent = 'Sending…'; }
    const location = await getFreshLocation();
    if (location) {
      user.lastLocation = location;
      user.location = 'Lat ' + location.lat.toFixed(4) + ', Lng ' + location.lng.toFixed(4);
      const idx = DB.users.findIndex(u => u.id === user.id);
      if (idx >= 0) {
        DB.users[idx].lastLocation = location;
        DB.users[idx].location = user.location;
      }
    }
    let parentId = user.parentId || null;
    if (!parentId) {
      const p = (DB.users || []).find(u => u.role === 'parent' && Array.isArray(u.linkedKids) && u.linkedKids.includes(user.id));
      if (p) parentId = p.id;
    }
    const emergencyAlert = {
      id: 'em' + Date.now(),
      kidId: user.id,
      kidName: user.fullName || user.username || 'Child',
      parentId,
      message: (user.fullName || 'Your child') + ' needs help',
      location: location || user.lastLocation || null,
      status: 'active',
      at: new Date().toISOString()
    };
    DB.emergencies = DB.emergencies || [];
    DB.emergencies.unshift(emergencyAlert);
    saveData(DB);

    const token = localStorage.getItem('sevenk_jwt');
    let serverOk = false;
    if (token) {
      try {
        const r = await fetch('/api/emergency', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + token },
          body: JSON.stringify({ location: emergencyAlert.location })
        });
        const d = await r.json().catch(() => ({}));
        if (r.ok) {
          serverOk = true;
          if (d.alert) {
            DB.emergencies = DB.emergencies.filter(a => a.id !== emergencyAlert.id);
            DB.emergencies.unshift(d.alert);
            saveData(DB);
          }
        }
      } catch (_) {}
      try { await syncFamilyToServer(DB); } catch (_) {}
    }
    if (btn) { btn.disabled = false; btn.textContent = '🆘 Help'; }
    window.alert(serverOk
      ? 'Emergency sent! Your parent will see an alert with your name and location.'
      : 'Emergency saved. If online, your parent will receive it when their app refreshes.');
  }

  document.getElementById('btn-kid-emergency')?.addEventListener('click', sendEmergency);
  document.getElementById('btn-emergency-ack')?.addEventListener('click', async () => {
    hideParentAlarm();
    const token = localStorage.getItem('sevenk_jwt');
    const active = (DB.emergencies || []).filter(a => a.status === 'active');
    for (const a of active) {
      a.status = 'acknowledged';
      a.ackAt = new Date().toISOString();
      shownAlertIds.add(a.id);
      if (token) {
        try {
          await fetch('/api/emergency/' + encodeURIComponent(a.id) + '/ack', {
            method: 'POST',
            headers: { Authorization: 'Bearer ' + token }
          });
        } catch (_) {}
      }
    }
    saveData(DB);
    persistSeen();
    renderParentEmergencyBanner();
  });

  function relevantParentAlerts() {
    const user = DB.currentUser;
    if (!user || user.role !== 'parent') return [];
    return (DB.emergencies || []).filter(a =>
      a.status === 'active' &&
      (a.parentId === user.id || (user.linkedKids || []).includes(a.kidId))
    );
  }

  function renderParentEmergencyBanner() {
    const banner = document.getElementById('parent-emergency-banner');
    if (!banner || !DB.currentUser || DB.currentUser.role !== 'parent') return;
    const list = relevantParentAlerts();
    if (!list.length) {
      banner.classList.add('hidden');
      banner.innerHTML = '';
      return;
    }
    banner.classList.remove('hidden');
    banner.innerHTML = list.map(a => {
      const loc = a.location || {};
      const maps = (loc.lat != null) ? ('https://www.google.com/maps?q=' + loc.lat + ',' + loc.lng) : '';
      return '<div><strong>🆘 ' + escapeHtml(a.kidName || 'Child') + ' needs help</strong>'
        + (maps ? ' · <a href="' + maps + '" target="_blank" rel="noopener">Track location</a>' : '')
        + ' · <button type="button" class="btn btn-sm btn-success" data-ack-em="' + a.id + '">Acknowledge</button></div>';
    }).join('');
    banner.querySelectorAll('[data-ack-em]').forEach(btn => {
      btn.addEventListener('click', async () => {
        const id = btn.getAttribute('data-ack-em');
        const a = (DB.emergencies || []).find(x => x.id === id);
        if (a) { a.status = 'acknowledged'; a.ackAt = new Date().toISOString(); }
        shownAlertIds.add(id);
        persistSeen();
        saveData(DB);
        const token = localStorage.getItem('sevenk_jwt');
        if (token) {
          try { await fetch('/api/emergency/' + encodeURIComponent(id) + '/ack', { method: 'POST', headers: { Authorization: 'Bearer ' + token } }); } catch (_) {}
        }
        hideParentAlarm();
        renderParentEmergencyBanner();
      });
    });
  }

  async function pollEmergencies() {
    if (!DB.currentUser || DB.currentUser.role !== 'parent') return;
    const token = localStorage.getItem('sevenk_jwt');
    if (token) {
      try {
        const r = await fetch('/api/emergency', { headers: { Authorization: 'Bearer ' + token, 'Cache-Control': 'no-cache' } });
        if (r.ok) {
          const d = await r.json();
          const incoming = d.alerts || [];
          DB.emergencies = DB.emergencies || [];
          incoming.forEach(a => {
            if (!DB.emergencies.some(x => x.id === a.id)) DB.emergencies.unshift(a);
            else {
              const i = DB.emergencies.findIndex(x => x.id === a.id);
              if (i >= 0) DB.emergencies[i] = a;
            }
          });
          saveData(DB);
        }
      } catch (_) {}
    }
    const active = relevantParentAlerts();
    renderParentEmergencyBanner();
    active.forEach(a => {
      if (!shownAlertIds.has(a.id)) {
        shownAlertIds.add(a.id);
        persistSeen();
        showParentAlarm(a);
      }
    });
  }

  // Poll every 8s while parent is signed in
  setInterval(pollEmergencies, 8000);
  document.querySelector('[data-panel="kids"]')?.addEventListener('click', () => {
    pollEmergencies();
    renderParentEmergencyBanner();
  });

  const _prevParentEm = typeof renderParentDashboard === 'function' ? renderParentDashboard : null;
  if (_prevParentEm) {
    renderParentDashboard = function () {
      _prevParentEm();
      pollEmergencies();
      // Ask notification permission once for alarms
      try {
        if (window.Notification && Notification.permission === 'default') {
          Notification.requestPermission().catch(() => {});
        }
      } catch (_) {}
    };
  }
})();



// =====================================================
// EMERGENCY ALERTS (kid → parents/guardians)
// =====================================================
async function sendEmergencyAlert() {
  if (!DB.currentUser || DB.currentUser.role !== 'kid') return;
  const token = localStorage.getItem('sevenk_jwt');
  if (!token) return alert('Please sign in to send an emergency alert.');
  if (!confirm('Send an emergency alert to your parent/guardian now?')) return;
  let lat = null, lng = null;
  try {
    if (navigator.geolocation) {
      const pos = await new Promise((resolve, reject) =>
        navigator.geolocation.getCurrentPosition(resolve, reject, { enableHighAccuracy: true, timeout: 8000 })
      );
      lat = pos.coords.latitude;
      lng = pos.coords.longitude;
    }
  } catch (_) {}
  try {
    const r = await fetch('/api/kid/emergency', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + token },
      body: JSON.stringify({ message: 'Emergency alert from ' + (DB.currentUser.fullName || 'child'), lat, lng })
    });
    const d = await r.json().catch(() => ({}));
    if (!r.ok) return alert(d.error || 'Could not send alert');
    alert('Emergency alert sent to your parent/guardian(s).');
  } catch (_) {
    alert('Could not reach the server. Try again when online.');
  }
}

async function refreshParentEmergencyAlerts() {
  if (!DB.currentUser || DB.currentUser.role !== 'parent') return;
  const token = localStorage.getItem('sevenk_jwt');
  if (!token) return;
  try {
    const r = await fetch('/api/parent/emergency-alerts', {
      headers: { Authorization: 'Bearer ' + token, 'Cache-Control': 'no-cache' }
    });
    if (!r.ok) return;
    const d = await r.json();
    const badge = document.getElementById('parent-emergency-badge');
    const list = document.getElementById('parent-emergency-list');
    const unread = d.unread || 0;
    if (badge) {
      badge.textContent = unread > 0 ? String(unread) : '';
      badge.classList.toggle('hidden', unread === 0);
      badge.style.display = unread > 0 ? 'inline-flex' : 'none';
    }
    if (list) {
      const alerts = d.alerts || [];
      if (!alerts.length) {
        list.innerHTML = '<p class="hint">No emergency alerts yet.</p>';
      } else {
        list.innerHTML = alerts.map(a => {
          const unreadItem = !(a.readBy || []).includes(DB.currentUser.id);
          const when = a.createdAt ? new Date(a.createdAt).toLocaleString() : '';
          const loc = (a.lat != null && a.lng != null)
            ? `<a href="https://maps.google.com/?q=${a.lat},${a.lng}" target="_blank" rel="noopener">Map</a>`
            : '';
          return `<div class="report-item" style="${unreadItem ? 'border-left:4px solid #DC2626' : ''}">
            <strong>${escapeHtml(a.kidName || 'Child')}</strong>
            <span class="hint"> · ${escapeHtml(when)}</span>
            <p>${escapeHtml(a.message || 'Emergency alert')}</p>
            ${loc ? '<p>' + loc + '</p>' : ''}
            ${unreadItem ? `<button type="button" class="btn btn-sm" data-em-read="${a.id}">Mark read</button>` : '<span class="hint">Read</span>'}
          </div>`;
        }).join('');
        list.querySelectorAll('[data-em-read]').forEach(btn => {
          btn.addEventListener('click', async () => {
            await fetch('/api/parent/emergency-alerts/' + btn.getAttribute('data-em-read') + '/read', {
              method: 'POST',
              headers: { Authorization: 'Bearer ' + token }
            });
            refreshParentEmergencyAlerts();
          });
        });
      }
    }
    // Toast-style banner for new unread
    const banner = document.getElementById('parent-emergency-banner');
    if (banner) {
      if (unread > 0) {
        banner.classList.remove('hidden');
        banner.innerHTML = `🚨 <strong>${unread} emergency alert${unread > 1 ? 's' : ''}</strong> from your child — open Emergency Alerts.`;
      } else {
        banner.classList.add('hidden');
      }
    }
  } catch (_) {}
}

document.getElementById('btn-kid-emergency')?.addEventListener('click', sendEmergencyAlert);
setInterval(refreshParentEmergencyAlerts, 5000);

const _prevRenderParentEm = renderParentDashboard;
renderParentDashboard = function () {
  _prevRenderParentEm();
  refreshParentEmergencyAlerts();
};

/* =====================================================
   QUIZ COMPETITION ARENA – Admin + Kid live multiplayer
   ===================================================== */
(function initQuizArena() {
  // Ensure structures exist
  if (!DB.competitionQuestions) DB.competitionQuestions = [];
  if (!DB.competitionSettings) DB.competitionSettings = { timeSec: 30, questionCount: 10 };

  // ---------- Admin: match defaults ----------
  function loadCompSettingsUI() {
    const t = document.getElementById('comp-default-time');
    const c = document.getElementById('comp-default-count');
    if (t) t.value = DB.competitionSettings.timeSec || 30;
    if (c) c.value = DB.competitionSettings.questionCount || 10;
  }
  document.getElementById('btn-save-comp-settings')?.addEventListener('click', () => {
    let timeSec = Number(document.getElementById('comp-default-time')?.value) || 30;
    let questionCount = Number(document.getElementById('comp-default-count')?.value) || 10;
    timeSec = Math.min(60, Math.max(20, timeSec));
    questionCount = Math.min(20, Math.max(10, questionCount));
    DB.competitionSettings = { timeSec, questionCount };
    saveData(DB);
    const st = document.getElementById('comp-settings-status');
    if (st) st.textContent = `Saved: ${timeSec}s per question, ${questionCount} questions per match.`;
  });

  // ── Export / import competition bank as AI-friendly text ──
  function competitionBankToText(qs, forAi) {
    const header = forAi
      ? `# 7k Kids Quiz Arena – competition question bank
# Instruct the AI: Replace questions with FRESH objective items in the same format.
# Style: British Key Stage / Cambridge past papers and current knowledge tests
# from UK, US, Canada, China, France, Germany, Japan, South Africa and similar boards.
# Keep LEVEL as KS1, KS2, KS3 or KS4. SUBJECT must be one of:
# Maths, Science, Biology, Geography, History, English, Character / Values, Computer Science, Mix
# Exactly 4 options A–D. ANSWER must be A, B, C or D.
# Prefer current curriculum topics; do not copy the old questions below — write new ones.
# Aim for about 20 questions per subject (including Mix). Return ONLY the blocks below.

`
      : `# 7k Kids Quiz Arena competition bank
# Exported ${new Date().toISOString().slice(0, 10)}
# Format: LEVEL / SUBJECT / QUESTION / A / B / C / D / ANSWER (blank line between items)

`;
    const body = (qs || []).map(q => {
      const opts = q.options || [];
      const get = (L) => (opts.find(o => o.letter === L) || {}).text || '';
      return [
        `LEVEL: ${q.level || 'KS2'}`,
        `SUBJECT: ${q.subject || 'Maths'}`,
        `QUESTION: ${q.question || ''}`,
        `A: ${get('A')}`,
        `B: ${get('B')}`,
        `C: ${get('C')}`,
        `D: ${get('D')}`,
        `ANSWER: ${q.correct || 'A'}`
      ].join('\n');
    }).join('\n\n');
    return header + body + '\n';
  }

  function parseCompetitionText(text) {
    const blocks = String(text || '').split(/\n\s*\n+/);
    const out = [];
    const allowedLevels = new Set(['KS1', 'KS2', 'KS3', 'KS4']);
    let n = 0;
    for (const block of blocks) {
      const lines = block.split(/\r?\n/).map(l => l.trim()).filter(l => l && !l.startsWith('#'));
      if (!lines.length) continue;
      const map = {};
      for (const line of lines) {
        const m = line.match(/^(LEVEL|SUBJECT|QUESTION|A|B|C|D|ANSWER)\s*:\s*(.*)$/i);
        if (m) map[m[1].toUpperCase()] = m[2].trim();
      }
      if (!map.QUESTION || !map.A || !map.B || !map.C || !map.D || !map.ANSWER) continue;
      let level = (map.LEVEL || 'KS2').toUpperCase().replace(/\s+/g, '');
      if (!allowedLevels.has(level)) level = 'KS2';
      const ans = String(map.ANSWER).toUpperCase().replace(/[^ABCD]/g, '').charAt(0);
      if (!ans) continue;
      n += 1;
      out.push({
        id: 'cq-imp-' + Date.now() + '-' + n,
        level,
        grade: 'Core',
        subject: map.SUBJECT || 'Maths',
        question: map.QUESTION,
        options: [
          { letter: 'A', text: map.A },
          { letter: 'B', text: map.B },
          { letter: 'C', text: map.C },
          { letter: 'D', text: map.D }
        ],
        correct: ans,
        createdAt: new Date().toISOString(),
        seeded: false
      });
    }
    return out;
  }

  function downloadTextFile(filename, content) {
    const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 2000);
  }

  document.getElementById('btn-download-comp-txt')?.addEventListener('click', () => {
    const qs = DB.competitionQuestions || [];
    if (!qs.length) {
      alert('No competition questions to download yet.');
      return;
    }
    downloadTextFile('7k-quiz-competition-bank.txt', competitionBankToText(qs, false));
    const st = document.getElementById('comp-import-status');
    if (st) st.textContent = `Downloaded ${qs.length} questions.`;
  });

  document.getElementById('btn-download-comp-ai')?.addEventListener('click', () => {
    const qs = DB.competitionQuestions || [];
    downloadTextFile(
      '7k-quiz-bank-FOR-AI-UPDATE.txt',
      competitionBankToText(qs.length ? qs : [], true)
    );
    const st = document.getElementById('comp-import-status');
    if (st) st.textContent = 'Downloaded AI template. Ask an AI to replace all questions with fresh exam-style items, then upload the result.';
  });

  document.getElementById('comp-file-input')?.addEventListener('change', async (e) => {
    const file = e.target.files && e.target.files[0];
    e.target.value = '';
    if (!file) return;
    const st = document.getElementById('comp-import-status');
    try {
      const text = await file.text();
      const parsed = parseCompetitionText(text);
      if (!parsed.length) {
        if (st) st.textContent = 'No valid questions found. Check the LEVEL/SUBJECT/QUESTION/A/B/C/D/ANSWER format.';
        alert('No valid questions found in that file.');
        return;
      }
      const ok = confirm(
        `Replace the entire competition bank with ${parsed.length} questions from this file?\n\n` +
        'This removes the old set so the same questions are not reused. Cancel to keep the current bank.'
      );
      if (!ok) return;
      DB.competitionQuestions = parsed;
      saveData(DB);
      renderAdminCompList();
      if (st) st.textContent = `Reloaded ${parsed.length} fresh questions. Old bank replaced.`;
      alert(`Competition bank updated: ${parsed.length} questions loaded.`);
    } catch (err) {
      console.warn(err);
      if (st) st.textContent = 'Could not read file.';
      alert('Could not read that file.');
    }
  });

  // ---------- Admin: add competition question ----------
  document.getElementById('form-add-comp-q')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const level = document.getElementById('compq-level')?.value || 'KS2';
    const grade = document.getElementById('compq-grade')?.value || 'Core';
    const subject = document.getElementById('compq-subject')?.value || 'Maths';
    const question = (document.getElementById('compq-text')?.value || '').trim();
    const a = (document.getElementById('compq-a')?.value || '').trim();
    const b = (document.getElementById('compq-b')?.value || '').trim();
    const c = (document.getElementById('compq-c')?.value || '').trim();
    const d = (document.getElementById('compq-d')?.value || '').trim();
    const correct = document.getElementById('compq-correct')?.value || 'A';
    if (!question || !a || !b || !c || !d) {
      alert('Please fill question and all four options A–D.');
      return;
    }
    DB.competitionQuestions = DB.competitionQuestions || [];
    DB.competitionQuestions.push({
      id: 'cq' + Date.now(),
      level,
      grade,
      subject,
      question,
      options: [
        { letter: 'A', text: a },
        { letter: 'B', text: b },
        { letter: 'C', text: c },
        { letter: 'D', text: d }
      ],
      correct,
      createdAt: new Date().toISOString()
    });
    saveData(DB);
    e.target.reset();
    document.getElementById('compq-level').value = level;
    document.getElementById('compq-grade').value = grade;
    document.getElementById('compq-subject').value = subject;
    renderAdminCompList();
    alert('Competition question added');
  });

  function renderAdminCompList() {
    const list = document.getElementById('admin-comp-q-list');
    const countEl = document.getElementById('comp-q-count');
    if (!list) return;
    const qs = DB.competitionQuestions || [];
    if (countEl) countEl.textContent = String(qs.length);
    list.innerHTML = qs.length
      ? qs.slice().reverse().map(q => `
        <div class="report-item" data-id="${q.id}">
          <div class="meta">${q.level || ''} · ${q.grade || ''} · ${q.subject || ''}</div>
          <strong>${escapeHtml(q.question)}</strong>
          <div class="hint" style="margin-top:0.3rem">
            A) ${escapeHtml(q.options?.[0]?.text || '')} &nbsp;
            B) ${escapeHtml(q.options?.[1]?.text || '')} &nbsp;
            C) ${escapeHtml(q.options?.[2]?.text || '')} &nbsp;
            D) ${escapeHtml(q.options?.[3]?.text || '')}
            &nbsp;· <b>Ans: ${q.correct}</b>
          </div>
          <button type="button" class="btn btn-secondary btn-sm" style="margin-top:0.4rem" data-del-comp="${q.id}">Delete</button>
        </div>`).join('')
      : '<p class="hint">No competition questions yet. Add objective A/B/C/D questions above.</p>';

    list.querySelectorAll('[data-del-comp]').forEach(btn => {
      btn.addEventListener('click', () => {
        const id = btn.getAttribute('data-del-comp');
        DB.competitionQuestions = (DB.competitionQuestions || []).filter(q => q.id !== id);
        saveData(DB);
        renderAdminCompList();
      });
    });
  }

  function escapeHtml(s) {
    return String(s || '').replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
  }

  // Re-render when admin opens the panel
  document.querySelectorAll('.dash-tab[data-panel="admin-quiz-comp"]').forEach(tab => {
    tab.addEventListener('click', () => {
      loadCompSettingsUI();
      renderAdminCompList();
    });
  });

  // ---------- Kid Arena: Socket + TTS + UI ----------
  let arenaSocket = null;
  let arenaState = {
    roomId: null,
    inQueue: false,
    playing: false,
    currentIndex: -1,
    timeSec: 30,
    timerInterval: null,
    startCountdownInterval: null,
    submitted: false
  };

  function speak3D(text, onEnd) {
    try {
      if (!window.speechSynthesis) {
        if (onEnd) onEnd();
        return;
      }
      window.speechSynthesis.cancel();
      const u = new SpeechSynthesisUtterance(text);
      u.rate = 0.95;
      u.pitch = 1.05;
      u.volume = 1;
      // Prefer a clear English voice if available
      const voices = window.speechSynthesis.getVoices() || [];
      const preferred = voices.find(v => /en(-|_)?(GB|US|AU)?/i.test(v.lang) && /female|samantha|google|microsoft/i.test(v.name))
        || voices.find(v => /en/i.test(v.lang))
        || voices[0];
      if (preferred) u.voice = preferred;
      if (onEnd) u.onend = onEnd;
      window.speechSynthesis.speak(u);
    } catch (e) {
      if (onEnd) onEnd();
    }
  }

  function connectArenaSocket() {
    if (arenaSocket && arenaSocket.connected) return arenaSocket;
    if (typeof io === 'undefined') {
      console.warn('[arena] Socket.io client not loaded – check CDN / network');
      return null;
    }
    // Must be served by the Node server (npm start), not plain static file hosting
    const origin = window.location.origin;
    if (origin === 'null' || origin.startsWith('file:')) {
      console.warn('[arena] Open the app via the Node server URL (e.g. http://localhost:3000), not as a local file.');
      return null;
    }
    if (arenaSocket) {
      try { arenaSocket.removeAllListeners(); arenaSocket.disconnect(); } catch (_) {}
      arenaSocket = null;
    }
    arenaSocket = io(origin, {
      path: '/quiz-socket',
      transports: ['websocket', 'polling'],
      reconnection: true,
      reconnectionAttempts: 5,
      timeout: 10000
    });
    arenaSocket.on('connect', () => { window._arenaSocket = arenaSocket; console.log('[arena] connected', arenaSocket.id); });
    arenaSocket.on('quiz:open-rooms', (p) => { if (typeof window.renderOpenRoomsList === 'function') window.renderOpenRoomsList(p.rooms || []); });
    arenaSocket.on('connect_error', (err) => console.warn('[arena] connect_error', err && err.message));
    arenaSocket.on('disconnect', () => console.log('[arena] disconnected'));

    arenaSocket.on('quiz:queue-status', (p) => {
      const el = document.getElementById('arena-queue-count');
      if (el) el.textContent = `${p.count} / ${p.max || 5}`;
      showArenaSection('waiting');
    });

    arenaSocket.on('quiz:room-formed', (p) => {
      arenaState.roomId = p.roomId;
      arenaState.timeSec = p.timeSec || 30;
      const list = document.getElementById('arena-players-list');
      if (list) {
        list.innerHTML = (p.players || []).map(pl => `<span class="user-card" style="display:inline-block;margin:0.2rem">${escapeHtml(pl.name)}</span>`).join('');
      }
      const box = document.getElementById('arena-countdown-box');
      if (box) box.classList.remove('hidden');
      let left = p.countdownSec || 20;
      const cd = document.getElementById('arena-start-countdown');
      if (cd) cd.textContent = String(left);
      clearInterval(arenaState.startCountdownInterval);
      arenaState.startCountdownInterval = setInterval(() => {
        left -= 1;
        if (cd) cd.textContent = String(Math.max(0, left));
        if (left <= 0) clearInterval(arenaState.startCountdownInterval);
      }, 1000);
      showArenaSection('waiting');
    });

    arenaSocket.on('quiz:start', (p) => {
      clearInterval(arenaState.startCountdownInterval);
      arenaState.playing = true;
      arenaState.submitted = false;
      showArenaSection('play');
      renderArenaScores(p.players || []);
      speak3D('The quiz is starting now. Get ready!');
    });

    arenaSocket.on('quiz:question', (p) => {
      arenaState.currentIndex = p.index;
      arenaState.submitted = false;
      arenaState.timeSec = p.timeSec || 30;
      document.getElementById('arena-q-progress').textContent = `Question ${p.index + 1} of ${p.total}`;
      document.getElementById('arena-question-text').textContent = p.question;
      const optBox = document.getElementById('arena-options');
      if (optBox) {
        optBox.innerHTML = (p.options || []).map(o =>
          `<div style="margin:0.35rem 0"><b>${o.letter})</b> ${escapeHtml(o.text)}</div>`
        ).join('');
      }
      const sel = document.getElementById('arena-answer-select');
      if (sel) sel.value = '';
      document.getElementById('btn-arena-submit').disabled = false;
      document.getElementById('arena-submit-status').textContent = '';

      // Voice: read question + options, then announce time
      let spoken = p.question + '. ';
      (p.options || []).forEach(o => { spoken += `Option ${o.letter}: ${o.text}. `; });
      spoken += `You have ${p.timeSec} seconds. Time starts now.`;
      speak3D(spoken);

      startQuestionTimer(p.timeSec);
      showArenaSection('play');
    });

    arenaSocket.on('quiz:score-update', (p) => {
      arenaState.maxScore = p.maxScore || arenaState.maxScore || 1000;
      renderArenaScores(p.scores || []);
      if (p.firstCorrect) {
        const st = document.getElementById('arena-submit-status');
        const pts = p.pointsAwarded != null ? p.pointsAwarded : '';
        if (st) st.textContent = p.firstCorrect + ' scored first' + (pts ? ' (+' + pts + ' pts)!' : '!');
      }
    });

    arenaSocket.on('quiz:player-answered', () => { /* optional feedback */ });

    arenaSocket.on('quiz:question-end', (p) => {
      clearInterval(arenaState.timerInterval);
      document.getElementById('btn-arena-submit').disabled = true;
      const st = document.getElementById('arena-submit-status');
      if (st) st.textContent = `Time up. Correct answer: ${p.correct}`;
      renderArenaScores(p.scores || []);
      const text = p.correctText ? `The correct answer is ${p.correct}: ${p.correctText}.` : `The correct answer is ${p.correct}.`;
      speak3D(text);
    });

    arenaSocket.on('quiz:finished', (p) => {
      arenaState.playing = false;
      clearInterval(arenaState.timerInterval);
      const maxScore = p.maxScore || 1000;
      const me = (p.ranking || []).find(r => r.userId === (DB.currentUser && DB.currentUser.id));
      const myScore = me ? me.score : 0;
      const myCorrect = me ? (me.correctCount || 0) : 0;
      const totalQ = p.totalQuestions || 1;
      const pct = Math.min(100, Math.round((myScore / maxScore) * 100));

      const title = document.getElementById('arena-results-title');
      const sub = document.getElementById('arena-results-subtitle');
      const badge = document.getElementById('arena-prize-badge');
      if (title) title.textContent = me && me.rank === 1 ? 'You are the Champion!' : 'Match Complete!';
      if (sub) sub.textContent = me ? `${me.name} · Rank #${me.rank}` : 'See how everyone scored';
      if (badge) badge.textContent = me ? (me.prize || (me.rank === 1 ? 'Champion' : 'Great effort')) : 'Well played';

      const arc = document.getElementById('arena-pie-arc');
      if (arc) {
        arc.setAttribute('stroke-dasharray', `${pct} ${100 - pct}`);
        arc.setAttribute('stroke', pct >= 70 ? '#58d68d' : pct >= 40 ? '#f7dc6f' : '#f5b7b1');
      }
      const pieScore = document.getElementById('arena-pie-score');
      const pieMax = document.getElementById('arena-pie-max');
      if (pieScore) pieScore.textContent = String(myScore);
      if (pieMax) pieMax.textContent = '/ ' + maxScore;

      const stats = document.getElementById('arena-results-stats');
      if (stats) {
        stats.innerHTML =
          '<div style="margin:0.25rem 0"><b>Your score</b><br>' + myScore + ' / ' + maxScore + '</div>' +
          '<div style="margin:0.25rem 0"><b>First places</b><br>' + myCorrect + ' of ' + totalQ + ' questions</div>' +
          '<div style="margin:0.25rem 0"><b>Points each Q</b><br>' + (p.pointsPerQuestion || Math.floor(maxScore / totalQ)) + '</div>';
      }

      const rankBox = document.getElementById('arena-ranking');
      if (rankBox) {
        rankBox.innerHTML = (p.ranking || []).map(r => {
          const isMe = r.userId === (DB.currentUser && DB.currentUser.id);
          const barPct = Math.min(100, Math.round((r.score / maxScore) * 100));
          return '<div style="margin:0.65rem 0;padding:0.7rem 0.8rem;border-radius:12px;background:' +
            (isMe ? 'rgba(39,174,96,0.12)' : 'var(--bg,#f4f6f7)') +
            ';border:1px solid ' + (isMe ? '#27ae60' : 'transparent') + '">' +
            '<div style="display:flex;justify-content:space-between;align-items:center;gap:0.5rem;flex-wrap:wrap">' +
            '<span style="font-size:1.05rem"><b>' + escapeHtml(r.prize || ('#' + r.rank)) + '</b> · ' +
            escapeHtml(r.name) + (isMe ? ' (You)' : '') + '</span>' +
            '<span style="font-weight:800;font-size:1.1rem;color:var(--primary,#1a5276)">' + r.score +
            '<span style="font-weight:500;font-size:0.85rem;opacity:0.8"> / ' + maxScore + '</span></span></div>' +
            '<div style="margin-top:0.45rem;height:8px;border-radius:99px;background:rgba(0,0,0,0.08);overflow:hidden">' +
            '<div style="height:100%;width:' + barPct + '%;border-radius:99px;background:linear-gradient(90deg,#2874a6,#148f77,#f7dc6f)"></div></div>' +
            '<div class="hint" style="margin-top:0.3rem">' + (r.correctCount || 0) + ' first-correct · Rank #' + r.rank + '</div></div>';
        }).join('');
      }
      showArenaSection('results');
      if (me) {
        speak3D('Quiz finished. You scored ' + myScore + ' out of ' + maxScore +
          '. You came in position ' + me.rank + '. ' + (me.rank === 1 ? 'You are the champion!' : 'Well done!'));
      } else {
        speak3D('Quiz finished. Check the ranking on your screen.');
      }
    });

    arenaSocket.on('quiz:error', (p) => alert(p.message || 'Arena error'));
    arenaSocket.on('quiz:left', () => {
      arenaState.inQueue = false;
      showArenaSection('enrol');
    });

    return arenaSocket;
  }

  function startQuestionTimer(sec) {
    clearInterval(arenaState.timerInterval);
    let left = sec;
    const el = document.getElementById('arena-timer');
    if (el) el.textContent = String(left);
    arenaState.timerInterval = setInterval(() => {
      left -= 1;
      if (el) {
        el.textContent = String(Math.max(0, left));
        el.style.color = left <= 5 ? 'var(--danger)' : 'var(--primary)';
      }
      if (left <= 0) clearInterval(arenaState.timerInterval);
    }, 1000);
  }

  function renderArenaScores(scores) {
    const box = document.getElementById('arena-scores-list');
    if (!box) return;
    const maxScore = arenaState.maxScore || 1000;
    const sorted = [...(scores || [])].sort((a, b) => b.score - a.score);
    box.innerHTML = sorted.map((s, i) =>
      `<div style="display:flex;justify-content:space-between;padding:0.35rem 0;border-bottom:1px solid var(--border,#eee)">
        <span>${i + 1}. ${escapeHtml(s.name)}${s.userId === (DB.currentUser && DB.currentUser.id) ? ' (You)' : ''}</span>
        <b>${s.score} <span style="font-weight:500;opacity:0.7;font-size:0.85em">/ ${maxScore}</span></b>
       </div>`
    ).join('') || '<p class="hint">Scores will appear here (max ' + maxScore + ').</p>';
  }

  function showArenaSection(which) {
    ['enrol', 'waiting', 'play', 'results'].forEach(s => {
      const el = document.getElementById('arena-' + s);
      if (el) el.classList.toggle('hidden', s !== which && !(s === 'enrol' && which === 'waiting'));
    });
    // Keep enrol visible only when not in deeper states
    const enrol = document.getElementById('arena-enrol');
    if (enrol) {
      if (which === 'enrol') enrol.classList.remove('hidden');
      else if (which === 'waiting') enrol.classList.remove('hidden');
      else enrol.classList.add('hidden');
    }
    const leaveBtn = document.getElementById('btn-arena-leave');
    const joinBtn = document.getElementById('btn-arena-join');
    if (leaveBtn) leaveBtn.classList.toggle('hidden', which !== 'waiting' && which !== 'enrol');
    if (joinBtn) joinBtn.classList.toggle('hidden', which === 'waiting' || which === 'play' || which === 'results');
    if (which === 'waiting' && leaveBtn) leaveBtn.classList.remove('hidden');
  }

  document.getElementById('btn-arena-join')?.addEventListener('click', () => {
    if (!DB.currentUser || DB.currentUser.role !== 'kid') {
      alert('Only kids can join the Quiz Arena.');
      return;
    }
    const sock = connectArenaSocket();
    if (!sock) {
      alert(
        'Live connection not available.\n\n' +
        '1. Run the app with the Node server:  npm install && npm start\n' +
        '2. Open the URL shown (e.g. http://localhost:3000) — not a local file.\n' +
        '3. On Railway, redeploy after adding the socket.io dependency.\n\n' +
        'Quiz Arena needs the live server for multiplayer matching.'
      );
      return;
    }
    const level = document.getElementById('arena-level')?.value || 'KS2';
    const subject = document.getElementById('arena-subject')?.value || 'mix';
    sock.emit('quiz:join-queue', {
      userId: DB.currentUser.id,
      name: DB.currentUser.fullName || DB.currentUser.username || 'Kid',
      level,
      subject
    });
    arenaState.inQueue = true;
    showArenaSection('waiting');
    document.getElementById('arena-queue-count').textContent = '1 / 5';
  });

  document.getElementById('btn-arena-leave')?.addEventListener('click', () => {
    if (arenaSocket) arenaSocket.emit('quiz:leave-queue');
    arenaState.inQueue = false;
    showArenaSection('enrol');
  });

  document.getElementById('btn-arena-submit')?.addEventListener('click', () => {
    if (arenaState.submitted || !arenaState.playing) return;
    const answer = document.getElementById('arena-answer-select')?.value;
    if (!answer) {
      alert('Please select A, B, C or D first.');
      return;
    }
    arenaState.submitted = true;
    document.getElementById('btn-arena-submit').disabled = true;
    document.getElementById('arena-submit-status').textContent = 'Answer submitted! Waiting for others…';
    if (arenaSocket && arenaState.roomId != null) {
      arenaSocket.emit('quiz:submit-answer', {
        roomId: arenaState.roomId,
        questionIndex: arenaState.currentIndex,
        answer,
        submittedAt: Date.now()
      });
    }
  });

  document.getElementById('btn-arena-again')?.addEventListener('click', () => {
    arenaState.roomId = null;
    arenaState.playing = false;
    showArenaSection('enrol');
  });

  // When kid opens Arena tab, ensure clean state
  document.querySelectorAll('.dash-tab[data-panel="arena"]').forEach(tab => {
    tab.addEventListener('click', () => {
      if (!arenaState.playing && !arenaState.inQueue) showArenaSection('enrol');
    });
  });

  // Preload competition questions from static seed if bank is empty (first run / offline)
  async function ensureCompetitionSeedClient() {
    try {
      DB.competitionQuestions = DB.competitionQuestions || [];
      if (DB.competitionQuestions.length > 0) {
        if (typeof renderAdminCompList === 'function') renderAdminCompList();
        return;
      }
      const res = await fetch('/competition-questions-seed.json', { cache: 'force-cache' });
      if (!res.ok) return;
      const seed = await res.json();
      if (!Array.isArray(seed) || !seed.length) return;
      DB.competitionQuestions = seed;
      if (!DB.competitionSettings) DB.competitionSettings = { timeSec: 30, questionCount: 10 };
      saveData(DB);
      if (typeof renderAdminCompList === 'function') renderAdminCompList();
      console.log('[arena] Loaded', seed.length, 'preloaded competition questions');
    } catch (e) {
      console.warn('[arena] Could not load competition seed', e);
    }
  }
  ensureCompetitionSeedClient();
})();


// =====================================================
// PARENT SECURITY: password change, forgot link, TOTP 3FA
// =====================================================
document.getElementById('btn-parent-change-password')?.addEventListener('click', async () => {
  const status = document.getElementById('parent-password-status');
  const current = document.getElementById('parent-current-password')?.value || '';
  const next = document.getElementById('parent-new-password')?.value || '';
  const next2 = document.getElementById('parent-new-password2')?.value || '';
  const verificationCode = document.getElementById('parent-pw-verify-code')?.value || '';
  if (!current || !next || !next2) { if (status) status.textContent = 'Fill all password fields.'; return; }
  if (next !== next2) { if (status) status.textContent = 'New passwords do not match.'; return; }
  if (next.length < 12 || !/[a-z]/.test(next) || !/[A-Z]/.test(next) || !/[0-9]/.test(next) || !/[^A-Za-z0-9]/.test(next)) {
    if (status) status.textContent = 'Password must be 12+ chars with upper, lower, number, symbol.';
    return;
  }
  const token = localStorage.getItem('sevenk_jwt');
  if (!token) { if (status) status.textContent = 'Please sign in again.'; return; }
  if (status) status.textContent = 'Submitting…';
  try {
    const res = await fetch('/api/auth/change-password', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + token },
      body: JSON.stringify({ currentPassword: current, newPassword: next, verificationCode: verificationCode || undefined })
    });
    const data = await res.json().catch(() => ({}));
    if (res.status === 202 && data.requiresVerification) {
      if (status) status.textContent = data.message || 'Verification code sent to your email. Enter it and submit again.';
      return;
    }
    if (!res.ok) { if (status) status.textContent = data.error || 'Update failed'; return; }
    if (status) status.textContent = 'Password updated. A confirmation may be emailed.';
    ['parent-current-password','parent-new-password','parent-new-password2','parent-pw-verify-code'].forEach(id => {
      const el = document.getElementById(id); if (el) el.value = '';
    });
  } catch { if (status) status.textContent = 'Network error'; }
});


document.getElementById('btn-parent-change-kid-password')?.addEventListener('click', async () => {
  const status = document.getElementById('parent-kid-password-status');
  const kidId = document.getElementById('parent-kid-password-select')?.value || '';
  const next = document.getElementById('parent-kid-new-password')?.value || '';
  const next2 = document.getElementById('parent-kid-new-password2')?.value || '';
  if (!kidId) { if (status) status.textContent = 'Select a child from the list.'; return; }
  if (!next || !next2) { if (status) status.textContent = 'Enter and confirm the new password.'; return; }
  if (next !== next2) { if (status) status.textContent = 'New passwords do not match.'; return; }
  if (next.length < 12 || !/[a-z]/.test(next) || !/[A-Z]/.test(next) || !/[0-9]/.test(next) || !/[^A-Za-z0-9]/.test(next)) {
    if (status) status.textContent = 'Password must be 12+ chars with upper, lower, number, symbol.';
    return;
  }
  const token = localStorage.getItem('sevenk_jwt') || localStorage.getItem('7k_token');
  if (!token) { if (status) status.textContent = 'Please sign in again.'; return; }
  if (status) status.textContent = 'Updating child password…';
  try {
    const res = await fetch('/api/auth/parent/change-kid-password', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + token },
      body: JSON.stringify({ kidId, newPassword: next })
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok) { if (status) status.textContent = data.error || 'Update failed'; return; }
    if (status) status.textContent = data.message || 'Child password updated.';
    const a = document.getElementById('parent-kid-new-password');
    const b = document.getElementById('parent-kid-new-password2');
    if (a) a.value = '';
    if (b) b.value = '';
  } catch (e) {
    if (status) status.textContent = e.message || 'Network error';
  }
});

// Refresh kid name dropdown whenever Security tab is opened
document.querySelectorAll('#screen-parent .dash-tab').forEach(tab => {
  tab.addEventListener('click', () => {
    if (tab.getAttribute('data-panel') === 'parent-security') {
      (async () => {
        try { await syncFamilyFromServer(); } catch (_) {}
        try { fillParentKidPasswordSelect(); } catch (_) {}
      })();
    }
  });
});

document.getElementById('btn-parent-forgot-password')?.addEventListener('click', async () => {
  const status = document.getElementById('parent-forgot-status');
  const email = document.getElementById('parent-forgot-email')?.value?.trim() || DB.currentUser?.email || DB.currentUser?.username || '';
  if (!email) { if (status) status.textContent = 'Enter the email on your parent account.'; return; }
  if (status) status.textContent = 'Sending reset link…';
  try {
    const res = await fetch('/api/auth/forgot-password', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email })
    });
    const data = await res.json().catch(() => ({}));
    if (status) status.textContent = data.message || data.error || (res.ok ? 'If the account exists, a link was sent.' : 'Request failed');
  } catch { if (status) status.textContent = 'Network error'; }
});

document.getElementById('btn-parent-totp-setup')?.addEventListener('click', async () => {
  const status = document.getElementById('parent-totp-status');
  const token = localStorage.getItem('sevenk_jwt');
  if (!token) { if (status) status.textContent = 'Please sign in.'; return; }
  if (status) status.textContent = 'Preparing authenticator…';
  try {
    const res = await fetch('/api/auth/totp/setup', {
      method: 'POST',
      headers: { Authorization: 'Bearer ' + token }
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok) { if (status) status.textContent = data.error || 'Setup failed'; return; }
    const box = document.getElementById('parent-totp-setup-box');
    if (box) box.classList.remove('hidden');
    const img = document.getElementById('parent-totp-qr');
    if (img && data.qrDataUrl) img.src = data.qrDataUrl;
    const secretEl = document.getElementById('parent-totp-secret');
    if (secretEl) secretEl.textContent = 'Secret (if you cannot scan): ' + (data.secret || '');
    if (status) status.textContent = 'Scan the QR code, then enter a code to confirm.';
  } catch { if (status) status.textContent = 'Network error'; }
});

document.getElementById('btn-parent-totp-confirm')?.addEventListener('click', async () => {
  const status = document.getElementById('parent-totp-status');
  const code = document.getElementById('parent-totp-code')?.value || '';
  const token = localStorage.getItem('sevenk_jwt');
  if (!token || !code) { if (status) status.textContent = 'Enter the 6-digit code from your app.'; return; }
  try {
    const res = await fetch('/api/auth/totp/confirm', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + token },
      body: JSON.stringify({ code })
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok) { if (status) status.textContent = data.error || 'Confirm failed'; return; }
    if (status) status.textContent = data.message || 'Authenticator enabled.';
    if (DB.currentUser) DB.currentUser.totpEnabled = true;
  } catch { if (status) status.textContent = 'Network error'; }
});


// =====================================================
// DEVICE TRIAL + PREMIUM PAYWALL (Paystack)
// =====================================================
function getOrCreateDeviceId() {
  const KEY = 'sevenk_device_id_v1';
  let id = localStorage.getItem(KEY);
  if (id && id.length >= 16) return id;
  const seed = [
    navigator.userAgent || '',
    navigator.language || '',
    screen.width + 'x' + screen.height,
    String(screen.colorDepth || ''),
    Intl.DateTimeFormat().resolvedOptions().timeZone || '',
    crypto.randomUUID ? crypto.randomUUID() : String(Math.random())
  ].join('|');
  // Stable-ish fingerprint + random once, then persisted
  let hash = 0;
  for (let i = 0; i < seed.length; i++) hash = ((hash << 5) - hash) + seed.charCodeAt(i) | 0;
  id = 'd_' + Math.abs(hash).toString(16) + '_' + Date.now().toString(36) + '_' + Math.random().toString(36).slice(2, 10);
  localStorage.setItem(KEY, id);
  return id;
}

async function ensureTrialStarted() {
  const deviceId = getOrCreateDeviceId();
  try {
    const res = await fetch('/api/trial/start', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ deviceId })
    });
    return await res.json();
  } catch (e) {
    console.warn('trial start failed', e);
    return null;
  }
}

async function fetchAccessStatus() {
  const deviceId = getOrCreateDeviceId();
  const headers = {};
  const token = localStorage.getItem('sevenk_jwt');
  if (token) headers.Authorization = 'Bearer ' + token;
  try {
    const res = await fetch('/api/access/status?deviceId=' + encodeURIComponent(deviceId), { headers, cache: 'no-store' });
    return await res.json();
  } catch (e) {
    console.warn('access status failed', e);
    return { allowed: true, trialActive: true }; // fail open briefly offline
  }
}

function showPaywall(access, opts) {
  opts = opts || {};
  access = access || window._accessStatus || {};
  // Never show trial-ended wall to premium or active-trial users
  if (access.premium || access.trialActive || access.allowed) {
    window._premiumBlocked = false;
    hidePaywall();
    return;
  }
  const modal = document.getElementById('paywall-modal');
  if (!modal) return;
  // Polite overlay — never use full-screen lock that traps auth flows
  modal.style.display = 'flex';
  const price = document.getElementById('paywall-price');
  if (price) {
    // Always show at least $50 messaging unless server sends a higher/valid label
    const lbl = access?.priceLabel || '';
    if (lbl && !/^\$1(\.00)?\b/.test(lbl) && !/₦1\b/.test(lbl)) {
      price.textContent = lbl.replace(/^Subscribe at\s*/i, '').replace(/^Subscribe for as low as\s*/i, '');
    } else {
      price.textContent = '$50/year per kid';
    }
  }
  const emailInput = document.getElementById('paywall-email');
  if (emailInput && DB.currentUser?.email) emailInput.value = DB.currentUser.email;
  const kidSel = document.getElementById('paywall-kid');
  if (kidSel && DB.currentUser?.role === 'parent') {
    const kids = (DB.users || []).filter(u => u.role === 'kid' && (u.parentId === DB.currentUser.id || (DB.currentUser.linkedKids || []).includes(u.id)));
    kidSel.innerHTML = '<option value="">Family / first seat</option>' + kids.map(k => `<option value="${k.id}">${k.fullName || k.username}</option>`).join('');
  }
  // Soft flag: blocks learning/rewards only, never auth or parent recovery
  window._premiumBlocked = true;
  window._paywallForced = !!opts.force; // force = user tried a gated feature
}

function hidePaywall() {
  const modal = document.getElementById('paywall-modal');
  if (modal) modal.style.display = 'none';
  // Keep _premiumBlocked if trial expired — gates features — but UI is dismissed
}

function dismissPaywallKeepGate() {
  const modal = document.getElementById('paywall-modal');
  if (modal) modal.style.display = 'none';
  // _premiumBlocked stays true so learning/rewards stay gated
}

/** True when learning/rewards should be hard-blocked (trial over, no premium). Auth always allowed. */
function isLearningRewardsBlocked() {
  if (DB.currentUser?.role === 'admin') return false;
  if (DB.currentUser?.role === 'parent') return false; // parents never hard-blocked
  if (window._accessStatus?.premium) return false;
  if (window._accessStatus?.trialActive) return false;
  if (window._accessStatus?.allowed) return false;
  return !!window._premiumBlocked;
}

function guardLearningOrRewards(featureLabel) {
  if (!isLearningRewardsBlocked()) return true;
  showPaywall(window._accessStatus || {}, { force: true });
  const status = document.getElementById('paywall-status');
  if (status) {
    status.textContent = (featureLabel || 'This feature') + ' needs an active trial or premium plan. You can still sign in as a parent or recover your account.';
  }
  return false;
}

async function runAccessGate() {
  await ensureTrialStarted();
  const access = await fetchAccessStatus();
  window._accessStatus = access;

  // Always allow: landing, login, register, parent recovery, admin
  if (DB.currentUser?.role === 'admin') {
    window._premiumBlocked = false;
    hidePaywall();
    return access;
  }
  // Premium subscribers (parent or kid) and active trial must NEVER see the trial-ended wall
  if (access && (access.premium || access.trialActive || access.allowed === true)) {
    window._premiumBlocked = false;
    hidePaywall();
    return access;
  }

  // Trial expired / no premium: mark soft block only
  window._premiumBlocked = true;

  // Do NOT auto-trap on landing or parent dashboard — only notify once per session on kid features
  const activeScreen = document.querySelector('.screen.active')?.id || '';
  const onAuthSurface = !activeScreen || activeScreen === 'screen-landing' || activeScreen === 'screen-success';
  const onParent = activeScreen === 'screen-parent';

  if (onAuthSurface || onParent) {
    // Keep paywall hidden so parent can sign in / recover freely
    const modal = document.getElementById('paywall-modal');
    if (modal) modal.style.display = 'none';
    return access;
  }

  // On kid dashboard or other learning screens after expiry → show polite paywall
  if (activeScreen === 'screen-kid' || window._paywallForced) {
    showPaywall(access || {}, { force: true });
  }
  return access;
}

// Paywall buttons — event delegation so they always work even if DOM is re-rendered
document.addEventListener('click', async (ev) => {
  const t = ev.target && ev.target.closest ? ev.target.closest('button, a, [role="button"]') : ev.target;
  if (!t || !t.id) return;
  if (t.id === 'btn-paywall-dismiss' || t.id === 'btn-paywall-continue') {
    ev.preventDefault();
    dismissPaywallKeepGate();
    return;
  }
  if (t.id === 'btn-paywall-signin') {
    ev.preventDefault();
    dismissPaywallKeepGate();
    showScreen('screen-landing');
    const auth = document.getElementById('auth-card');
    if (auth) auth.classList.remove('hidden');
    document.querySelector('#auth-card .tab[data-tab="login"]')?.click();
    const roleSel = document.getElementById('login-role');
    if (roleSel) roleSel.value = 'parent';
    return;
  }
  if (t.id === 'btn-paywall-subscribe' || t.id === 'btn-parent-subscribe-premium' || t.id === 'btn-trial-subscribe') {
    ev.preventDefault();
    const status = document.getElementById('paywall-status') || document.getElementById('parent-premium-action-status');
    const PAYSTACK_SUPPORT = 'https://paystack.shop/pay/pmbcd27kp6';
    // Prefer live Paystack payment page (works even without server keys / parent session)
    if (status) status.textContent = 'Opening Paystack checkout…';
    try {
      const token = localStorage.getItem('sevenk_jwt') || localStorage.getItem('7k_token') || sessionStorage.getItem('7k_token');
      const email = document.getElementById('paywall-email')?.value?.trim() || DB.currentUser?.email || '';
      const kidId = document.getElementById('paywall-kid')?.value || '';
      if (token && email && email.includes('@')) {
        try {
          const res = await fetch('/api/billing/initialize', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + token },
            body: JSON.stringify({ email, kidId: kidId || undefined })
          });
          const data = await res.json().catch(() => ({}));
          if (res.ok && data.authorization_url) {
            window.location.href = data.authorization_url;
            return;
          }
        } catch (_) {}
      }
      window.open(PAYSTACK_SUPPORT, '_blank', 'noopener');
      if (status) status.textContent = 'Paystack opened in a new tab. Complete payment there, then return to the app.';
    } catch (e) {
      location.href = PAYSTACK_SUPPORT;
    }
  }
});


// After Paystack redirect back
(async function handleBillingReturn() {
  try {
    const params = new URLSearchParams(location.search);
    const ref = params.get('reference') || params.get('trxref');
    if (!ref) return;
    const token = localStorage.getItem('sevenk_jwt');
    if (!token) return;
    const status = document.getElementById('paywall-status');
    if (status) status.textContent = 'Confirming payment…';
    const res = await fetch('/api/billing/verify/' + encodeURIComponent(ref), {
      headers: { Authorization: 'Bearer ' + token }
    });
    const data = await res.json().catch(() => ({}));
    if (res.ok && data.ok) {
      window._premiumBlocked = false;
      hidePaywall();
      alert(data.message || 'Premium activated for 12 calendar months.');
      history.replaceState({}, '', location.pathname);
      await runAccessGate();
    } else if (status) {
      status.textContent = data.error || 'Payment verification pending. Contact support if you were charged.';
    }
  } catch (e) {
    console.warn('billing return', e);
  }
})();

// Gate on load (non-blocking for auth)
setTimeout(() => { runAccessGate().catch(() => {}); }, 800);
setInterval(() => { runAccessGate().catch(() => {}); }, 5 * 60 * 1000);

// Hard-block kid learning/rewards entry points after trial (not parent auth)
(function wrapKidFeatureGuards() {
  const wrap = (name) => {
    if (typeof window[name] !== 'function' && typeof eval('typeof ' + name) === 'undefined') return;
  };
  // Intercept showScreen when navigating to kid dashboard without access
  const _showScreen = showScreen;
  showScreen = function (id) {
    if (id === 'screen-kid' && isLearningRewardsBlocked()) {
      showPaywall(window._accessStatus || {}, { force: true });
      const status = document.getElementById('paywall-status');
      if (status) status.textContent = 'Learning and rewards need an active trial or premium. Parent sign-in and account recovery stay available.';
      // Still allow parent/admin/landing screens
      return;
    }
    return _showScreen(id);
  };

  // Wrap common kid action submitters if present
  document.addEventListener('click', function (ev) {
    if (!isLearningRewardsBlocked()) return;
    const t = ev.target.closest('button, a, [data-requires-premium]');
    if (!t) return;
    const kidScreen = document.getElementById('screen-kid');
    if (!kidScreen || !kidScreen.classList.contains('active')) return;
    // Allow logout only
    if (t.id === 'btn-kid-logout' || t.classList.contains('btn-logout-icon')) return;
    // Block other kid dashboard interactions
    if (kidScreen.contains(t)) {
      ev.preventDefault();
      ev.stopPropagation();
      guardLearningOrRewards('Learning and rewards');
    }
  }, true);
})();



// Parent Premium: status (kids + months) + Paystack subscribe
function _monthsBetween(startStr, endStr) {
  try {
    const a = new Date(startStr);
    const b = new Date(endStr);
    if (isNaN(a) || isNaN(b)) return 12;
    return Math.max(1, (b.getUTCFullYear() - a.getUTCFullYear()) * 12 + (b.getUTCMonth() - a.getUTCMonth()) + 1);
  } catch (_) { return 12; }
}
function _monthsRemaining(endsOn) {
  try {
    const end = new Date(endsOn);
    const now = new Date();
    if (isNaN(end)) return 0;
    const m = (end.getUTCFullYear() - now.getUTCFullYear()) * 12 + (end.getUTCMonth() - now.getUTCMonth());
    return Math.max(0, m + (end.getUTCDate() >= now.getUTCDate() ? 0 : -1) + 1);
  } catch (_) { return 0; }
}
function _kidName(id) {
  const k = (DB.users || []).find(u => u.id === id);
  return (k && (k.fullName || k.full_name || k.username)) || (id ? String(id).slice(0, 8) : 'Family seat');
}
async function loadParentSubscriptions() {
  const el = document.getElementById('parent-sub-status');
  const detail = document.getElementById('parent-sub-detail');
  const summary = document.getElementById('parent-premium-summary');
  const kidsBox = document.getElementById('parent-premium-kids');
  const token = localStorage.getItem('sevenk_jwt') || localStorage.getItem('7k_token') || sessionStorage.getItem('7k_token');
  if (!token || DB.currentUser?.role !== 'parent') {
    if (el) el.textContent = 'Sign in as parent to manage premium.';
    if (summary) summary.textContent = 'Sign in as parent to manage premium.';
    return;
  }
  // Prefill email
  const emailEl = document.getElementById('parent-premium-email');
  if (emailEl && !emailEl.value && DB.currentUser?.email) emailEl.value = DB.currentUser.email;

  try {
    const [subRes, accessRes] = await Promise.all([
      fetch('/api/billing/subscriptions', { headers: { Authorization: 'Bearer ' + token } }),
      fetch('/api/access/status?deviceId=' + encodeURIComponent(localStorage.getItem('7k_device_id') || ''), { headers: { Authorization: 'Bearer ' + token } })
    ]);
    const data = await subRes.json().catch(() => ({}));
    const access = await accessRes.json().catch(() => ({}));
    const active = (data.subscriptions || []).filter(s => s.status === 'active');
    const priceLabel = access.priceLabel || '$50/year per kid';
    const hint = document.getElementById('parent-premium-price-hint');
    if (hint) hint.textContent = 'Rate: ' + priceLabel + ' · 12 months per subscription.';

    const linkedKids = (DB.users || []).filter(u => u.role === 'kid' && (
      u.parentId === DB.currentUser.id ||
      (u.linkedParents || []).includes(DB.currentUser.id) ||
      (DB.currentUser.linkedKids || []).includes(u.id)
    ));
    const seatsEl = document.getElementById('parent-premium-seats');
    if (seatsEl && linkedKids.length) seatsEl.value = Math.max(1, linkedKids.length);

    if (!active.length) {
      const msg = 'No active premium yet. Device trial may still apply. Subscribe below to cover your children for 12 months.';
      if (el) el.textContent = msg;
      if (detail) detail.textContent = '';
      if (summary) summary.innerHTML = msg;
      if (kidsBox) kidsBox.innerHTML = linkedKids.length
        ? ('<p class="hint">Linked children: <strong>' + linkedKids.length + '</strong> — ' + linkedKids.map(k => k.fullName || k.username).join(', ') + '</p>')
        : '<p class="hint">No children linked yet. Link a kid with their unique code, then subscribe.</p>';
      return;
    }

    const kidIds = new Set(active.map(s => s.kidId).filter(Boolean));
    const monthsList = active.map(s => _monthsRemaining(s.endsOn || s.ends_on));
    const maxMonths = Math.max(...monthsList, 0);
    const minMonths = Math.min(...monthsList);
    const seats = active.length;
    const coveredKids = kidIds.size || seats;

    const line = `Premium active for <strong>${coveredKids}</strong> child seat(s) · about <strong>${minMonths === maxMonths ? maxMonths : (minMonths + '–' + maxMonths)}</strong> month(s) remaining`;
    if (el) el.innerHTML = line;
    if (detail) {
      detail.innerHTML = active.map(s => {
        const m = _monthsRemaining(s.endsOn || s.ends_on);
        const total = _monthsBetween(s.startsOn || s.starts_on, s.endsOn || s.ends_on);
        return `• ${_kidName(s.kidId)}: ${m} of ~${total} months left (until ${s.endsOn || s.ends_on})`;
      }).join('<br>');
    }
    if (summary) {
      summary.innerHTML = `<div style="font-size:1.05rem">${line}</div>
        <div class="hint" style="margin-top:0.4rem">Each seat covers 12 calendar months from the month of payment.</div>`;
    }
    if (kidsBox) {
      kidsBox.innerHTML = '<ul style="margin:0.4rem 0;padding-left:1.2rem">' + active.map(s => {
        const m = _monthsRemaining(s.endsOn || s.ends_on);
        return `<li><strong>${_kidName(s.kidId)}</strong> — ${m} month(s) left · ends ${s.endsOn || s.ends_on}</li>`;
      }).join('') + '</ul>';
    }
  } catch (e) {
    if (el) el.textContent = 'Could not load subscriptions. Check your internet connection.';
    if (summary) summary.textContent = 'Could not load subscriptions. Check your internet connection.';
  }
}
document.querySelector('[data-panel="parent-security"]')?.addEventListener('click', loadParentSubscriptions);
document.querySelector('[data-panel="parent-premium"]')?.addEventListener('click', loadParentSubscriptions);
document.getElementById('btn-parent-subscribe')?.addEventListener('click', () => {
  showPaywall(window._accessStatus || {});
});

async function startParentPremiumCheckout() {
  const status = document.getElementById('parent-premium-action-status');
  const token = localStorage.getItem('sevenk_jwt') || localStorage.getItem('7k_token') || sessionStorage.getItem('7k_token');
  const email = document.getElementById('parent-premium-email')?.value?.trim();
  if (!token) { if (status) status.textContent = 'Please sign in as parent first.'; return; }
  if (!email || !email.includes('@')) { if (status) status.textContent = 'Enter a valid email for Paystack.'; return; }

  // Premium is tied to selected kid account(s)
  const checked = [...document.querySelectorAll('#parent-premium-kid-checks input[type="checkbox"]:checked')];
  let kidIds = checked.map(c => c.value || c.dataset.kidId).filter(Boolean);
  if (!kidIds.length) {
    // fallback: single select / data attributes
    kidIds = [...document.querySelectorAll('#parent-premium-kid-checks [data-kid-id]')]
      .filter(el => el.checked || el.classList.contains('selected'))
      .map(el => el.getAttribute('data-kid-id'))
      .filter(Boolean);
  }
  if (!kidIds.length) {
    if (status) status.textContent = 'Select at least one child — each payment covers a specific kid account.';
    return;
  }

  if (status) status.textContent = 'Starting Paystack for ' + kidIds.length + ' child account(s)…';
  try {
    // One Paystack checkout per kid (subscription row is per kidId)
    const kidId = kidIds[0];
    const res = await fetch('/api/billing/initialize', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + token },
      body: JSON.stringify({ email, kidId, seats: 1 })
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok) throw new Error(data.error || 'Could not start payment');
    if (data.authorization_url) {
      if (status) status.textContent = kidIds.length > 1
        ? 'Opening Paystack for the first selected child. After payment, return and pay for the next child.'
        : 'Redirecting to Paystack…';
      // remember remaining kids for multi-pay
      try { sessionStorage.setItem('7k_pending_premium_kids', JSON.stringify(kidIds.slice(1))); } catch (_) {}
      window.location.href = data.authorization_url;
      return;
    }
    throw new Error('No payment URL returned');
  } catch (err) {
    if (status) status.textContent = err.message || 'Payment start failed';
    if (typeof showOfflineLanding === 'function' && /fetch|network|internet/i.test(String(err.message || ''))) {
      showOfflineLanding('Check your internet connection');
    }
  }
}
document.getElementById('btn-parent-subscribe-premium')?.addEventListener('click', startParentPremiumCheckout);

// Refresh premium summary when parent dashboard renders
const _origRenderParent = typeof renderParentDashboard === 'function' ? renderParentDashboard : null;
if (_origRenderParent) {
  window.renderParentDashboard = function () {
    _origRenderParent.apply(this, arguments);
    setTimeout(loadParentSubscriptions, 200);
  };
}


// ——— Login-panel: Change Password + public 3FA + admin monitoring (upgrade) ———
(function () {
  function switchAuthTab(name) {
    document.querySelectorAll('#auth-card .tab').forEach(t => t.classList.toggle('active', t.dataset.tab === name));
    document.querySelectorAll('#auth-card .form-panel').forEach(p => {
      const id = p.id || '';
      const map = {
        login: 'form-login',
        register: 'form-register',
        'register-parent': 'form-register-parent',
        'change-password': 'form-change-password',
        authenticator: 'form-authenticator'
      };
      p.classList.toggle('active', id === map[name]);
    });
  }
  document.querySelectorAll('#auth-card .tab').forEach(btn => {
    btn.addEventListener('click', () => switchAuthTab(btn.dataset.tab));
  });
  document.getElementById('btn-cp-back-login')?.addEventListener('click', () => switchAuthTab('login'));
  document.getElementById('btn-totp-back-login')?.addEventListener('click', () => switchAuthTab('login'));

  // Toggle parent vs kid fields on Change Password panel
  document.getElementById('cp-role')?.addEventListener('change', () => {
    const role = document.getElementById('cp-role')?.value || 'parent';
    document.getElementById('cp-parent-fields')?.classList.toggle('hidden', role !== 'parent');
    document.getElementById('cp-kid-fields')?.classList.toggle('hidden', role !== 'kid');
  });

  document.getElementById('form-change-password')?.addEventListener('submit', async (e) => {
    e.preventDefault();
    const status = document.getElementById('cp-status');
    const role = document.getElementById('cp-role')?.value || 'parent';
    if (role === 'kid') {
      const parentEmail = document.getElementById('cp-parent-email')?.value?.trim();
      const kidCode = document.getElementById('cp-kid-code')?.value?.trim();
      if (!parentEmail || !kidCode) {
        if (status) status.textContent = 'Enter parent email and the kid unique code (KID-XXXXXX).';
        return;
      }
      if (status) status.textContent = 'Sending kid password reset link to parent email…';
      try {
        const res = await fetch('/api/auth/forgot-password', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ role: 'kid', parentEmail, kidCode })
        });
        const data = await res.json().catch(() => ({}));
        if (!res.ok) throw new Error(data.error || 'Could not send reset link');
        if (status) status.textContent = data.message || 'If the details match, a reset link was emailed to the parent. Open the link to set the kid’s new password.';
      } catch (err) {
        if (status) status.textContent = err.message || 'Failed to send link';
      }
      return;
    }
    const username = document.getElementById('cp-username')?.value?.trim();
    if (!username) { if (status) status.textContent = 'Enter your registered email or username.'; return; }
    if (status) status.textContent = 'Sending reset link to your registered email…';
    try {
      const res = await fetch('/api/auth/forgot-password', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: username, username, role: 'parent' })
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data.error || 'Could not send reset link');
      if (status) status.textContent = data.message || 'If that account exists, a reset link was emailed. Open the link to set a new password.';
    } catch (err) {
      if (status) status.textContent = err.message || 'Failed to send link';
    }
  });

  async function publicTotpSetup() {
    const status = document.getElementById('public-totp-status');
    status.textContent = 'Starting setup…';
    try {
      let token = localStorage.getItem('7k_token') || sessionStorage.getItem('7k_token');
      if (!token) {
        const user = document.getElementById('totp-public-user')?.value?.trim();
        const pass = document.getElementById('totp-public-pass')?.value || '';
        if (!user || !pass) throw new Error('Enter parent username and password, or log in first.');
        const loginRes = await fetch('/api/auth/login', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ username: user, password: pass, role: 'parent' })
        });
        const loginData = await loginRes.json().catch(() => ({}));
        if (!loginRes.ok) throw new Error(loginData.error || 'Login failed');
        token = loginData.token;
      }
      const res = await fetch('/api/parent/totp/setup', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + token }
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data.error || 'Setup failed');
      document.getElementById('public-totp-setup-box')?.classList.remove('hidden');
      if (data.qrDataUrl) document.getElementById('public-totp-qr').src = data.qrDataUrl;
      if (data.secret) document.getElementById('public-totp-secret').textContent = 'Secret: ' + data.secret;
      window._publicTotpToken = token;
      status.textContent = 'Scan the QR code, then enter the 6-digit code.';
    } catch (err) {
      status.textContent = err.message || 'Failed';
    }
  }
  document.getElementById('btn-public-totp-setup')?.addEventListener('click', publicTotpSetup);

  document.getElementById('btn-public-totp-confirm')?.addEventListener('click', async () => {
    const status = document.getElementById('public-totp-status');
    const code = document.getElementById('public-totp-code')?.value?.trim();
    const token = window._publicTotpToken || localStorage.getItem('7k_token');
    if (!code || !token) { status.textContent = 'Enter the code from your authenticator app.'; return; }
    try {
      const res = await fetch('/api/parent/totp/confirm', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + token },
        body: JSON.stringify({ code })
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data.error || 'Confirm failed');
      status.textContent = 'Authenticator enabled successfully.';
    } catch (err) {
      status.textContent = err.message || 'Failed';
    }
  });

  // Admin: activity logs
  async function loadAdminLogs() {
    const box = document.getElementById('admin-activity-logs');
    if (!box) return;
    const q = document.getElementById('admin-log-q')?.value || '';
    const token = localStorage.getItem('7k_token') || sessionStorage.getItem('7k_token');
    box.innerHTML = '<p class="hint">Loading…</p>';
    try {
      const res = await fetch('/api/admin/activity-logs?limit=200&q=' + encodeURIComponent(q), {
        headers: { Authorization: 'Bearer ' + token }
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data.error || 'Failed');
      const logs = data.logs || [];
      if (!logs.length) { box.innerHTML = '<p class="hint">No activity recorded yet.</p>'; return; }
      box.innerHTML = logs.map(l => {
        const ok = l.success !== false;
        return `<div class="list-item" style="border-left:3px solid ${ok ? '#16a34a' : '#dc2626'};padding:0.5rem 0.7rem;margin-bottom:0.4rem">
          <div><strong>${escapeHtml(l.action || '')}</strong> ${ok ? '✓' : '✗'} <span class="hint">${escapeHtml(l.ts || '')}</span></div>
          <div class="hint">${escapeHtml(l.actorName || l.actorId || 'anon')} · ${escapeHtml(l.actorRole || '')} · IP ${escapeHtml(l.ip || '—')} · ${escapeHtml(l.country || '—')}</div>
          <div class="hint">${escapeHtml(l.detail || l.path || '')}</div>
        </div>`;
      }).join('');
    } catch (err) {
      box.innerHTML = '<p class="hint">' + (err.message || 'Error') + '</p>';
    }
  }
  function escapeHtml(s) {
    return String(s || '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  }
  document.getElementById('btn-admin-refresh-logs')?.addEventListener('click', loadAdminLogs);
  document.getElementById('admin-log-q')?.addEventListener('keydown', (e) => { if (e.key === 'Enter') loadAdminLogs(); });

  // Admin billing settings
  async function loadBillingSettings() {
    const token = localStorage.getItem('7k_token') || sessionStorage.getItem('7k_token');
    try {
      const res = await fetch('/api/admin/settings', { headers: { Authorization: 'Bearer ' + token } });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) return;
      const amountEl = document.getElementById('admin-premium-amount');
      const curEl = document.getElementById('admin-premium-currency');
      const prev = document.getElementById('admin-premium-preview');
      if (amountEl) amountEl.value = data.premiumAmountSubunit || 5000;
      if (curEl) curEl.value = data.currency || 'USD';
      if (prev) prev.textContent = 'Preview: ' + (data.priceLabel || '');
    } catch (_) {}
  }
  document.getElementById('btn-admin-save-billing')?.addEventListener('click', async () => {
    const status = document.getElementById('admin-billing-status');
    const token = localStorage.getItem('7k_token') || sessionStorage.getItem('7k_token');
    const amount = Number(document.getElementById('admin-premium-amount')?.value);
    const currency = document.getElementById('admin-premium-currency')?.value || 'USD';
    status.textContent = 'Saving…';
    try {
      const res = await fetch('/api/admin/settings', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + token },
        body: JSON.stringify({ premiumAmountSubunit: amount, premiumCurrency: currency })
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data.error || 'Save failed');
      status.textContent = 'Saved. ' + (data.message || '');
      const prev = document.getElementById('admin-premium-preview');
      if (prev && data.premiumAmountSubunit) {
        prev.textContent = 'Preview: ' + (currency === 'NGN'
          ? ('₦' + (data.premiumAmountSubunit / 100).toLocaleString() + '/year per kid')
          : ('$' + (data.premiumAmountSubunit / 100).toFixed(0) + '/year per kid'));
      }
    } catch (err) {
      status.textContent = err.message || 'Failed';
    }
  });

  // When admin opens those panels
  
document.querySelectorAll('#screen-admin .dash-tab').forEach(tab => {
  tab.addEventListener('click', () => {
    const p = tab.getAttribute('data-panel');
    if (p === 'users') setTimeout(() => { try { renderAdminUsers(); } catch(_){} }, 40);
    if (p === 'admin-books') setTimeout(() => { try { loadAdminBooksFromServer(); } catch(_){} }, 40);
  });
});

document.querySelectorAll('.dash-tab[data-panel="activity-monitor"]').forEach(t =>
    t.addEventListener('click', () => setTimeout(loadAdminLogs, 50))
  );
  document.querySelectorAll('.dash-tab[data-panel="admin-billing"]').forEach(t =>
    t.addEventListener('click', () => setTimeout(loadBillingSettings, 50))
  );
})();

// Delegated login security buttons (always work)
document.addEventListener('click', (ev) => {
  const t = ev.target && ev.target.closest ? ev.target.closest('button') : null;
  if (!t) return;
  if (t.id === 'btn-login-goto-change-password') {
    ev.preventDefault();
    document.getElementById('auth-card')?.classList.remove('hidden');
    const tab = document.querySelector('#auth-card .tab[data-tab="change-password"]');
    if (tab) tab.click();
    else {
      document.querySelectorAll('#auth-card .form-panel').forEach(p => p.classList.remove('active'));
      document.getElementById('form-change-password')?.classList.add('active');
    }
  }
  if (t.id === 'btn-login-goto-authenticator') {
    ev.preventDefault();
    document.getElementById('auth-card')?.classList.remove('hidden');
    const tab = document.querySelector('#auth-card .tab[data-tab="authenticator"]');
    if (tab) tab.click();
    else {
      document.querySelectorAll('#auth-card .form-panel').forEach(p => p.classList.remove('active'));
      document.getElementById('form-authenticator')?.classList.add('active');
    }
  }
});


// ========== Login Account Security modal ==========
function openLoginSecurity() {
  const m = document.getElementById('login-security-modal');
  if (m) { m.style.display = 'flex'; }
}
function closeLoginSecurity() {
  const m = document.getElementById('login-security-modal');
  if (m) m.style.display = 'none';
}
document.addEventListener('click', (ev) => {
  const t = ev.target && ev.target.closest ? ev.target.closest('button') : ev.target;
  if (!t) return;
  if (t.id === 'btn-open-login-security') { ev.preventDefault(); openLoginSecurity(); }
  if (t.id === 'btn-close-login-security') { ev.preventDefault(); closeLoginSecurity(); }
  if (t.id === 'login-security-modal') { closeLoginSecurity(); }
});
document.getElementById('login-security-modal')?.querySelector('div')?.addEventListener('click', (e) => e.stopPropagation());

document.getElementById('btn-ls-change-password')?.addEventListener('click', async () => {
  const status = document.getElementById('ls-pw-status');
  const username = document.getElementById('ls-username')?.value?.trim();
  const role = document.getElementById('ls-role')?.value || 'parent';
  const currentPassword = document.getElementById('ls-current')?.value || '';
  const newPassword = document.getElementById('ls-new')?.value || '';
  const n2 = document.getElementById('ls-new2')?.value || '';
  if (!username || !currentPassword || !newPassword) { status.textContent = 'Fill all fields.'; return; }
  if (newPassword !== n2) { status.textContent = 'New passwords do not match.'; return; }
  if (newPassword.length < 8) { status.textContent = 'Min 8 characters.'; return; }
  status.textContent = 'Updating…';
  try {
    const res = await fetch('/api/auth/change-password-public', {
      method: 'POST', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ username, role, currentPassword, newPassword })
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok) throw new Error(data.error || 'Failed');
    status.textContent = 'Password updated. You can log in with the new password.';
  } catch (e) { status.textContent = e.message || 'Failed'; }
});

document.getElementById('btn-ls-totp-setup')?.addEventListener('click', async () => {
  const status = document.getElementById('ls-totp-status');
  status.textContent = 'Starting…';
  try {
    let token = localStorage.getItem('sevenk_jwt');
    if (!token) {
      const user = document.getElementById('ls-totp-user')?.value?.trim();
      const pass = document.getElementById('ls-totp-pass')?.value || '';
      if (!user || !pass) throw new Error('Enter parent username and password');
      const loginRes = await fetch('/api/auth/login', {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username: user, password: pass, role: 'parent' })
      });
      const loginData = await loginRes.json().catch(() => ({}));
      if (!loginRes.ok) throw new Error(loginData.error || 'Login failed');
      token = loginData.token;
      if (token) localStorage.setItem('sevenk_jwt', token);
    }
    const res = await fetch('/api/parent/totp/setup', {
      method: 'POST', headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + token }
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok) throw new Error(data.error || 'Setup failed');
    document.getElementById('ls-totp-box')?.classList.remove('hidden');
    if (data.qrDataUrl) document.getElementById('ls-totp-qr').src = data.qrDataUrl;
    if (data.secret) document.getElementById('ls-totp-secret').textContent = 'Secret: ' + data.secret;
    window._lsTotpToken = token;
    status.textContent = 'Scan QR, then enter the 6-digit code.';
  } catch (e) { status.textContent = e.message || 'Failed'; }
});

document.getElementById('btn-ls-totp-confirm')?.addEventListener('click', async () => {
  const status = document.getElementById('ls-totp-status');
  const code = document.getElementById('ls-totp-code')?.value?.trim();
  const token = window._lsTotpToken || localStorage.getItem('sevenk_jwt');
  if (!code || !token) { status.textContent = 'Enter the code from your app.'; return; }
  try {
    const res = await fetch('/api/parent/totp/confirm', {
      method: 'POST', headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + token },
      body: JSON.stringify({ code })
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok) throw new Error(data.error || 'Confirm failed');
    status.textContent = 'Authenticator enabled.';
  } catch (e) { status.textContent = e.message || 'Failed'; }
});

document.getElementById('btn-ls-forgot')?.addEventListener('click', async () => {
  const status = document.getElementById('ls-forgot-status');
  const ident = document.getElementById('ls-forgot')?.value?.trim();
  if (!ident) { status.textContent = 'Enter email or username.'; return; }
  status.textContent = 'Sending…';
  try {
    const res = await fetch('/api/auth/forgot-password', {
      method: 'POST', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email: ident, username: ident })
    });
    const data = await res.json().catch(() => ({}));
    status.textContent = data.message || (res.ok ? 'If an account exists, a reset link was sent.' : (data.error || 'Request sent.'));
  } catch (e) { status.textContent = 'Check your internet connection.'; }
});

// ========== Parent Premium multi-select ($50 × kids) ==========
const PREMIUM_USD = 50;
function linkedKidsForParent() {
  const me = DB.currentUser;
  if (!me || me.role !== 'parent') return [];
  return (DB.users || []).filter(u => u.role === 'kid' && (
    u.parentId === me.id ||
    (u.linkedParents || []).includes(me.id) ||
    (me.linkedKids || []).includes(u.id)
  ));
}
function updatePremiumTotal() {
  const boxes = document.querySelectorAll('#parent-premium-kid-checks input[type=checkbox]:checked');
  const n = boxes.length;
  const el = document.getElementById('parent-premium-total');
  if (el) el.textContent = 'Total: $' + (n * PREMIUM_USD) + ' / year  (' + n + ' × $' + PREMIUM_USD + ')';
  const hint = document.getElementById('parent-premium-price-hint');
  if (hint) hint.textContent = n ? (n + ' child seat(s) selected') : 'Select at least one child';
}
function renderPremiumKidChecks() {
  const box = document.getElementById('parent-premium-kid-checks');
  if (!box) return;
  const kids = linkedKidsForParent();
  if (!kids.length) {
    box.innerHTML = '<p class="hint">No linked children yet. Link a kid with their unique code first.</p>';
    updatePremiumTotal();
    return;
  }
  box.innerHTML = kids.map(k => {
    const name = k.fullName || k.full_name || k.username || k.id;
    return `<label style="display:flex;align-items:center;gap:0.5rem;padding:0.35rem 0.5rem;border:1px solid #e2e8f0;border-radius:8px">
      <input type="checkbox" class="prem-kid-cb" value="${k.id}" data-name="${String(name).replace(/"/g,'')}" />
      <span>${name}</span>
    </label>`;
  }).join('');
  box.querySelectorAll('input').forEach(cb => cb.addEventListener('change', updatePremiumTotal));
  updatePremiumTotal();
}
document.getElementById('parent-premium-select-all')?.addEventListener('change', (e) => {
  const on = !!e.target.checked;
  document.querySelectorAll('#parent-premium-kid-checks input[type=checkbox]').forEach(cb => { cb.checked = on; });
  updatePremiumTotal();
});

async function loadParentSubscriptions() {
  const summary = document.getElementById('parent-premium-summary');
  const statusBox = document.getElementById('parent-premium-kids-status');
  const el = document.getElementById('parent-sub-status');
  const token = localStorage.getItem('sevenk_jwt');
  renderPremiumKidChecks();
  const emailEl = document.getElementById('parent-premium-email');
  if (emailEl && !emailEl.value && DB.currentUser?.email) emailEl.value = DB.currentUser.email;
  if (!token || DB.currentUser?.role !== 'parent') {
    if (summary) summary.textContent = 'Sign in as parent.';
    return;
  }
  try {
    const res = await fetch('/api/billing/subscriptions', { headers: { Authorization: 'Bearer ' + token } });
    const data = await res.json().catch(() => ({}));
    const active = (data.subscriptions || []).filter(s => s.status === 'active');
    if (!active.length) {
      const msg = 'No active premium. Select children below and pay $50 × number of kids for 12 months.';
      if (summary) summary.textContent = msg;
      if (el) el.textContent = msg;
      if (statusBox) statusBox.innerHTML = '';
      return;
    }
    const byKid = {};
    active.forEach(s => {
      const id = s.kidId || s.kid_id || 'family';
      byKid[id] = s;
    });
    const lines = Object.keys(byKid).map(id => {
      const s = byKid[id];
      const kid = (DB.users || []).find(u => u.id === id);
      const name = kid ? (kid.fullName || kid.username) : id;
      return `<li><strong>${name}</strong> — until ${s.endsOn || s.ends_on}${s.freeGrant ? ' (free grant)' : ''}</li>`;
    });
    const msg = `Premium active for <strong>${Object.keys(byKid).length}</strong> child seat(s).`;
    if (summary) summary.innerHTML = msg;
    if (el) el.innerHTML = msg;
    if (statusBox) statusBox.innerHTML = '<ul style="margin:0.4rem 0;padding-left:1.2rem">' + lines.join('') + '</ul>';
  } catch (_) {
    if (summary) summary.textContent = 'Could not load subscriptions. Check your internet connection.';
  }
}
document.querySelector('[data-panel="parent-premium"]')?.addEventListener('click', () => setTimeout(loadParentSubscriptions, 50));
document.querySelector('[data-panel="parent-security"]')?.addEventListener('click', () => setTimeout(loadParentSubscriptions, 50));

document.getElementById('btn-parent-subscribe-premium')?.addEventListener('click', async () => {
  const status = document.getElementById('parent-premium-action-status');
  const token = localStorage.getItem('sevenk_jwt');
  const email = document.getElementById('parent-premium-email')?.value?.trim();
  const kidIds = Array.from(document.querySelectorAll('#parent-premium-kid-checks input:checked')).map(cb => cb.value);
  if (!token) { status.textContent = 'Sign in as parent first.'; return; }
  if (!email || !email.includes('@')) { status.textContent = 'Enter a valid receipt email.'; return; }
  if (!kidIds.length) { status.textContent = 'Select at least one child.'; return; }
  status.textContent = 'Starting Paystack for ' + kidIds.length + ' kid(s) — $' + (kidIds.length * PREMIUM_USD) + '…';
  try {
    const res = await fetch('/api/billing/initialize-multi', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + token },
      body: JSON.stringify({ email, kidIds })
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok) throw new Error(data.error || 'Could not start payment');
    if (data.authorization_url) {
      status.textContent = 'Redirecting to Paystack…';
      window.location.href = data.authorization_url;
      return;
    }
    throw new Error('No payment URL returned');
  } catch (e) {
    status.textContent = e.message || 'Payment failed';
  }
});

// Also wire old subscribe button to open Premium tab
document.getElementById('btn-parent-subscribe')?.addEventListener('click', () => {
  document.querySelector('[data-panel="parent-premium"]')?.click();
});

// Admin free grant – load kids list (names only; unique code internal)
async function loadAdminKidsForPremium() {
  const sel = document.getElementById('admin-free-kid-select');
  if (!sel) return;
  const token = localStorage.getItem('sevenk_jwt');
  if (!token) { sel.innerHTML = '<option value="">Admin login required</option>'; return; }
  try {
    const res = await fetch('/api/admin/kids-for-premium', { headers: { Authorization: 'Bearer ' + token }, cache: 'no-store' });
    const data = await res.json().catch(() => ({}));
    if (!res.ok) throw new Error(data.error || 'Failed to load');
    const kids = data.kids || [];
    sel.innerHTML = '<option value="">— Select a kid —</option>' +
      kids.map(k => '<option value="' + String(k.id).replace(/"/g, '') + '">' +
        String(k.fullName || k.username || 'Kid').replace(/</g, '&lt;') +
        (k.username ? ' (' + String(k.username).replace(/</g, '&lt;') + ')' : '') +
        '</option>').join('');
  } catch (e) {
    sel.innerHTML = '<option value="">Could not load list</option>';
  }
}
document.getElementById('btn-admin-refresh-kids')?.addEventListener('click', loadAdminKidsForPremium);
// Load when admin free-sub panel is shown
(function () {
  const obs = new MutationObserver(() => {
    const panel = document.getElementById('panel-admin-free-sub');
    if (panel && !panel.classList.contains('hidden') && panel.offsetParent !== null) {
      loadAdminKidsForPremium();
    }
  });
  const main = document.querySelector('#screen-admin') || document.body;
  if (main) obs.observe(main, { attributes: true, subtree: true, attributeFilter: ['class'] });
  setTimeout(loadAdminKidsForPremium, 1500);
})();

document.getElementById('btn-admin-grant-free')?.addEventListener('click', async () => {
  const status = document.getElementById('admin-free-status');
  const token = localStorage.getItem('sevenk_jwt');
  const kidId = document.getElementById('admin-free-kid-select')?.value?.trim();
  const kidQuery = document.getElementById('admin-free-kid')?.value?.trim();
  const months = Number(document.getElementById('admin-free-months')?.value) || 12;
  const note = document.getElementById('admin-free-note')?.value?.trim();
  if (!token) { status.textContent = 'Admin login required.'; return; }
  if (!kidId && !kidQuery) { status.textContent = 'Select a kid from the list (or type username/code).'; return; }
  status.textContent = 'Granting…';
  try {
    const res = await fetch('/api/admin/grant-free-subscription', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + token },
      body: JSON.stringify({ kidId: kidId || undefined, kidQuery: kidQuery || undefined, months, note })
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok) throw new Error(data.error || 'Failed');
    status.textContent = data.message || 'Granted.';
  } catch (e) { status.textContent = e.message || 'Failed'; }
});

// Refresh premium when parent dashboard loads
(function () {
  const _rp = window.renderParentDashboard;
  if (typeof _rp === 'function') {
    window.renderParentDashboard = function () {
      _rp.apply(this, arguments);
      setTimeout(loadParentSubscriptions, 250);
    };
  }
})();



// =====================================================
// MUSIC & SKILL TRAINING bulk text catalogues (video-style)
// =====================================================
function ensureMusicSkillStores() {
  if (!DB.musicCatalog) DB.musicCatalog = [];
  if (!DB.skillCatalog) DB.skillCatalog = [];
}

function catalogToText(items, kind) {
  const header = `# 7k Kids ${kind} catalogue
# Format: url | KS | category | title
# One entry per line. Lines starting with # are comments.
# Exported ${new Date().toISOString().slice(0, 10)}

`;
  const body = (items || []).map(it => {
    const url = it.url || '';
    const ks = it.stage || it.ks || 'KS2';
    const cat = it.category || kind;
    const title = it.title || '';
    return `${url} | ${ks} | ${cat} | ${title}`;
  }).join('\n');
  return header + body + '\n';
}

function parseCatalogText(text, defaultCategory) {
  const out = [];
  for (const raw of String(text || '').split(/\r?\n/)) {
    const line = raw.trim();
    if (!line || line.startsWith('#')) continue;
    const parts = line.split('|').map(s => s.trim());
    if (!parts[0]) continue;
    out.push({
      id: 'cat' + Date.now() + '-' + out.length,
      url: parts[0],
      stage: parts[1] || 'KS2',
      category: parts[2] || defaultCategory || 'General',
      title: parts[3] || parts[0]
    });
  }
  return out;
}

function renderAdminMusicList() {
  ensureMusicSkillStores();
  const list = document.getElementById('admin-music-list');
  if (!list) return;
  const items = DB.musicCatalog || [];
  list.innerHTML = items.length
    ? items.slice().reverse().slice(0, 40).map(it =>
        `<div class="report-item"><div class="meta">${it.stage || ''} · ${it.category || 'Music'}</div><strong>${it.title || it.url}</strong><div class="hint">${it.url}</div></div>`
      ).join('')
    : '<p class="hint">No music entries yet. Upload a .txt file.</p>';
}

function renderAdminSkillsList() {
  ensureMusicSkillStores();
  const list = document.getElementById('admin-skills-list');
  if (!list) return;
  const items = DB.skillCatalog || [];
  list.innerHTML = items.length
    ? items.slice().reverse().slice(0, 40).map(it =>
        `<div class="report-item"><div class="meta">${it.stage || ''} · ${it.category || 'Skill'}</div><strong>${it.title || it.url}</strong><div class="hint">${it.url}</div></div>`
      ).join('')
    : '<p class="hint">No skill training entries yet. Upload a .txt file.</p>';
}

document.getElementById('btn-download-music-txt')?.addEventListener('click', () => {
  ensureMusicSkillStores();
  downloadTextFile('7k-kid-music-links.txt', catalogToText(DB.musicCatalog, 'Music'));
  const st = document.getElementById('music-import-status');
  if (st) st.textContent = `Downloaded ${(DB.musicCatalog || []).length} music entries.`;
});

document.getElementById('music-file-input')?.addEventListener('change', async (e) => {
  const file = e.target.files && e.target.files[0];
  e.target.value = '';
  if (!file) return;
  const st = document.getElementById('music-import-status');
  try {
    const text = await file.text();
    const parsed = parseCatalogText(text, 'Music');
    if (!parsed.length) {
      if (st) st.textContent = 'No valid lines found. Use: url | KS | category | title';
      return;
    }
    const ok = confirm(`Replace Music catalogue with ${parsed.length} entries from this file?`);
    if (!ok) return;
    DB.musicCatalog = parsed;
    saveData(DB);
    renderAdminMusicList();
    if (st) st.textContent = `Reloaded ${parsed.length} music entries.`;
  } catch (err) {
    console.warn(err);
    if (st) st.textContent = 'Could not read file.';
  }
});

document.getElementById('btn-download-skills-txt')?.addEventListener('click', () => {
  ensureMusicSkillStores();
  downloadTextFile('7k-kid-skills-links.txt', catalogToText(DB.skillCatalog, 'Skill'));
  const st = document.getElementById('skills-import-status');
  if (st) st.textContent = `Downloaded ${(DB.skillCatalog || []).length} skill entries.`;
});

document.getElementById('skills-file-input')?.addEventListener('change', async (e) => {
  const file = e.target.files && e.target.files[0];
  e.target.value = '';
  if (!file) return;
  const st = document.getElementById('skills-import-status');
  try {
    const text = await file.text();
    const parsed = parseCatalogText(text, 'Skill');
    if (!parsed.length) {
      if (st) st.textContent = 'No valid lines found. Use: url | KS | category | title';
      return;
    }
    const ok = confirm(`Replace Skill Training catalogue with ${parsed.length} entries from this file?`);
    if (!ok) return;
    DB.skillCatalog = parsed;
    saveData(DB);
    renderAdminSkillsList();
    if (st) st.textContent = `Reloaded ${parsed.length} skill entries.`;
  } catch (err) {
    console.warn(err);
    if (st) st.textContent = 'Could not read file.';
  }
});

// Refresh lists when admin opens Music & Skills panel
document.querySelectorAll('.dash-tab[data-panel="admin-music-skills"]').forEach(tab => {
  tab.addEventListener('click', () => {
    renderAdminMusicList();
    renderAdminSkillsList();
  });
});


// =====================================================
// UPGRADE v3.10: Avatars, achievements, family tree, Paystack multi-seat
// =====================================================
(function upgradeKidProfileAndFamily() {
  const AVATAR_PRESETS = ['🧒', '👧', '👦', '🧑', '👩', '👨', '🦸', '🦸‍♀️', '🧙', '🐱', '🐶', '🦁', '🐸', '🐼', '🦊', '⭐'];

  function renderAvatarPicker() {
    const host = document.getElementById('avatar-picker');
    if (!host) return;
    const user = DB.currentUser;
    const current = user && user.avatarPreset ? user.avatarPreset : '';
    host.innerHTML = AVATAR_PRESETS.map(em =>
      `<button type="button" class="avatar-choice${current === em ? ' selected' : ''}" data-avatar="${em}" title="Choose avatar">${em}</button>`
    ).join('');
    host.querySelectorAll('.avatar-choice').forEach(btn => {
      btn.addEventListener('click', () => {
        const u = DB.users.find(x => x.id === DB.currentUser.id);
        if (!u) return;
        u.avatarPreset = btn.dataset.avatar;
        // emoji data-URL-ish display: use SVG text for img src alternative
        u.avatar = emojiDataUrl(btn.dataset.avatar);
        DB.currentUser = u;
        saveData(DB);
        renderKidProfile();
        renderAvatarPicker();
      });
    });
  }

  function emojiDataUrl(emoji) {
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="128" height="128"><rect width="128" height="128" rx="64" fill="#e0f2fe"/><text x="64" y="84" font-size="72" text-anchor="middle">${emoji}</text></svg>`;
    return 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg);
  }

  const _origRenderKidProfile = typeof renderKidProfile === 'function' ? renderKidProfile : null;
  window.renderKidProfile = function () {
    if (_origRenderKidProfile) _origRenderKidProfile();
    const user = DB.currentUser;
    if (!user) return;
    const avatar = document.getElementById('profile-avatar');
    if (avatar && user.avatar) avatar.src = user.avatar;
    else if (avatar && user.avatarPreset) avatar.src = emojiDataUrl(user.avatarPreset);

    // Quiz prizes
    const prizesEl = document.getElementById('profile-quiz-prizes');
    const prizeList = document.getElementById('profile-prize-list');
    const arena = (DB.arenaResults || DB.quizArenaResults || []).filter(r => r.kidId === user.id || r.userId === user.id);
    const prizes = arena.map(r => r.prize || (r.rank === 1 ? 'Champion' : r.rank ? ('Rank #' + r.rank) : null)).filter(Boolean);
    // also from competition history
    const comps = (DB.competitionHistory || []).filter(c => c.kidId === user.id || c.userId === user.id);
    comps.forEach(c => { if (c.prize) prizes.push(c.prize); });
    // exam awards
    (DB.examAttempts || []).filter(a => a.userId === user.id || a.kidId === user.id).forEach(a => {
      if (a.award && a.award !== 'Keep Practising') prizes.push('Exam: ' + a.award + (a.subject ? ' (' + a.subject + ')' : ''));
    });
    if (prizesEl) prizesEl.textContent = prizes.length ? (prizes.length + ' prize(s)') : 'No prizes yet';
    if (prizeList) {
      const unique = [...new Set(prizes)].slice(0, 12);
      prizeList.innerHTML = unique.length
        ? unique.map(p => `<div class="report-item"><strong>🏆 ${p}</strong></div>`).join('')
        : '<p class="hint">Win Quiz Arena matches to collect prizes here.</p>';
    }

    // Exam practice stats
    const examEl = document.getElementById('profile-exam-stats');
    const attempts = (DB.examAttempts || DB.examResults || []).filter(a => a.kidId === user.id || a.userId === user.id);
    const completed = attempts.length;
    const totalQ = attempts.reduce((s, a) => s + (a.total || a.questionCount || (a.answers && a.answers.length) || 0), 0);
    const avg = completed ? Math.round(attempts.reduce((s, a) => s + (a.pct || a.percent || 0), 0) / completed) : 0;
    if (examEl) {
      examEl.textContent = completed
        ? `${completed} exam(s) · ${totalQ} questions · avg ${avg}%`
        : 'No exams completed yet';
    }
    renderAvatarPicker();
  };

  // Family tree on parent page
  function renderFamilyTree() {
    const host = document.getElementById('parent-family-tree');
    if (!host) return;
    const parent = DB.currentUser;
    if (!parent || parent.role !== 'parent') {
      host.innerHTML = '';
      return;
    }
    const linked = (parent.linkedKids || []).map(String);
    const kids = (DB.users || []).filter(u => u.role === 'kid' && linked.includes(String(u.id)));
    if (!kids.length) {
      host.innerHTML = '<p class="hint">Link a child with their unique code to build your family tree.</p>';
      return;
    }
    // Co-parents: other parents who share at least one of your kids
    const coParents = (DB.users || []).filter(u => {
      if (u.role !== 'parent' || String(u.id) === String(parent.id)) return false;
      const theirs = (u.linkedKids || []).map(String);
      return kids.some(k => theirs.includes(String(k.id)));
    });
    let html = '';
    if (coParents.length) {
      html += '<p class="hint" style="margin:0 0 0.6rem">Shared family — other parents/guardians linked through the same children:</p>';
      html += '<div class="family-tree-row" style="margin-bottom:0.75rem;flex-wrap:wrap;justify-content:center;gap:0.5rem">';
      html += '<div class="family-node parent"><div class="role">You</div><strong>' +
        String(parent.fullName || parent.username || 'You').replace(/</g, '') + '</strong></div>';
      coParents.forEach(g => {
        html += '<div class="family-node parent" style="border-color:#a78bfa"><div class="role">Co-parent / Guardian</div><strong>' +
          String(g.fullName || g.username || 'Parent').replace(/</g, '') + '</strong></div>';
      });
      html += '</div><div class="family-connector"></div>';
    }
    // Each child as a branch; show all guardians on that branch
    const blocks = kids.map(kid => {
      const guardians = (DB.users || []).filter(u =>
        u.role === 'parent' && Array.isArray(u.linkedKids) && u.linkedKids.map(String).includes(String(kid.id))
      );
      const gNodes = guardians.map(g =>
        '<div class="family-node parent' + (String(g.id) === String(parent.id) ? '' : '" style="border-color:#a78bfa') +
        '"><div class="role">' + (String(g.id) === String(parent.id) ? 'You' : 'Parent branch') +
        '</div><strong>' + String(g.fullName || g.username || 'Parent').replace(/</g, '') + '</strong></div>'
      ).join('');
      return (
        '<div style="width:100%;display:flex;flex-direction:column;align-items:center;margin-bottom:1rem">' +
          '<div class="family-tree-row" style="flex-wrap:wrap;justify-content:center;gap:0.45rem">' +
            (gNodes || '<div class="family-node parent"><div class="role">Parent</div><strong>You</strong></div>') +
          '</div>' +
          '<div class="family-connector"></div>' +
          '<div class="family-node kid"><div class="role">Child (shared link)</div><strong>' +
            String(kid.fullName || 'Kid').replace(/</g, '') + '</strong><div class="hint">' +
            String(kid.uniqueCode || '') + '</div></div>' +
        '</div>'
      );
    }).join('');
    host.innerHTML = html + blocks;
  }

  // Hook parent dashboard render
  const _origParent = typeof renderParentDashboard === 'function' ? renderParentDashboard : null;
  if (_origParent) {
    window.renderParentDashboard = function () {
      _origParent();
      try { renderFamilyTree(); } catch (e) { console.warn(e); }
    };
  }
  document.querySelectorAll('.dash-tab').forEach(tab => {
    tab.addEventListener('click', () => {
      if (tab.dataset.panel === 'kids' || tab.dataset.panel === 'overview' || tab.dataset.panel === 'link') {
        setTimeout(renderFamilyTree, 50);
      }
      if (tab.dataset.panel === 'profile') setTimeout(() => renderKidProfile(), 30);
    });
  });
  setTimeout(() => { try { renderFamilyTree(); } catch (_) {} }, 1200);
})();

// Paystack: multi-kid sequential checkout using live API via server
(function upgradePaystackMultiSeat() {
  async function startPremiumForKids(kidIds, email) {
    const status = document.getElementById('parent-premium-action-status') || document.getElementById('paywall-status');
    const token = localStorage.getItem('sevenk_jwt');
    if (!token) {
      if (status) status.textContent = 'Please log in again.';
      return;
    }
    if (!email || !String(email).includes('@')) {
      if (status) status.textContent = 'Enter a valid email for the Paystack receipt.';
      return;
    }
    const ids = (kidIds || []).filter(Boolean);
    if (!ids.length) {
      if (status) status.textContent = 'Select at least one child.';
      return;
    }
    // Pay for first selected seat; after return, parent can pay remaining
    const kidId = ids[0];
    if (status) status.textContent = ids.length > 1
      ? `Starting Paystack for 1 of ${ids.length} seats…`
      : 'Starting Paystack checkout…';
    try {
      const res = await fetch('/api/billing/initialize', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + token },
        body: JSON.stringify({ email, kidId, callbackUrl: location.origin + location.pathname + '?billing=return' })
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        const msg = data.error || 'Could not start payment.';
        if (status) status.textContent = msg;
        if (typeof showSubscriptionPaymentFallback === 'function') showSubscriptionPaymentFallback(msg);
        if (data.bankFallback && typeof showAltPaymentPanel === 'function') showAltPaymentPanel(true);
        return;
      }
      if (data.authorization_url) {
        // remember remaining seats
        try {
          sessionStorage.setItem('7k_pending_premium_kids', JSON.stringify(ids.slice(1)));
          sessionStorage.setItem('7k_premium_email', email);
        } catch (_) {}
        if (status) status.textContent = 'Redirecting to Paystack…';
        window.location.href = data.authorization_url;
        return;
      }
      if (status) status.textContent = 'No authorization URL from Paystack. Check live keys on the server.';
      if (typeof showSubscriptionPaymentFallback === 'function') showSubscriptionPaymentFallback(status.textContent);
    } catch (e) {
      if (status) status.textContent = 'Network error starting payment.';
      if (typeof showSubscriptionPaymentFallback === 'function') showSubscriptionPaymentFallback(status.textContent);
    }
  }

  // Replace premium button handler with robust version
  const btn = document.getElementById('btn-parent-subscribe-premium');
  if (btn) {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      e.stopImmediatePropagation();
      const email = (document.getElementById('parent-premium-email')?.value || DB.currentUser?.email || '').trim();
      const checks = [...document.querySelectorAll('#parent-premium-kid-checks input[type=checkbox]:checked')];
      let kidIds = checks.map(c => c.value || c.dataset.kidId).filter(Boolean);
      if (!kidIds.length) {
        // fallback: all linked kids
        kidIds = (DB.currentUser?.linkedKids || []).slice();
      }
      startPremiumForKids(kidIds, email);
    }, true);
  }

  // After successful verify, if more seats pending, prompt
  const _prevReturn = window.__billingReturnHandled;
  window.addEventListener('load', () => {
    try {
      const params = new URLSearchParams(location.search);
      if (!(params.get('reference') || params.get('trxref'))) return;
      setTimeout(() => {
        const pending = JSON.parse(sessionStorage.getItem('7k_pending_premium_kids') || '[]');
        const email = sessionStorage.getItem('7k_premium_email') || '';
        if (pending && pending.length) {
          const go = confirm(`Payment recorded. ${pending.length} more seat(s) remaining. Pay next seat now?`);
          if (go) startPremiumForKids(pending, email);
          else sessionStorage.removeItem('7k_pending_premium_kids');
        }
      }, 1500);
    } catch (_) {}
  });
})();

// Ensure exam attempts are stored when exams finish (for profile stats)
(function ensureExamAttemptLogging() {
  const orig = window._examFinishHook;
  // patch if submit exam sets something - soft hook via Mutation not needed
  const store = (payload) => {
    try {
      DB.examAttempts = DB.examAttempts || [];
      DB.examAttempts.push({
        id: 'ea' + Date.now(),
        kidId: DB.currentUser?.id,
        userId: DB.currentUser?.id,
        ...payload,
        at: new Date().toISOString()
      });
      // keep last 100
      if (DB.examAttempts.length > 100) DB.examAttempts = DB.examAttempts.slice(-100);
      saveData(DB);
    } catch (_) {}
  };
  window.recordExamAttempt = store;
})();

// =====================================================
// UPGRADE: Drawing / Music / Skills video players + Math board
// =====================================================
(function restoreMediaPlayersAndMathBoard() {
  function ytIdFromUrl(url) {
    if (!url) return '';
    const s = String(url).trim();
    if (/^[\w-]{11}$/.test(s)) return s;
    const m = s.match(/(?:v=|youtu\.be\/|embed\/|shorts\/)([\w-]{11})/);
    if (m) return m[1];
    if (s.includes('youtube.com/@') || s.includes('/channel/') || s.includes('/c/')) return '';
    return '';
  }

  function isChannelEntry(item) {
    if (!item) return true;
    if (item.resourceType === 'channel') return true;
    const id = item.youtubeId || ytIdFromUrl(item.url);
    return !id || String(id).startsWith('@') || String(id).length !== 11;
  }

  const DEFAULT_DRAW_VIDEOS = [
    { id: 'draw-v1', title: 'How to Draw a Cute Cat', youtubeId: 'iqSlzsZ_x5g', url: 'https://www.youtube.com/watch?v=iqSlzsZ_x5g', category: 'Drawing', resourceType: 'video' },
    { id: 'draw-v2', title: 'How to Draw a House', youtubeId: 'SAo5qN8R0_8', url: 'https://www.youtube.com/watch?v=SAo5qN8R0_8', category: 'Drawing', resourceType: 'video' },
    { id: 'draw-v3', title: 'How to Draw a Cartoon Face', youtubeId: 'HR8kPxqXBxw', url: 'https://www.youtube.com/watch?v=HR8kPxqXBxw', category: 'Drawing', resourceType: 'video' },
    { id: 'draw-v4', title: 'Art for Kids Hub – Easy Drawing', youtubeId: 'IOYyCHGWJq4', url: 'https://www.youtube.com/watch?v=IOYyCHGWJq4', category: 'Drawing', resourceType: 'video' }
  ];

  const DEFAULT_MUSIC_VIDEOS = [
    { id: 'mus-v1', stage: 'KS1', category: 'Music', title: 'ABC Song – Super Simple', youtubeId: 'RRmERRp5WU8', url: 'https://www.youtube.com/watch?v=RRmERRp5WU8', resourceType: 'video' },
    { id: 'mus-v2', stage: 'KS1', category: 'Music', title: 'Counting Songs for Kids', youtubeId: '85M1yxIcNlg', url: 'https://www.youtube.com/watch?v=85M1yxIcNlg', resourceType: 'video' },
    { id: 'mus-v3', stage: 'KS1', category: 'Music', title: 'If You’re Happy and You Know It', youtubeId: '71hqRT9U0wg', url: 'https://www.youtube.com/watch?v=71hqRT9U0wg', resourceType: 'video' },
    { id: 'mus-v4', stage: 'KS2', category: 'Music', title: 'Days of the Week Song', youtubeId: 'mXMofxtDPUQ', url: 'https://www.youtube.com/watch?v=mXMofxtDPUQ', resourceType: 'video' },
    { id: 'mus-c1', stage: 'KS1', category: 'Music', title: 'Super Simple Songs (channel)', youtubeId: '@SuperSimpleSongs', url: 'https://www.youtube.com/@SuperSimpleSongs', resourceType: 'channel' },
    { id: 'mus-c2', stage: 'KS1', category: 'Music', title: 'Jack Hartmann Kids Music (channel)', youtubeId: '@JackHartmann', url: 'https://www.youtube.com/@JackHartmann', resourceType: 'channel' }
  ];

  const DEFAULT_SKILL_VIDEOS = [
    { id: 'sk-v1', stage: 'KS2', category: 'Skill - Coding', title: 'What is Coding? For Kids', youtubeId: 'cXsY3VlX0pQ', url: 'https://www.youtube.com/watch?v=cXsY3VlX0pQ', resourceType: 'video' },
    { id: 'sk-v2', stage: 'KS1', category: 'Skill - Craft', title: 'Easy Paper Craft for Kids', youtubeId: 'kE23_MndvQU', url: 'https://www.youtube.com/watch?v=kE23_MndvQU', resourceType: 'video' },
    { id: 'sk-v3', stage: 'KS2', category: 'Skill - Science', title: 'Simple Science Experiment', youtubeId: 'Kmoyoy1kKZY', url: 'https://www.youtube.com/watch?v=Kmoyoy1kKZY', resourceType: 'video' },
    { id: 'sk-v4', stage: 'KS1', category: 'Skill - Cooking', title: 'Kids Kitchen Safety Basics', youtubeId: 'VF-5tC0k7nE', url: 'https://www.youtube.com/watch?v=VF-5tC0k7nE', resourceType: 'video' }
  ];

  function ensureCatalogSeeds() {
    if (typeof ensureMusicSkillStores === 'function') ensureMusicSkillStores();
    DB.musicCatalog = DB.musicCatalog || [];
    DB.skillCatalog = DB.skillCatalog || [];
    DB.drawVideoCatalog = DB.drawVideoCatalog || [];
    if (!DB.musicCatalog.length) DB.musicCatalog = DEFAULT_MUSIC_VIDEOS.map((x) => ({ ...x }));
    if (!DB.skillCatalog.length) DB.skillCatalog = DEFAULT_SKILL_VIDEOS.map((x) => ({ ...x }));
    if (!DB.drawVideoCatalog.length) DB.drawVideoCatalog = DEFAULT_DRAW_VIDEOS.map((x) => ({ ...x }));
    // Merge any admin-imported items that only have url
    (DB.musicCatalog || []).forEach((it) => {
      if (!it.youtubeId && it.url) it.youtubeId = ytIdFromUrl(it.url) || it.youtubeId;
      if (!it.resourceType) it.resourceType = isChannelEntry(it) ? 'channel' : 'video';
    });
    (DB.skillCatalog || []).forEach((it) => {
      if (!it.youtubeId && it.url) it.youtubeId = ytIdFromUrl(it.url) || it.youtubeId;
      if (!it.resourceType) it.resourceType = isChannelEntry(it) ? 'channel' : 'video';
    });
  }

  function fillSelect(selectId, items, emptyLabel) {
    const sel = document.getElementById(selectId);
    if (!sel) return;
    const cur = sel.value;
    sel.innerHTML =
      `<option value="">${emptyLabel || '— Select —'}</option>` +
      (items || [])
        .map((it, i) => {
          const kind = isChannelEntry(it) ? 'Channel' : 'Video';
          const val = it.id || it.youtubeId || String(i);
          const title = it.title || it.url || 'Item';
          return `<option value="${String(val).replace(/"/g, '&quot;')}" data-idx="${i}">${title} — ${kind}</option>`;
        })
        .join('');
    if (cur) sel.value = cur;
  }

  function findCatalogItem(list, value) {
    if (!list || !value) return null;
    return (
      list.find((it) => it.id === value || it.youtubeId === value) ||
      list[Number(value)] ||
      null
    );
  }

  function playInIframe(iframeId, placeholderId, videoId) {
    const iframe = document.getElementById(iframeId);
    const ph = document.getElementById(placeholderId);
    if (!iframe || !videoId || String(videoId).length !== 11) {
      stopIframe(iframeId, placeholderId);
      return false;
    }
    const origin = encodeURIComponent(location.origin || '');
    iframe.src =
      'https://www.youtube-nocookie.com/embed/' +
      encodeURIComponent(videoId) +
      '?rel=0&playsinline=1&modestbranding=1&controls=1&fs=1&autoplay=1&enablejsapi=1' +
      (origin ? '&origin=' + origin : '');
    iframe.style.display = 'block';
    if (ph) ph.style.display = 'none';
    return true;
  }

  function stopIframe(iframeId, placeholderId) {
    const iframe = document.getElementById(iframeId);
    const ph = document.getElementById(placeholderId);
    if (iframe) {
      try {
        iframe.contentWindow?.postMessage('{"event":"command","func":"pauseVideo","args":""}', '*');
      } catch (_) {}
      iframe.removeAttribute('src');
      iframe.style.display = 'none';
    }
    if (ph) ph.style.display = 'flex';
  }

  function wireCatalogPlayer(opts) {
    const { selectId, playBtn, stopBtn, iframeId, placeholderId, titleId, externalId, getList } = opts;
    const play = () => {
      ensureCatalogSeeds();
      const sel = document.getElementById(selectId);
      const list = getList();
      const item = findCatalogItem(list, sel && sel.value);
      const titleEl = document.getElementById(titleId);
      const ext = document.getElementById(externalId);
      if (!item) {
        if (titleEl) titleEl.textContent = 'Select an item first.';
        return;
      }
      if (titleEl) titleEl.textContent = item.title || '';
      if (isChannelEntry(item)) {
        stopIframe(iframeId, placeholderId);
        if (ext) {
          ext.href = item.url || ('https://www.youtube.com/' + (item.youtubeId || ''));
          ext.style.display = 'inline-block';
        }
        if (titleEl) titleEl.textContent = (item.title || '') + ' — open the channel on YouTube (adult supervision).';
        return;
      }
      if (ext) ext.style.display = 'none';
      const id = item.youtubeId || ytIdFromUrl(item.url);
      if (!playInIframe(iframeId, placeholderId, id)) {
        if (titleEl) titleEl.textContent = 'Could not play this item. Try another video.';
      }
    };
    document.getElementById(playBtn)?.addEventListener('click', play);
    document.getElementById(stopBtn)?.addEventListener('click', () => {
      stopIframe(iframeId, placeholderId);
      const ext = document.getElementById(externalId);
      if (ext) ext.style.display = 'none';
    });
  }

  function refreshMediaSelects() {
    ensureCatalogSeeds();
    fillSelect('draw-video-select', DB.drawVideoCatalog, '— Select a drawing video —');
    fillSelect('music-video-select', DB.musicCatalog, '— Select music —');
    fillSelect('skills-video-select', DB.skillCatalog, '— Select a skill video —');
  }

  wireCatalogPlayer({
    selectId: 'draw-video-select',
    playBtn: 'btn-draw-video-play',
    stopBtn: 'btn-draw-video-stop',
    iframeId: 'draw-youtube-player',
    placeholderId: 'draw-video-placeholder',
    titleId: null,
    externalId: null,
    getList: () => DB.drawVideoCatalog || []
  });
  wireCatalogPlayer({
    selectId: 'music-video-select',
    playBtn: 'btn-music-video-play',
    stopBtn: 'btn-music-video-stop',
    iframeId: 'music-youtube-player',
    placeholderId: 'music-video-placeholder',
    titleId: 'music-video-title',
    externalId: 'music-open-external',
    getList: () => DB.musicCatalog || []
  });
  wireCatalogPlayer({
    selectId: 'skills-video-select',
    playBtn: 'btn-skills-video-play',
    stopBtn: 'btn-skills-video-stop',
    iframeId: 'skills-youtube-player',
    placeholderId: 'skills-video-placeholder',
    titleId: 'skills-video-title',
    externalId: 'skills-open-external',
    getList: () => DB.skillCatalog || []
  });

  document.querySelectorAll('.dash-tab[data-panel="music"], .dash-tab[data-panel="skills"], .dash-tab[data-panel="draw"], .dash-tab[data-panel="math-board"]').forEach((tab) => {
    tab.addEventListener('click', () => {
      refreshMediaSelects();
      if (tab.getAttribute('data-panel') === 'math-board') initMathBoard();
    });
  });

  // Seed once at load
  try {
    ensureCatalogSeeds();
    if (typeof saveData === 'function') saveData(DB);
    refreshMediaSelects();
  } catch (_) {}

  // ——— Math handwriting board ———
  let mathBoardReady = false;
  let mathDrawing = false;

  function initMathBoard() {
    const canvas = document.getElementById('math-board-canvas');
    if (!canvas || mathBoardReady) return;
    const ctx = canvas.getContext('2d');
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.strokeStyle = '#0f172a';
    ctx.lineWidth = Number(document.getElementById('math-pen-size')?.value || 6);

    function pos(e) {
      const r = canvas.getBoundingClientRect();
      const t = e.touches ? e.touches[0] : e;
      return {
        x: ((t.clientX - r.left) / r.width) * canvas.width,
        y: ((t.clientY - r.top) / r.height) * canvas.height
      };
    }
    function start(e) {
      e.preventDefault();
      mathDrawing = true;
      const p = pos(e);
      ctx.beginPath();
      ctx.moveTo(p.x, p.y);
    }
    function move(e) {
      if (!mathDrawing) return;
      e.preventDefault();
      const p = pos(e);
      ctx.lineWidth = Number(document.getElementById('math-pen-size')?.value || 6);
      ctx.lineTo(p.x, p.y);
      ctx.stroke();
    }
    function end() {
      mathDrawing = false;
    }
    canvas.addEventListener('mousedown', start);
    canvas.addEventListener('mousemove', move);
    canvas.addEventListener('mouseup', end);
    canvas.addEventListener('mouseleave', end);
    canvas.addEventListener('touchstart', start, { passive: false });
    canvas.addEventListener('touchmove', move, { passive: false });
    canvas.addEventListener('touchend', end);
    mathBoardReady = true;
  }

  document.getElementById('btn-math-clear')?.addEventListener('click', () => {
    const canvas = document.getElementById('math-board-canvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    const input = document.getElementById('math-equation-input');
    if (input) input.value = '';
    const box = document.getElementById('math-solve-result');
    if (box) box.style.display = 'none';
  });

  function normalizeMathText(raw) {
    let s = String(raw || '')
      .replace(/\s+/g, '')
      .replace(/[×xX]/g, '*')
      .replace(/[÷]/g, '/')
      .replace(/[−–—]/g, '-')
      .replace(/,/g, '')
      .replace(/[^0-9+\-*/=().a-zA-Z]/g, '');
    // common OCR confusions
    s = s.replace(/[Oo]/g, '0').replace(/[Il|]/g, '1').replace(/S/g, '5');
    return s;
  }

  function solveEquation(raw) {
    const s = normalizeMathText(raw);
    if (!s) return { ok: false, error: 'No equation text. Write or type an equation with = .' };
    if (!s.includes('=')) return { ok: false, error: 'Please include an equals sign (=) in the equation.' };

    const parts = s.split('=');
    if (parts.length !== 2) return { ok: false, error: 'Use exactly one equals sign.' };
    let left = parts[0];
    let right = parts[1];

    // Case: expression =   (find value of left)
    if (right === '') {
      try {
        if (!/^[-0-9+*/().]+$/.test(left)) throw new Error('unsupported');
        // eslint-disable-next-line no-new-func
        const val = Function('"use strict"; return (' + left + ')')();
        if (typeof val !== 'number' || !isFinite(val)) throw new Error('bad');
        return { ok: true, answer: String(val), steps: left + ' = ' + val };
      } catch (_) {
        return { ok: false, error: 'Could not evaluate the left side. Try simpler numbers, e.g. 12+5=' };
      }
    }

    // Case: linear in x  e.g. 2x+3=11 or x/2=4
    if (/[a-zA-Z]/.test(left + right)) {
      const variable = (left + right).match(/[a-zA-Z]/)?.[0] || 'x';
      // Only support forms: ax+b=c , ax-b=c , x+b=c , ax=c
      const eq = left + '=' + right;
      const m = eq.match(
        new RegExp(
          '^([+-]?\\d*)\\' + variable + '([+-]\\d+)?=([+-]?\\d+(?:\\.\\d+)?)$'
        )
      );
      if (m) {
        let a = m[1];
        if (a === '' || a === '+') a = '1';
        if (a === '-') a = '-1';
        const b = m[2] ? Number(m[2]) : 0;
        const c = Number(m[3]);
        const A = Number(a);
        if (!A) return { ok: false, error: 'Coefficient of ' + variable + ' cannot be zero.' };
        const x = (c - b) / A;
        return {
          ok: true,
          answer: variable + ' = ' + x,
          steps: `Solve ${left} = ${right} → ${variable} = (${c} − (${b})) / ${A} = ${x}`
        };
      }
      return {
        ok: false,
        error: 'Supported algebra: forms like 2x+3=11 or x-4=9. Or use pure numbers: 8+7='
      };
    }

    // Case: a = b  (check equality) or move all to one side
    try {
      if (!/^[-0-9+*/().]+$/.test(left) || !/^[-0-9+*/().]+$/.test(right)) {
        throw new Error('unsupported');
      }
      // eslint-disable-next-line no-new-func
      const L = Function('"use strict"; return (' + left + ')')();
      // eslint-disable-next-line no-new-func
      const R = Function('"use strict"; return (' + right + ')')();
      if (typeof L !== 'number' || typeof R !== 'number' || !isFinite(L) || !isFinite(R)) {
        throw new Error('bad');
      }
      const equal = Math.abs(L - R) < 1e-9;
      return {
        ok: true,
        answer: equal ? 'True (both sides equal ' + L + ')' : 'False (' + L + ' ≠ ' + R + ')',
        steps: left + ' = ' + L + ' · ' + right + ' = ' + R
      };
    } catch (_) {
      return { ok: false, error: 'Could not solve. Try 12+5= or 3*4= or 2x+1=9' };
    }
  }

  document.getElementById('btn-math-solve')?.addEventListener('click', () => {
    const input = document.getElementById('math-equation-input');
    const result = solveEquation(input && input.value);
    const box = document.getElementById('math-solve-result');
    const ans = document.getElementById('math-solve-answer');
    const steps = document.getElementById('math-solve-steps');
    if (!box || !ans) return;
    box.style.display = 'block';
    if (result.ok) {
      ans.textContent = result.answer;
      if (steps) steps.textContent = result.steps || '';
      box.style.background = 'linear-gradient(180deg,#ECFDF5,#D1FAE5)';
      box.style.borderColor = '#6EE7B7';
    } else {
      ans.textContent = result.error || 'Could not solve';
      if (steps) steps.textContent = '';
      box.style.background = 'linear-gradient(180deg,#FEF2F2,#FEE2E2)';
      box.style.borderColor = '#FECACA';
    }
  });

  async function loadTesseract() {
    if (window.Tesseract) return window.Tesseract;
    return new Promise((resolve, reject) => {
      const s = document.createElement('script');
      s.src = 'https://cdn.jsdelivr.net/npm/tesseract.js@5/dist/tesseract.min.js';
      s.onload = () => resolve(window.Tesseract);
      s.onerror = () => reject(new Error('OCR library failed to load (offline?)'));
      document.head.appendChild(s);
    });
  }

  document.getElementById('btn-math-recognize')?.addEventListener('click', async () => {
    const canvas = document.getElementById('math-board-canvas');
    const input = document.getElementById('math-equation-input');
    const ans = document.getElementById('math-solve-answer');
    const box = document.getElementById('math-solve-result');
    if (!canvas) return;
    if (box) box.style.display = 'block';
    if (ans) ans.textContent = 'Reading handwriting…';
    try {
      const Tesseract = await loadTesseract();
      const result = await Tesseract.recognize(canvas, 'eng', {
        tessedit_char_whitelist: '0123456789+-*/=().xX×÷'
      });
      let text = (result?.data?.text || '').replace(/\n/g, ' ').trim();
      text = text.replace(/[×]/g, '*').replace(/[÷]/g, '/');
      if (input) input.value = text || input.value;
      if (ans) ans.textContent = text ? ('Recognized: ' + text + ' — press Solve equation') : 'Could not read clear digits. Please type the equation.';
    } catch (e) {
      if (ans) ans.textContent = 'Recognition unavailable. Type the equation in the box, then press Solve.';
      console.warn(e);
    }
  });
})();

// =====================================================
// BOOKS PANEL (replaces Learn) + Public Speaking Studio
// =====================================================
(function booksPanelAndSpeaking() {
  const PAGE_CHARS = 900;
  let currentBookId = null;
  let currentPage = 0;
  let pages = [];
  let selectedWord = '';
  let mediaRecorder = null;
  let recordedChunks = [];
  let recordedBlob = null;
  let recordStartTs = 0;
  let audioContext = null;
  let analyserNode = null;
  let volumeSamples = [];
  let speechRecognitionResult = '';

  function ensureKidLexicon() {
    const u = DB.currentUser;
    if (!u) return [];
    u.lexicon = u.lexicon || [];
    return u.lexicon;
  }

  function bookPages(text) {
    const t = String(text || '').trim();
    if (!t) return ['(This book has no text yet.)'];
    const out = [];
    let i = 0;
    while (i < t.length) {
      let end = Math.min(i + PAGE_CHARS, t.length);
      if (end < t.length) {
        const slice = t.slice(i, end);
        const breakAt = Math.max(slice.lastIndexOf('\n\n'), slice.lastIndexOf('. '), slice.lastIndexOf('? '), slice.lastIndexOf('! '));
        if (breakAt > PAGE_CHARS * 0.4) end = i + breakAt + 1;
      }
      out.push(t.slice(i, end).trim());
      i = end;
    }
    return out.length ? out : [t];
  }

  function wrapWords(text) {
    return String(text || '')
      .split(/(\s+)/)
      .map((tok) => {
        if (/^\s+$/.test(tok)) return tok;
        const clean = tok.replace(/[^\p{L}\p{N}'-]/gu, '');
        if (!clean) return tok;
        return `<span class="book-word" data-word="${clean.replace(/"/g, '&quot;')}">${tok}</span>`;
      })
      .join('');
  }

  function showBooksView(name) {
    document.querySelectorAll('.books-view').forEach((el) => {
      el.classList.add('hidden');
      el.style.display = '';
    });
    const target = document.getElementById('books-view-' + name);
    if (target) {
      target.classList.remove('hidden');
      target.style.display = '';
    }
    document.querySelectorAll('.books-subtab').forEach((btn) => {
      const active = btn.getAttribute('data-books-view') === name;
      btn.classList.toggle('active', active);
      btn.classList.toggle('btn-primary', active);
      btn.classList.toggle('btn-secondary', !active);
    });
    if (name === 'shelf') renderBooksShelf();
    if (name === 'lexicon') renderLexicon();
    if (name === 'comprehension') fillCompBookSelect();
    if (name === 'reader' && currentBookId) renderReaderPage();
  }

  document.querySelectorAll('.books-subtab').forEach((btn) => {
    btn.addEventListener('click', () => showBooksView(btn.getAttribute('data-books-view')));
  });

  function renderBooksShelf() {
    const grid = document.getElementById('books-shelf-grid');
    const subSel = document.getElementById('books-filter-subject');
    const stageSel = document.getElementById('books-filter-stage');
    if (!grid) return;
    let books = DB.books || [];
    const subjects = [...new Set(books.map((b) => b.subject || b.category || 'Story').filter(Boolean))].sort();
    if (subSel && subSel.options.length <= 1) {
      subjects.forEach((s) => {
        const o = document.createElement('option');
        o.value = s;
        o.textContent = s;
        subSel.appendChild(o);
      });
    }
    const sub = subSel?.value || '';
    const stage = stageSel?.value || '';
    if (sub) books = books.filter((b) => (b.subject || b.category) === sub);
    if (stage) books = books.filter((b) => (b.year || b.stage || '') === stage);

    if (!books.length) {
      grid.innerHTML = '<p class="hint">No books yet. Ask an admin to upload books in <strong>Library Books</strong>.</p>';
      return;
    }
    grid.innerHTML = books
      .map((b) => {
        const cover = b.cover || (b.images && b.images[0] && (b.images[0].src || b.images[0])) || '';
        const qCount = (b.quiz || b.comprehension || []).length;
        return `<div class="activity-card" style="cursor:pointer;background:linear-gradient(160deg,#fff 0%,#FFF7ED 100%);border:2px solid #FDBA74" data-open-book="${b.id}">
          ${cover ? `<div style="height:110px;border-radius:12px;overflow:hidden;margin-bottom:0.5rem;background:#fed7aa"><img src="${cover}" alt="" style="width:100%;height:100%;object-fit:cover" /></div>` : `<div style="height:72px;border-radius:12px;background:linear-gradient(135deg,#fb923c,#ea580c);display:flex;align-items:center;justify-content:center;font-size:2rem;margin-bottom:0.5rem">📖</div>`}
          <strong>${escapeHtml(b.title || 'Untitled')}</strong>
          <div class="hint">${escapeHtml(b.subject || b.category || '')} · ${escapeHtml(b.year || b.stage || '')}</div>
          <div class="hint">${qCount ? qCount + ' comprehension Qs' : 'Reading'}</div>
          <button type="button" class="btn btn-sm btn-primary" style="margin-top:0.5rem" data-open-book="${b.id}">Read</button>
        </div>`;
      })
      .join('');
    grid.querySelectorAll('[data-open-book]').forEach((el) => {
      el.addEventListener('click', (e) => {
        e.preventDefault();
        openBooksReader(el.getAttribute('data-open-book'));
      });
    });
  }

  document.getElementById('books-filter-subject')?.addEventListener('change', renderBooksShelf);
  document.getElementById('books-filter-stage')?.addEventListener('change', renderBooksShelf);

  function openBooksReader(bookId) {
    const book = (DB.books || []).find((b) => b.id === bookId);
    if (!book) return alert('Book not found');
    currentBookId = bookId;
    pages = bookPages(book.content || book.text || '');
    currentPage = 0;
    const title = document.getElementById('books-reader-title');
    if (title) title.textContent = book.title || 'Book';
    showBooksView('reader');
    renderReaderPage();
  }

  function renderReaderPage() {
    const host = document.getElementById('books-reader-page');
    const ind = document.getElementById('books-page-indicator');
    if (!host) return;
    const text = pages[currentPage] || '';
    host.innerHTML = wrapWords(text);
    if (ind) ind.textContent = `Page ${currentPage + 1} / ${pages.length}`;
    host.querySelectorAll('.book-word').forEach((span) => {
      span.addEventListener('click', () => {
        selectedWord = span.getAttribute('data-word') || span.textContent.trim();
        host.querySelectorAll('.book-word.highlight').forEach((s) => s.classList.remove('highlight'));
        span.classList.add('highlight');
        span.style.background = '#FDE68A';
      });
    });
  }

  document.getElementById('btn-books-prev-page')?.addEventListener('click', () => {
    if (currentPage > 0) {
      currentPage--;
      renderReaderPage();
    }
  });
  document.getElementById('btn-books-next-page')?.addEventListener('click', () => {
    if (currentPage < pages.length - 1) {
      currentPage++;
      renderReaderPage();
    }
  });
  document.getElementById('btn-books-back-shelf')?.addEventListener('click', () => showBooksView('shelf'));

  document.getElementById('btn-books-read-aloud')?.addEventListener('click', () => {
    const text = pages[currentPage] || '';
    if (!text || !window.speechSynthesis) return;
    window.speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text);
    u.rate = 0.95;
    window.speechSynthesis.speak(u);
  });
  document.getElementById('btn-books-stop-aloud')?.addEventListener('click', () => {
    try {
      window.speechSynthesis.cancel();
    } catch (_) {}
  });

  // Context menu for dictionary / lexicon
  const menu = document.getElementById('books-word-menu');
  document.getElementById('books-reader-page')?.addEventListener('contextmenu', (e) => {
    const span = e.target.closest('.book-word');
    if (!span) return;
    e.preventDefault();
    selectedWord = span.getAttribute('data-word') || span.textContent.trim();
    span.classList.add('highlight');
    span.style.background = '#FDE68A';
    if (!menu) return;
    menu.classList.remove('hidden');
    menu.style.left = Math.min(e.clientX, window.innerWidth - 180) + 'px';
    menu.style.top = Math.min(e.clientY, window.innerHeight - 100) + 'px';
  });
  document.addEventListener('click', (e) => {
    if (menu && !menu.contains(e.target)) menu.classList.add('hidden');
  });

  async function fetchDefinition(word) {
    const w = String(word || '').trim().toLowerCase();
    if (!w) return null;
    const res = await fetch('https://api.dictionaryapi.dev/api/v2/entries/en/' + encodeURIComponent(w));
    if (!res.ok) throw new Error('not found');
    const data = await res.json();
    const entry = data[0];
    const meanings = (entry.meanings || [])
      .slice(0, 3)
      .map((m) => {
        const defs = (m.definitions || []).slice(0, 2).map((d) => d.definition).join(' ');
        return `<p><strong>${escapeHtml(m.partOfSpeech || '')}</strong> — ${escapeHtml(defs)}</p>`;
      })
      .join('');
    return {
      word: entry.word || w,
      phonetic: entry.phonetic || '',
      html: meanings || '<p>No definitions found.</p>'
    };
  }

  document.getElementById('btn-word-define')?.addEventListener('click', async () => {
    menu?.classList.add('hidden');
    showBooksView('dictionary');
    const input = document.getElementById('dict-input');
    if (input) input.value = selectedWord;
    document.getElementById('btn-dict-search')?.click();
  });

  document.getElementById('btn-word-lexicon')?.addEventListener('click', async () => {
    menu?.classList.add('hidden');
    const word = (selectedWord || '').trim();
    if (!word || !DB.currentUser) return alert('Select a word first (and stay signed in).');
    const list = ensureKidLexicon();
    if (list.some((x) => x.word.toLowerCase() === word.toLowerCase())) {
      alert('Already in your lexicon.');
      return;
    }
    let meaning = '';
    try {
      const def = await fetchDefinition(word);
      meaning = def ? def.html.replace(/<[^>]+>/g, ' ').trim().slice(0, 240) : '';
    } catch (_) {}
    list.unshift({ word, meaning, bookId: currentBookId, addedAt: new Date().toISOString() });
    if (typeof saveData === 'function') saveData(DB);
    alert('Added “' + word + '” to your lexicon.');
  });

  function renderLexicon() {
    const host = document.getElementById('books-lexicon-list');
    if (!host) return;
    const list = ensureKidLexicon();
    if (!list.length) {
      host.innerHTML = '<p class="hint">No saved words yet. Highlight a word in the reader and add it.</p>';
      return;
    }
    host.innerHTML = list
      .map(
        (item, i) => `<div class="report-item" data-lex-i="${i}" style="cursor:pointer">
        <strong>${escapeHtml(item.word)}</strong>
        <div class="hint">${escapeHtml(item.meaning || 'Tap to look up')}</div>
      </div>`
      )
      .join('');
    host.querySelectorAll('[data-lex-i]').forEach((el) => {
      el.addEventListener('click', () => {
        const item = list[Number(el.getAttribute('data-lex-i'))];
        if (!item) return;
        showBooksView('dictionary');
        const input = document.getElementById('dict-input');
        if (input) input.value = item.word;
        document.getElementById('btn-dict-search')?.click();
      });
    });
  }

  document.getElementById('btn-dict-search')?.addEventListener('click', async () => {
    const input = document.getElementById('dict-input');
    const out = document.getElementById('dict-result');
    const word = (input?.value || '').trim();
    if (!word || !out) return;
    out.innerHTML = '<p class="hint">Looking up…</p>';
    try {
      const def = await fetchDefinition(word);
      out.innerHTML = `<p style="font-size:1.2rem;font-weight:800;margin:0 0 0.4rem">${escapeHtml(def.word)} <span class="hint">${escapeHtml(def.phonetic || '')}</span></p>${def.html}
        <button type="button" class="btn btn-sm btn-primary" id="btn-dict-add-lex" style="margin-top:0.5rem">➕ Add to lexicon</button>`;
      document.getElementById('btn-dict-add-lex')?.addEventListener('click', () => {
        selectedWord = def.word;
        document.getElementById('btn-word-lexicon')?.click();
      });
    } catch (_) {
      out.innerHTML = '<p>No entry found for that word. Check spelling, or try a simpler form of the word.</p>';
    }
  });
  document.getElementById('btn-dict-speak')?.addEventListener('click', () => {
    const word = document.getElementById('dict-input')?.value?.trim();
    if (!word || !window.speechSynthesis) return;
    window.speechSynthesis.cancel();
    window.speechSynthesis.speak(new SpeechSynthesisUtterance(word));
  });

  function fillCompBookSelect() {
    const sel = document.getElementById('comp-book-select');
    if (!sel) return;
    const books = (DB.books || []).filter((b) => (b.quiz || b.comprehension || []).length);
    sel.innerHTML =
      '<option value="">— Select book —</option>' +
      books.map((b) => `<option value="${b.id}">${escapeHtml(b.title || 'Book')} (${(b.quiz || b.comprehension).length} Qs)</option>`).join('');
  }

  document.getElementById('comp-book-select')?.addEventListener('change', () => {
    const id = document.getElementById('comp-book-select')?.value;
    const area = document.getElementById('comp-quiz-area');
    const btn = document.getElementById('btn-comp-submit');
    const book = (DB.books || []).find((b) => b.id === id);
    const quiz = (book && (book.quiz || book.comprehension)) || [];
    if (!area) return;
    if (!quiz.length) {
      area.innerHTML = '<p class="hint">This book has no comprehension questions yet.</p>';
      if (btn) btn.style.display = 'none';
      return;
    }
    area.innerHTML = quiz
      .map(
        (q, i) => `<div class="form-group" style="margin-bottom:0.8rem">
        <label>Q${i + 1}. ${escapeHtml(q.question || q.q || '')}</label>
        <input type="text" class="comp-answer-input" data-qi="${i}" placeholder="Your answer" />
      </div>`
      )
      .join('');
    if (btn) btn.style.display = 'inline-block';
  });

  function normalizeAnswer(s) {
    return String(s || '')
      .toLowerCase()
      .replace(/[^\p{L}\p{N}\s]/gu, ' ')
      .replace(/\s+/g, ' ')
      .trim();
  }

  function scoreAnswer(userAns, correct) {
    const a = normalizeAnswer(userAns);
    const b = normalizeAnswer(correct);
    if (!a || !b) return 0;
    if (a === b) return 1;
    if (b.includes(a) || a.includes(b)) return 0.7;
    const at = new Set(a.split(' '));
    const bt = b.split(' ');
    const hit = bt.filter((t) => at.has(t)).length;
    return bt.length ? Math.min(1, hit / bt.length) : 0;
  }

  document.getElementById('btn-comp-submit')?.addEventListener('click', () => {
    const id = document.getElementById('comp-book-select')?.value;
    const book = (DB.books || []).find((b) => b.id === id);
    const quiz = (book && (book.quiz || book.comprehension)) || [];
    const inputs = [...document.querySelectorAll('.comp-answer-input')];
    let total = 0;
    const lines = quiz.map((q, i) => {
      const correct = q.answer || q.a || '';
      const user = inputs[i]?.value || '';
      const s = scoreAnswer(user, correct);
      total += s;
      return `<li>Q${i + 1}: ${Math.round(s * 100)}% ${s >= 0.7 ? '✓' : '·'}</li>`;
    });
    const pct = quiz.length ? Math.round((total / quiz.length) * 100) : 0;
    const box = document.getElementById('comp-score-box');
    if (box) {
      box.classList.remove('hidden');
      box.innerHTML = `<p style="font-size:1.2rem;font-weight:800;margin:0">Score: ${pct}%</p><ul>${lines.join('')}</ul>`;
    }
    if (DB.currentUser) {
      DB.currentUser.comprehensionScores = DB.currentUser.comprehensionScores || [];
      DB.currentUser.comprehensionScores.unshift({
        bookId: id,
        title: book?.title,
        percent: pct,
        at: new Date().toISOString()
      });
      if (typeof saveData === 'function') saveData(DB);
    }
  });

  // ——— Public speaking ———
  document.getElementById('btn-speech-listen')?.addEventListener('click', () => {
    const text = document.getElementById('speech-text')?.value?.trim();
    if (!text) return alert('Write your speech first.');
    if (!window.speechSynthesis) return alert('Speech synthesis not available in this browser.');
    window.speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text);
    u.rate = 0.95;
    window.speechSynthesis.speak(u);
  });
  document.getElementById('btn-speech-stop-tts')?.addEventListener('click', () => {
    try {
      window.speechSynthesis.cancel();
    } catch (_) {}
  });

  async function startSpeechRecording() {
    const status = document.getElementById('speech-rec-status');
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      recordedChunks = [];
      recordedBlob = null;
      volumeSamples = [];
      speechRecognitionResult = '';
      mediaRecorder = new MediaRecorder(stream);
      mediaRecorder.ondataavailable = (e) => {
        if (e.data.size > 0) recordedChunks.push(e.data);
      };
      mediaRecorder.onstop = () => {
        recordedBlob = new Blob(recordedChunks, { type: 'audio/webm' });
        const audio = document.getElementById('speech-playback');
        if (audio) {
          audio.src = URL.createObjectURL(recordedBlob);
          audio.style.display = 'block';
        }
        stream.getTracks().forEach((t) => t.stop());
        if (status) status.textContent = 'Recording saved. Play it back, then Score my delivery.';
      };
      // Volume analysis
      audioContext = new (window.AudioContext || window.webkitAudioContext)();
      const source = audioContext.createMediaStreamSource(stream);
      analyserNode = audioContext.createAnalyser();
      analyserNode.fftSize = 256;
      source.connect(analyserNode);
      const data = new Uint8Array(analyserNode.frequencyBinCount);
      recordStartTs = Date.now();
      const sampleVol = () => {
        if (!mediaRecorder || mediaRecorder.state !== 'recording') return;
        analyserNode.getByteFrequencyData(data);
        let sum = 0;
        for (let i = 0; i < data.length; i++) sum += data[i];
        volumeSamples.push(sum / data.length);
        requestAnimationFrame(sampleVol);
      };
      mediaRecorder.start();
      sampleVol();
      // Speech recognition if available
      const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
      if (SR) {
        try {
          const rec = new SR();
          rec.continuous = true;
          rec.interimResults = true;
          rec.lang = 'en-US';
          rec.onresult = (ev) => {
            let text = '';
            for (let i = 0; i < ev.results.length; i++) text += ev.results[i][0].transcript + ' ';
            speechRecognitionResult = text.trim();
          };
          rec.start();
          window._speechRec = rec;
        } catch (_) {}
      }
      if (status) status.textContent = 'Recording… speak clearly into the microphone.';
    } catch (e) {
      if (status) status.textContent = 'Microphone permission needed to record.';
      console.warn(e);
    }
  }

  document.getElementById('btn-speech-record')?.addEventListener('click', startSpeechRecording);
  document.getElementById('btn-speech-stop-rec')?.addEventListener('click', () => {
    try {
      if (mediaRecorder && mediaRecorder.state === 'recording') mediaRecorder.stop();
    } catch (_) {}
    try {
      window._speechRec?.stop();
    } catch (_) {}
    try {
      audioContext?.close();
    } catch (_) {}
  });
  document.getElementById('btn-speech-play-rec')?.addEventListener('click', () => {
    document.getElementById('speech-playback')?.play();
  });

  function scoreSpeechDelivery() {
    const script = (document.getElementById('speech-text')?.value || '').trim();
    const status = document.getElementById('speech-rec-status');
    const card = document.getElementById('speech-score-card');
    const breakdown = document.getElementById('speech-score-breakdown');
    if (!script) return alert('Write your speech text first so we can compare word use.');
    if (!recordedBlob && volumeSamples.length < 5) {
      return alert('Record your voice first, then score.');
    }
    const durationSec = Math.max(1, (Date.now() - recordStartTs) / 1000);
    // Clarity from volume consistency
    const vols = volumeSamples.filter((v) => v > 2);
    const avg = vols.length ? vols.reduce((a, b) => a + b, 0) / vols.length : 0;
    const variance =
      vols.length > 1
        ? vols.reduce((a, b) => a + (b - avg) * (b - avg), 0) / vols.length
        : 0;
    const clarity = Math.max(0, Math.min(100, Math.round(avg * 1.8 - Math.sqrt(variance) * 0.15)));
    // Word use: overlap recognized speech vs script
    const scriptTokens = normalizeAnswer(script).split(' ').filter(Boolean);
    const spoken = normalizeAnswer(speechRecognitionResult || '');
    const spokenSet = new Set(spoken.split(' ').filter(Boolean));
    let hits = 0;
    scriptTokens.forEach((t) => {
      if (spokenSet.has(t)) hits++;
    });
    const wordUse = scriptTokens.length
      ? Math.round((hits / scriptTokens.length) * 100)
      : spoken
        ? 50
        : 40;
    // Confidence: sustained volume above threshold
    const activeRatio = volumeSamples.length
      ? volumeSamples.filter((v) => v > 8).length / volumeSamples.length
      : 0.3;
    const confidence = Math.round(Math.max(20, Math.min(100, activeRatio * 120)));
    // Fluency: speaking rate vs expected (~130 wpm)
    const words = scriptTokens.length;
    const expectedSec = Math.max(8, (words / 130) * 60);
    const rateRatio = expectedSec / durationSec;
    const fluency = Math.round(Math.max(15, Math.min(100, 100 - Math.abs(1 - rateRatio) * 80)));
    const overall = Math.round(clarity * 0.25 + wordUse * 0.3 + confidence * 0.2 + fluency * 0.25);

    if (card) card.classList.remove('hidden');
    if (breakdown) {
      breakdown.innerHTML = `
        <p style="font-size:1.35rem;font-weight:800;margin:0 0 0.6rem">Overall: ${overall}/100</p>
        <ul style="margin:0;padding-left:1.1rem;line-height:1.7">
          <li><strong>Clarity:</strong> ${clarity}/100 — how steady and audible your voice was</li>
          <li><strong>Use of words:</strong> ${wordUse}/100 — match to your written speech${spoken ? '' : ' (enable mic speech recognition in browser for a better score)'}</li>
          <li><strong>Confidence:</strong> ${confidence}/100 — sustained speaking energy</li>
          <li><strong>Fluency:</strong> ${fluency}/100 — pacing vs a natural speaking rate</li>
        </ul>
        <p class="hint" style="margin-top:0.6rem">Practice tip: record again after listening to the model speech. Scores are guidance, not a formal exam grade.</p>`;
    }
    if (status) status.textContent = 'Scored. Try again to improve fluency and word coverage.';
    if (DB.currentUser) {
      DB.currentUser.speechScores = DB.currentUser.speechScores || [];
      DB.currentUser.speechScores.unshift({
        title: document.getElementById('speech-title')?.value || 'Speech',
        overall,
        clarity,
        wordUse,
        confidence,
        fluency,
        at: new Date().toISOString()
      });
      if (typeof saveData === 'function') saveData(DB);
    }
  }

  document.getElementById('btn-speech-score')?.addEventListener('click', scoreSpeechDelivery);

  document.querySelectorAll('.dash-tab[data-panel="books"]').forEach((tab) => {
    tab.addEventListener('click', () => {
      showBooksView('shelf');
      renderBooksShelf();
    });
  });

  // Highlight style
  const style = document.createElement('style');
  style.textContent = `.book-word{border-radius:3px}.book-word:hover{background:#FEF3C7;cursor:pointer}.book-word.highlight{background:#FDE68A}`;
  document.head.appendChild(style);
})();

// =====================================================
// FEATURE PACK: countries/states, games merge, investment, consent payloads
// =====================================================
(function featurePackCountriesGamesInvest() {
  // ---- Countries / states ----
  function countryList() {
    if (Array.isArray(window.COUNTRY_LIST) && window.COUNTRY_LIST.length) return window.COUNTRY_LIST.slice().sort();
    return Object.keys(window.COUNTRIES_CITIES || {}).sort();
  }
  function statesFor(c) { return ((window.COUNTRY_STATES || {})[c] || []).slice(); }
  function citiesFor(c) { return ((window.COUNTRIES_CITIES || {})[c] || []).slice(); }

  function fillCountrySelect(sel, preferred) {
    if (!sel || sel.tagName !== 'SELECT') return;
    const list = countryList();
    const prev = preferred || sel.value || '';
    sel.innerHTML = '<option value="">Select country</option>' + list.map(c => `<option value="${c.replace(/"/g,'&quot;')}">${c}</option>`).join('');
    if (prev) {
      const match = list.find(c => c.toLowerCase() === String(prev).toLowerCase())
        || list.find(c => c.toLowerCase().includes(String(prev).toLowerCase()) || String(prev).toLowerCase().includes(c.toLowerCase()));
      if (match) sel.value = match;
      else {
        const opt = document.createElement('option'); opt.value = prev; opt.textContent = prev; opt.selected = true; sel.appendChild(opt);
      }
    }
  }
  function fillStateSelect(cSel, sSel) {
    if (!sSel || sSel.tagName !== 'SELECT') return;
    const country = cSel && cSel.value;
    const states = statesFor(country);
    const other = document.getElementById('reg-state-other');
    const prev = sSel.value;
    if (states.length) {
      sSel.innerHTML = '<option value="">Select state / province / county</option>' +
        states.map(s => `<option value="${s.replace(/"/g,'&quot;')}">${s}</option>`).join('') +
        '<option value="Other">Other (type below)</option>';
      if (prev && [...sSel.options].some(o => o.value === prev)) sSel.value = prev;
      if (other) { other.classList.toggle('hidden', sSel.value !== 'Other'); }
    } else {
      sSel.innerHTML = '<option value="">Type below</option><option value="Other">Other (type below)</option>';
      sSel.value = 'Other';
      if (other) other.classList.remove('hidden');
    }
  }
  function fillCitySelect(cSel, citySel) {
    if (!citySel) return;
    const cities = citiesFor(cSel && cSel.value);
    const other = document.getElementById('reg-city-other');
    const prev = citySel.value;
    citySel.innerHTML = '<option value="">Select city</option>' +
      cities.map(x => `<option value="${String(x).replace(/"/g,'&quot;')}">${x}</option>`).join('') +
      '<option value="Other">Other (type below)</option>';
    if (prev && [...citySel.options].some(o => o.value === prev)) citySel.value = prev;
    if (other) other.classList.toggle('hidden', citySel.value !== 'Other');
  }
  function readState() {
    const s = document.getElementById('reg-state');
    const o = document.getElementById('reg-state-other');
    if (!s) return '';
    if (s.value === 'Other' || !s.value) return (o && o.value.trim()) || '';
    return s.value;
  }
  function readCity() {
    const s = document.getElementById('reg-city');
    const o = document.getElementById('reg-city-other');
    if (!s) return '';
    if (s.value === 'Other' || !s.value) return (o && o.value.trim()) || '';
    return s.value;
  }
  window._regReadState = readState;
  window._regReadCity = readCity;

  (function wireCountry() {
    const cSel = document.getElementById('reg-country');
    const sSel = document.getElementById('reg-state');
    const citySel = document.getElementById('reg-city');
    if (!cSel) return;
    fillCountrySelect(cSel);
    fillStateSelect(cSel, sSel);
    fillCitySelect(cSel, citySel);
    cSel.addEventListener('change', () => { fillStateSelect(cSel, sSel); fillCitySelect(cSel, citySel); });
    sSel && sSel.addEventListener('change', () => {
      const o = document.getElementById('reg-state-other');
      if (o) o.classList.toggle('hidden', sSel.value !== 'Other');
    });
    citySel && citySel.addEventListener('change', () => {
      const o = document.getElementById('reg-city-other');
      if (o) o.classList.toggle('hidden', citySel.value !== 'Other');
    });
    (async () => {
      const hint = document.getElementById('reg-country-hint');
      try {
        const res = await fetch('https://ipapi.co/json/', { signal: AbortSignal.timeout(6000) });
        const data = await res.json();
        const name = data.country_name || data.country || '';
        fillCountrySelect(cSel, name);
        fillStateSelect(cSel, sSel);
        if (data.region && sSel) {
          const st = statesFor(cSel.value);
          const m = st.find(x => x.toLowerCase() === String(data.region).toLowerCase()) ||
            st.find(x => x.toLowerCase().includes(String(data.region).toLowerCase()));
          if (m) sSel.value = m;
          else {
            const o = document.getElementById('reg-state-other');
            if (o) { sSel.value = 'Other'; o.classList.remove('hidden'); o.value = data.region; }
          }
        }
        fillCitySelect(cSel, citySel);
        if (hint) hint.textContent = name ? `Detected: ${name}. Change if wrong.` : 'Select your country.';
      } catch (_) {
        if (hint) hint.textContent = 'Select your country — states appear automatically.';
      }
    })();
  })();

  // Patch kid register body fields when submitting
  document.getElementById('form-register')?.addEventListener('submit', (e) => {
    const privacyAccepted = !!document.getElementById('reg-privacy')?.checked;
    const parentalConsent = !!document.getElementById('reg-parental-consent')?.checked;
    if (!privacyAccepted) { e.preventDefault(); alert('Please accept the Privacy Policy.'); return; }
    if (!parentalConsent) { e.preventDefault(); alert('Parental consent is required for a child account.'); return; }
    // stash for fetch body patchers
    window._lastConsent = { privacyAccepted, parentalConsent, state: readState(), city: readCity() };
  }, true);

  document.getElementById('form-register-parent')?.addEventListener('submit', (e) => {
    const privacyAccepted = !!document.getElementById('preg-privacy')?.checked;
    const parentalConsent = !!document.getElementById('preg-parental-consent')?.checked;
    if (!privacyAccepted) { e.preventDefault(); alert('Please accept the Privacy Policy.'); return; }
    if (!parentalConsent) { e.preventDefault(); alert('Parental consent acknowledgment is required.'); return; }
    window._lastConsent = { privacyAccepted, parentalConsent };
  }, true);

  // Intercept fetch to inject consent + state/city on register
  const _fetch = window.fetch.bind(window);
  window.fetch = async function(input, init) {
    try {
      const url = typeof input === 'string' ? input : (input && input.url) || '';
      if (url.includes('/api/auth/register') && init && init.body && typeof init.body === 'string') {
        const body = JSON.parse(init.body);
        const c = window._lastConsent || {};
        if (c.privacyAccepted != null) body.privacyAccepted = c.privacyAccepted;
        if (c.parentalConsent != null) body.parentalConsent = c.parentalConsent;
        if (c.state) body.state = c.state;
        if (c.city) body.city = c.city;
        init = { ...init, body: JSON.stringify(body) };
      }
    } catch (_) {}
    return _fetch(input, init);
  };

  // ---- Games & Puzzles merged panel ----
  function hideGameBoards() {
    ['game-chess','game-memory','game-pattern','game-triangle','game-scrabble','classic-puzzle-wrap'].forEach(id => {
      document.getElementById(id)?.classList.add('hidden');
    });
    document.querySelectorAll('#panel-puzzle .game-card').forEach(function (c) {
      c.classList.remove('active-game');
      c.style.outline = '';
    });
  }

  /** End current puzzle/game: stop online sync, clear boards, hide panel */
  async function endActiveGame(which) {
    try {
      // Scrabble (functions live in another IIFE — use window hooks)
      try {
        if (typeof window.stopScrabblePoll === 'function') window.stopScrabblePoll();
        if (typeof window._7kClearScrabble === 'function') window._7kClearScrabble();
      } catch (_) {}
      // Duo / activity session
      try {
        const token = localStorage.getItem('sevenk_jwt') || localStorage.getItem('7k_token') || '';
        if (window._7kDuoSession && token) {
          await fetch('/api/activity-session/end', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + token },
            body: JSON.stringify({ sessionId: window._7kDuoSession.id })
          }).catch(function () {});
          window._7kDuoSession = null;
        }
      } catch (_) {}
      // Local board state
      try { if (typeof chess !== 'undefined') chess = null; } catch (_) {}
      try { if (typeof memory !== 'undefined') memory = null; } catch (_) {}
      try { if (typeof tri !== 'undefined') tri = null; } catch (_) {}
    } catch (e) {
      console.warn('endActiveGame', e);
    }
    hideGameBoards();
    try {
      if (typeof showToast === 'function') showToast('Game ended. You can start another anytime.', 'info');
    } catch (_) {}
  }

  function showGame(which) {
    hideGameBoards();
    // Close any other open boards and clear card selection
    document.querySelectorAll('#panel-puzzle .game-board-wrap, #panel-puzzle .game-board, #classic-puzzle-wrap').forEach(function (n) {
      n.classList.add('hidden');
    });
    document.querySelectorAll('#panel-puzzle .game-card').forEach(function (c) {
      c.classList.remove('active-game');
      c.style.outline = '';
    });
    const map = { chess:'game-chess', memory:'game-memory', pattern:'game-pattern', triangle:'game-triangle', classic:'classic-puzzle-wrap' };
    const el = document.getElementById(map[which]);
    if (el) el.classList.remove('hidden');
    const btnMap = { chess:'btn-open-chess', memory:'btn-open-memory', pattern:'btn-open-pattern', triangle:'btn-open-triangle', classic:'btn-show-classic-puzzle' };
    const btn = document.getElementById(btnMap[which]);
    if (btn) { btn.classList.add('active-game'); btn.style.outline = '3px solid #1d4ed8'; }
    if (which === 'chess') initChess();
    if (which === 'memory') initMemory();
    if (which === 'pattern') initPattern();
    if (which === 'triangle') initTriangle();
  }
  document.getElementById('btn-open-chess')?.addEventListener('click', () => showGame('chess'));
  document.getElementById('btn-open-memory')?.addEventListener('click', () => showGame('memory'));
  document.getElementById('btn-open-pattern')?.addEventListener('click', () => showGame('pattern'));
  document.getElementById('btn-open-triangle')?.addEventListener('click', () => showGame('triangle'));
  document.getElementById('btn-show-classic-puzzle')?.addEventListener('click', () => showGame('classic'));
  document.getElementById('btn-chess-back')?.addEventListener('click', hideGameBoards);
  document.getElementById('btn-memory-back')?.addEventListener('click', hideGameBoards);
  document.getElementById('btn-pattern-back')?.addEventListener('click', hideGameBoards);
  document.getElementById('btn-tri-back')?.addEventListener('click', hideGameBoards);
  document.getElementById('btn-chess-end')?.addEventListener('click', () => endActiveGame('chess'));
  document.getElementById('btn-memory-end')?.addEventListener('click', () => endActiveGame('memory'));
  document.getElementById('btn-pattern-end')?.addEventListener('click', () => endActiveGame('pattern'));
  document.getElementById('btn-tri-end')?.addEventListener('click', () => endActiveGame('triangle'));
  document.getElementById('btn-classic-end')?.addEventListener('click', () => endActiveGame('classic'));
  document.getElementById('btn-classic-back')?.addEventListener('click', () => endActiveGame('classic'));


  // Chess
  const UNICODE = { wK:'♔',wQ:'♕',wR:'♖',wB:'♗',wN:'♘',wP:'♙', bK:'♚',bQ:'♛',bR:'♜',bB:'♝',bN:'♞',bP:'♟' };
  let chess = null;
  function startPos() {
    const b = Array.from({ length: 8 }, () => Array(8).fill(null));
    const back = ['R','N','B','Q','K','B','N','R'];
    for (let i = 0; i < 8; i++) { b[0][i] = 'b'+back[i]; b[1][i]='bP'; b[6][i]='wP'; b[7][i]='w'+back[i]; }
    return b;
  }
  function colorOf(p) { return p ? p[0] : null; }
  function enemy(t) { return t === 'w' ? 'b' : 'w'; }
  function clearPath(r1,c1,r2,c2) {
    const dr = Math.sign(r2-r1), dc = Math.sign(c2-c1);
    let r = r1+dr, c = c1+dc;
    while (r !== r2 || c !== c2) { if (chess.board[r][c]) return false; r+=dr; c+=dc; }
    return true;
  }
  function isLegal(r1,c1,r2,c2) {
    const p = chess.board[r1][c1]; if (!p) return false;
    const t = colorOf(p), dest = chess.board[r2][c2];
    if (dest && colorOf(dest) === t) return false;
    const dr = r2-r1, dc = c2-c1, ad = Math.abs(dr), ac = Math.abs(dc), type = p[1];
    if (type === 'P') {
      const dir = t === 'w' ? -1 : 1, start = t === 'w' ? 6 : 1;
      if (dc === 0 && !dest) { if (dr === dir) return true; if (dr === 2*dir && r1 === start && !chess.board[r1+dir][c1]) return true; }
      if (ad === 1 && ac === 1 && dest && colorOf(dest) !== t) return true;
      return false;
    }
    if (type === 'N') return (ad===2&&ac===1)||(ad===1&&ac===2);
    if (type === 'K') return ad<=1 && ac<=1;
    if (type === 'R') return (dr===0||dc===0) && clearPath(r1,c1,r2,c2);
    if (type === 'B') return ad===ac && clearPath(r1,c1,r2,c2);
    if (type === 'Q') return ((dr===0||dc===0)||ad===ac) && clearPath(r1,c1,r2,c2);
    return false;
  }
  function tryMove(r1,c1,r2,c2) {
    if (!isLegal(r1,c1,r2,c2)) return false;
    const p = chess.board[r1][c1], t = colorOf(p), dest = chess.board[r2][c2], type = p[1];
    chess.board[r2][c2] = (type==='P' && (r2===0||r2===7)) ? (t+'Q') : p;
    chess.board[r1][c1] = null;
    if (dest && dest[1]==='K') { chess.over = true; setChessStatus((t==='w'?'White':'Black')+' wins! 🎉'); }
    // Share board with opponent on Wi‑Fi / invite match
    try {
      const duo = window._7kDuoSession;
      const mode = document.getElementById('chess-mode')?.value;
      if (duo || mode === 'friend') {
        const summary = (t==='w'?'White':'Black') + ' moved';
        const payload = {
          board: JSON.parse(JSON.stringify(chess.board)),
          turn: enemy(chess.turn), // after local handler may still flip turn
          over: !!chess.over,
          selected: null
        };
        // turn is flipped by caller after tryMove — push after microtask
        setTimeout(function () {
          payload.turn = chess.turn;
          payload.over = !!chess.over;
          if (typeof window._7kPushGameBoard === 'function') {
            window._7kPushGameBoard(payload, {
              lastMove: { summary: summary, from: [r1,c1], to: [r2,c2], by: DB.currentUser && DB.currentUser.id },
              turnPlayerId: duo ? (chess.turn === 'w' ? duo.hostId : duo.guestId) : undefined,
              status: chess.over ? 'done' : 'active',
              winnerId: chess.over ? (DB.currentUser && DB.currentUser.id) : null,
              winnerName: chess.over ? ((DB.currentUser && (DB.currentUser.fullName || DB.currentUser.username)) || 'Player') : null
            });
          }
        }, 30);
      }
    } catch (e) { console.warn('chess share', e); }
    return true;
  }

  window._7kApplyChessState = function (state) {
    if (!state || !state.board) return;
    if (!chess) {
      chess = { board: state.board, turn: state.turn || 'w', selected: null, over: !!state.over };
    } else {
      chess.board = state.board;
      chess.turn = state.turn || chess.turn;
      chess.selected = null;
      chess.over = !!state.over;
    }
    try { renderChess(); } catch (_) {}
    try {
      if (chess.over) setChessStatus('Game over — shared board');
      else setChessStatus((chess.turn === 'w' ? 'White' : 'Black') + ' to move (live shared board)');
    } catch (_) {}
  };
  function setChessStatus(s) { const el = document.getElementById('chess-status'); if (el) el.textContent = s; }
  function renderChess() {
    const host = document.getElementById('chess-board'); if (!host || !chess) return;
    const legal = new Set();
    if (chess.selected) {
      const {r:sr,c:sc} = chess.selected;
      for (let r=0;r<8;r++) for (let c=0;c<8;c++) if (isLegal(sr,sc,r,c)) legal.add(r+','+c);
    }
    host.innerHTML = '';
    for (let r=0;r<8;r++) for (let c=0;c<8;c++) {
      const sq = document.createElement('div');
      sq.className = 'chess-sq ' + (((r+c)%2===0)?'light':'dark');
      const p = chess.board[r][c];
      if (p) {
        const piece = document.createElement('span');
        piece.className = 'chess-piece';
        piece.textContent = UNICODE[p] || '';
        piece.setAttribute('aria-hidden', 'true');
        sq.appendChild(piece);
      }
      if (chess.selected && chess.selected.r===r && chess.selected.c===c) sq.classList.add('selected');
      if (legal.has(r+','+c)) sq.classList.add('hilite');
      sq.addEventListener('click', () => onChessClick(r,c));
      host.appendChild(sq);
    }
  }
  function onChessClick(r,c) {
    // Invite / duo match: only move on your turn
    try {
      const duo = window._7kDuoSession;
      if (duo && duo.activityType && (duo.activityType === 'chess' || duo.activityType === 'game') && duo.turnPlayerId) {
        if (String(duo.turnPlayerId) !== String(DB.currentUser && DB.currentUser.id)) {
          setChessStatus("Friend's turn — wait. Board is shared live.");
          return;
        }
      }
    } catch (_) {}
    if (!chess || chess.over) return;
    const p = chess.board[r][c];
    if (chess.selected) {
      const {r:sr,c:sc} = chess.selected;
      if (sr===r && sc===c) { chess.selected=null; renderChess(); return; }
      if (tryMove(sr,sc,r,c)) {
        chess.selected=null; chess.turn = enemy(chess.turn); renderChess();
        if (!chess.over && chess.turn==='b' && document.getElementById('chess-mode')?.value==='cpu') {
          setChessStatus('Computer thinking…'); setTimeout(cpuChess, 350);
        } else if (!chess.over) setChessStatus(chess.turn==='w'?'White to move':'Black to move');
        return;
      }
    }
    if (p && colorOf(p)===chess.turn) { chess.selected={r,c}; renderChess(); }
  }
  function cpuChess() {
    if (!chess || chess.over || chess.turn!=='b') return;
    const moves=[];
    for (let r=0;r<8;r++) for (let c=0;c<8;c++) {
      const p=chess.board[r][c]; if (!p||colorOf(p)!=='b') continue;
      for (let r2=0;r2<8;r2++) for (let c2=0;c2<8;c2++) {
        const snap=JSON.stringify(chess.board);
        if (tryMove(r,c,r2,c2)) {
          const score = chess.board[r2][c2]?10:0;
          moves.push({r,c,r2,c2,score}); chess.board=JSON.parse(snap);
        }
      }
    }
    if (!moves.length) { setChessStatus('No moves left'); return; }
    moves.sort((a,b)=>b.score-a.score);
    const level = Number(document.getElementById('chess-level')?.value||1);
    const pick = level>=2 ? moves[0] : moves[Math.floor(Math.random()*Math.min(6,moves.length))];
    tryMove(pick.r,pick.c,pick.r2,pick.c2); chess.turn='w'; renderChess();
    if (!chess.over) setChessStatus('Your turn (White)');
  }
  function initChess() {
    chess = { board: startPos(), turn:'w', selected:null, over:false };
    renderChess(); setChessStatus('Your turn (White). Tap a piece, then a green square.');
  }
  document.getElementById('btn-chess-reset')?.addEventListener('click', initChess);

  // Memory
  let memory=null;
  const MEM = ['🐶','🐱','🦊','🐼','🦁','🐸','🐵','🦄','🐰','🐯','🐻','🐨','🐷','🐮','🐔','🐧'];
  function initMemory() {
    const n = Number(document.getElementById('memory-size')?.value||12);
    const pairs = Math.max(4, Math.min(8, Math.floor(n/2)));
    const pool = MEM.slice(0, pairs);
    const cards = pool.concat(pool).map((emoji,i)=>({id:i,emoji,flipped:false,matched:false}));
    for (let i=cards.length-1;i>0;i--){ const j=Math.floor(Math.random()*(i+1)); [cards[i],cards[j]]=[cards[j],cards[i]]; }
    memory={cards,first:null,lock:false,moves:0,pairs:0,target:pairs};
    renderMemory();
    document.getElementById('memory-moves').textContent='Moves: 0';
    document.getElementById('memory-pairs').textContent='Pairs: 0';
    document.getElementById('memory-status').textContent='Find all '+pairs+' pairs!';
  }
  function renderMemory() {
    const host=document.getElementById('memory-board'); if(!host||!memory) return;
    host.innerHTML='';
    memory.cards.forEach((card,idx)=>{
      const el=document.createElement('button'); el.type='button';
      el.className='memory-card'+(card.flipped||card.matched?' flipped':'')+(card.matched?' matched':'');
      el.textContent=(card.flipped||card.matched)?card.emoji:'❓';
      el.addEventListener('click',()=>onMem(idx)); host.appendChild(el);
    });
  }
  function onMem(idx) {
    if(!memory||memory.lock) return;
    const card=memory.cards[idx]; if(card.flipped||card.matched) return;
    card.flipped=true; renderMemory();
    if(memory.first==null){ memory.first=idx; return; }
    memory.moves++; document.getElementById('memory-moves').textContent='Moves: '+memory.moves;
    const a=memory.cards[memory.first], b=card;
    if(a.emoji===b.emoji){
      a.matched=b.matched=true; memory.pairs++; memory.first=null;
      document.getElementById('memory-pairs').textContent='Pairs: '+memory.pairs; renderMemory();
      if(memory.pairs>=memory.target) document.getElementById('memory-status').textContent='🎉 All pairs found in '+memory.moves+' moves!';
    } else {
      memory.lock=true; const fi=memory.first;
      setTimeout(()=>{ memory.cards[fi].flipped=false; b.flipped=false; memory.first=null; memory.lock=false; renderMemory(); },700);
    }
  }
  document.getElementById('btn-memory-reset')?.addEventListener('click', initMemory);

  // Pattern
  let pattern=null;
  const PCOLS=['#ef4444','#22c55e','#3b82f6','#f59e0b','#a855f7','#ec4899'];
  function initPattern() {
    const level=Number(document.getElementById('pattern-level')?.value||1);
    pattern={pads:Math.min(6,3+level),sequence:[],score:0,round:0,accepting:false};
    const host=document.getElementById('pattern-board'); if(!host) return;
    host.innerHTML='';
    for(let i=0;i<pattern.pads;i++){
      const b=document.createElement('button'); b.type='button'; b.className='pattern-pad';
      b.style.background=PCOLS[i%PCOLS.length]; b.addEventListener('click',()=>onPat(i)); host.appendChild(b);
    }
    document.getElementById('pattern-score').textContent='Score: 0';
    document.getElementById('pattern-round').textContent='Round: 0';
    document.getElementById('pattern-status').textContent='Press Watch & Play, then repeat the path.';
  }
  function flash(i,ms){ const host=document.getElementById('pattern-board'); const el=host&&host.children[i]; if(!el) return Promise.resolve(); el.classList.add('lit'); return new Promise(r=>setTimeout(()=>{el.classList.remove('lit');r();},ms)); }
  async function playSeq(){ pattern.accepting=false; document.getElementById('pattern-status').textContent='Watch carefully…'; for(const i of pattern.sequence){ await flash(i,400); await new Promise(r=>setTimeout(r,120)); } pattern.input=[]; pattern.accepting=true; document.getElementById('pattern-status').textContent='Your turn!'; }
  async function nextRound(){ pattern.round++; pattern.sequence.push(Math.floor(Math.random()*pattern.pads)); document.getElementById('pattern-round').textContent='Round: '+pattern.round; await playSeq(); }
  function onPat(i){ if(!pattern||!pattern.accepting) return; flash(i,200); pattern.input=pattern.input||[]; pattern.input.push(i); const step=pattern.input.length-1; if(pattern.input[step]!==pattern.sequence[step]){ pattern.accepting=false; document.getElementById('pattern-status').textContent='Oops! Score '+pattern.score; return;} if(pattern.input.length===pattern.sequence.length){ pattern.score+=pattern.round*10; document.getElementById('pattern-score').textContent='Score: '+pattern.score; pattern.accepting=false; document.getElementById('pattern-status').textContent='Perfect! Next…'; setTimeout(nextRound,500);} }
  document.getElementById('btn-pattern-start')?.addEventListener('click', ()=>{ initPattern(); nextRound(); });

  // Triangle claim
  let tri=null;
  function edgeKey(a,b){ return a<b?a+'-'+b:b+'-'+a; }
  function initTriangle(){
    const pegs=[]; let id=0;
    const ROWS=5; // bigger board, more triangles
    for(let r=0;r<ROWS;r++) for(let c=0;c<=r;c++) pegs.push({id:id++,r,c});
    const tris=[];
    for(let r=0;r<ROWS-1;r++) for(let c=0;c<=r;c++){
      const a=pegs.find(p=>p.r===r&&p.c===c).id;
      const b=pegs.find(p=>p.r===r+1&&p.c===c).id;
      const d=pegs.find(p=>p.r===r+1&&p.c===c+1).id;
      tris.push([a,b,d]);
      if(c<r){ const e=pegs.find(p=>p.r===r&&p.c===c+1).id; tris.push([a,e,d]); }
    }
    tri={pegs,tris,edges:{},claims:{},scores:{1:0,2:0},turn:1,pick:null};
    renderTriangle(); document.getElementById('tri-status').textContent='Your turn — tap 2 nearby pegs.';
    document.getElementById('tri-score-you').textContent='You: 0'; document.getElementById('tri-score-opp').textContent='Opp: 0';
  }
  function renderTriangle(){
    const host=document.getElementById('tri-board'); if(!host||!tri) return;
    host.innerHTML='';
    const W=360,H=340,pad=20;
    tri.pegs.forEach(p=>{
      const rows=5;
      const x=pad + (p.c + (rows-1-p.r)/2) * ((W-2*pad)/(rows-1));
      const y=pad + p.r * ((H-2*pad)/(rows-1));
      p.x=x; p.y=y;
    });
    Object.keys(tri.edges).forEach(k=>{
      const [a,b]=k.split('-').map(Number); const pa=tri.pegs[a], pb=tri.pegs[b];
      const line=document.createElement('div'); line.className='tri-line'+(tri.edges[k]===2?' p2':'');
      const dx=pb.x-pa.x, dy=pb.y-pa.y, len=Math.hypot(dx,dy), ang=Math.atan2(dy,dx)*180/Math.PI;
      line.style.width=len+'px'; line.style.left=pa.x+'px'; line.style.top=pa.y+'px'; line.style.transform=`rotate(${ang}deg)`;
      host.appendChild(line);
    });
    tri.tris.forEach(t=>{
      const tk=t.join('-'); if(!tri.claims[tk]) return;
      const pts=t.map(i=>tri.pegs[i]);
      const cx=(pts[0].x+pts[1].x+pts[2].x)/3, cy=(pts[0].y+pts[1].y+pts[2].y)/3;
      const claim=document.createElement('div'); claim.className='tri-claim '+(tri.claims[tk]===1?'you':'opp');
      claim.style.left=cx+'px'; claim.style.top=cy+'px'; host.appendChild(claim);
    });
    tri.pegs.forEach(p=>{
      const peg=document.createElement('button'); peg.type='button'; peg.className='tri-peg'+(tri.pick===p.id?' pick':'');
      peg.style.left=p.x+'px'; peg.style.top=p.y+'px';
      peg.addEventListener('click',()=>onTriPeg(p.id)); host.appendChild(peg);
    });
    document.getElementById('tri-score-you').textContent='You: '+tri.scores[1];
    document.getElementById('tri-score-opp').textContent='Opp: '+tri.scores[2];
  }
  function placeEdge(a,b,player){
    const k=edgeKey(a,b); if(tri.edges[k]) return;
    const pa=tri.pegs[a], pb=tri.pegs[b];
    if(Math.abs(pa.r-pb.r)>1||Math.abs(pa.c-pb.c)>1){ document.getElementById('tri-status').textContent='Connect nearby pegs only.'; return; }
    tri.edges[k]=player; let gained=0;
    tri.tris.forEach(t=>{
      const tk=t.join('-'); if(tri.claims[tk]) return;
      const e1=edgeKey(t[0],t[1]), e2=edgeKey(t[1],t[2]), e3=edgeKey(t[0],t[2]);
      if(tri.edges[e1]&&tri.edges[e2]&&tri.edges[e3]){ tri.claims[tk]=player; tri.scores[player]++; gained++; }
    });
    tri.turn = player===1?2:1; renderTriangle();
    if(gained) document.getElementById('tri-status').textContent=`Player ${player} claimed ${gained} triangle(s)!`;
    else document.getElementById('tri-status').textContent = tri.turn===1?'Your turn':'Opponent turn';
    if(Object.keys(tri.claims).length>=Math.min(12,tri.tris.length)){
      document.getElementById('tri-status').textContent = tri.scores[1]>=tri.scores[2]?'Game over — You win! 🎉':'Game over — Opponent wins';
      return;
    }
    if(tri.turn===2 && document.getElementById('tri-mode')?.value==='cpu') setTimeout(cpuTri,400);
  }
  function onTriPeg(id){
    if(!tri) return;
    if(tri.pick==null){ tri.pick=id; renderTriangle(); return; }
    if(tri.pick===id){ tri.pick=null; renderTriangle(); return; }
    const a=tri.pick, b=id; tri.pick=null; placeEdge(a,b,tri.turn);
  }
  function cpuTri(){
    if(!tri||tri.turn!==2) return;
    const cand=[];
    for(let i=0;i<tri.pegs.length;i++) for(let j=i+1;j<tri.pegs.length;j++){
      const pa=tri.pegs[i], pb=tri.pegs[j];
      if(Math.abs(pa.r-pb.r)>1||Math.abs(pa.c-pb.c)>1) continue;
      const k=edgeKey(i,j); if(!tri.edges[k]) cand.push([i,j]);
    }
    if(!cand.length) return; const pick=cand[Math.floor(Math.random()*cand.length)]; placeEdge(pick[0],pick[1],2);
  }
  document.getElementById('btn-tri-reset')?.addEventListener('click', initTriangle);

  // ---- Investment concept ----
  function ensureInvestStore() {
    DB.investments = DB.investments || [];
  }
  function kidInvestTotals(kidId) {
    ensureInvestStore();
    const rows = DB.investments.filter(x => x.kidId === kidId && x.status === 'approved');
    const invested = rows.reduce((s,x)=>s+(Number(x.amount)||0),0);
    const roi = rows.reduce((s,x)=>s+(Number(x.roi)||0),0);
    return { invested, roi, rows };
  }
  function renderKidInvest() {
    ensureInvestStore();
    const u = DB.currentUser; if (!u || u.role !== 'kid') return;
    const { invested, roi, rows } = kidInvestTotals(u.id);
    const invEl = document.getElementById('kid-invested');
    const roiEl = document.getElementById('kid-invest-roi');
    if (invEl) invEl.textContent = '₦' + invested.toLocaleString();
    if (roiEl) roiEl.textContent = '₦' + roi.toLocaleString();
    const list = document.getElementById('kid-invest-list');
    if (!list) return;
    const mine = DB.investments.filter(x => x.kidId === u.id).slice().reverse();
    list.innerHTML = mine.length ? mine.map(x => `
      <div class="report-item">
        <div class="meta">${x.status.toUpperCase()} · ₦${Number(x.amount||0).toLocaleString()}${x.roi? ' · ROI ₦'+Number(x.roi).toLocaleString():''}</div>
        <strong>${x.purpose || 'Investment'}</strong>
        <div class="hint">${new Date(x.createdAt||Date.now()).toLocaleString()}</div>
      </div>`).join('') : '<p class="hint">No investment proposals yet.</p>';
  }
  document.getElementById('btn-propose-invest')?.addEventListener('click', () => {
    const u = DB.currentUser; if (!u || u.role !== 'kid') return alert('Sign in as a kid first.');
    ensureInvestStore();
    const amount = Number(document.getElementById('invest-amount')?.value || 0);
    const purpose = (document.getElementById('invest-purpose')?.value || '').trim();
    if (!(amount > 0)) return alert('Enter a valid amount.');
    const bal = Number(u.balance || 0);
    if (amount > bal) return alert('Amount exceeds your available balance (₦'+bal+').');
    if (!purpose) return alert('Please describe the purpose.');
    DB.investments.push({
      id: 'inv'+Date.now(),
      kidId: u.id,
      kidName: u.fullName,
      amount,
      purpose,
      status: 'pending',
      roi: 0,
      createdAt: new Date().toISOString()
    });
    if (typeof saveData === 'function') saveData(DB);
    document.getElementById('invest-amount').value='';
    document.getElementById('invest-purpose').value='';
    renderKidInvest();
    alert('Investment proposal sent to your parent for approval.');
  });

  function renderParentInvest() {
    ensureInvestStore();
    const list = document.getElementById('parent-invest-list');
    if (!list || !DB.currentUser || DB.currentUser.role !== 'parent') return;
    const kids = (DB.currentUser.linkedKids || []);
    const rows = DB.investments.filter(x => kids.includes(x.kidId) || true).slice().reverse();
    // Prefer linked kids only when available
    const filtered = kids.length ? DB.investments.filter(x => kids.includes(x.kidId)).slice().reverse() : rows;
    list.innerHTML = filtered.length ? filtered.map(x => `
      <div class="report-item">
        <div class="meta">${x.status.toUpperCase()} · ${x.kidName || x.kidId} · ₦${Number(x.amount||0).toLocaleString()}</div>
        <strong>${x.purpose || 'Investment'}</strong>
        <div style="display:flex;gap:0.4rem;flex-wrap:wrap;margin-top:0.45rem">
          ${x.status==='pending' ? `<button class="btn btn-sm btn-success" data-inv-approve="${x.id}">Approve</button>
          <button class="btn btn-sm btn-secondary" data-inv-reject="${x.id}">Reject</button>` : ''}
          ${x.status==='approved' ? `<input type="number" min="1" placeholder="ROI ₦" data-inv-roi-amt="${x.id}" style="width:100px" />
          <button class="btn btn-sm btn-primary" data-inv-roi="${x.id}">Add interest/ROI</button>` : ''}
        </div>
      </div>`).join('') : '<p class="hint">No investment proposals from linked kids yet.</p>';

    list.querySelectorAll('[data-inv-approve]').forEach(btn => btn.addEventListener('click', () => {
      const inv = DB.investments.find(x => x.id === btn.dataset.invApprove); if (!inv) return;
      const kid = (DB.users||[]).find(u => u.id === inv.kidId);
      if (!kid) return alert('Kid not found');
      const bal = Number(kid.balance||0);
      if (inv.amount > bal) return alert('Kid balance is insufficient (₦'+bal+').');
      kid.balance = bal - inv.amount;
      kid.expended = (Number(kid.expended)||0) + inv.amount;
      inv.status = 'approved'; inv.approvedAt = new Date().toISOString();
      if (typeof saveData === 'function') saveData(DB);
      renderParentInvest();
      alert('Investment approved. ₦'+inv.amount+' moved from balance into invested capital.');
    }));
    list.querySelectorAll('[data-inv-reject]').forEach(btn => btn.addEventListener('click', () => {
      const inv = DB.investments.find(x => x.id === btn.dataset.invReject); if (!inv) return;
      inv.status = 'rejected'; inv.rejectedAt = new Date().toISOString();
      if (typeof saveData === 'function') saveData(DB);
      renderParentInvest();
    }));
    list.querySelectorAll('[data-inv-roi]').forEach(btn => btn.addEventListener('click', () => {
      const id = btn.dataset.invRoi;
      const inv = DB.investments.find(x => x.id === id); if (!inv) return;
      const amt = Number(document.querySelector(`[data-inv-roi-amt="${id}"]`)?.value || 0);
      if (!(amt > 0)) return alert('Enter ROI amount');
      const kid = (DB.users||[]).find(u => u.id === inv.kidId);
      if (!kid) return;
      inv.roi = (Number(inv.roi)||0) + amt;
      kid.balance = (Number(kid.balance)||0) + amt;
      kid.totalEarned = (Number(kid.totalEarned)||0) + amt;
      if (typeof saveData === 'function') saveData(DB);
      renderParentInvest();
      alert('ROI ₦'+amt+' added to kid balance as investment earnings.');
    }));
  }


  // Profile: show/hide invest form (only on Profile tab)
  document.getElementById('btn-open-invest')?.addEventListener('click', () => {
    const box = document.getElementById('kid-invest-box');
    if (box) box.classList.remove('hidden');
    try { renderKidInvest(); } catch (_) {}
  });
  document.getElementById('btn-close-invest')?.addEventListener('click', () => {
    document.getElementById('kid-invest-box')?.classList.add('hidden');
  });
  // When switching tabs, never leave invest form visible outside profile
  document.querySelectorAll('#screen-kid .dash-tab').forEach(tab => {
    tab.addEventListener('click', () => {
      if (tab.getAttribute('data-panel') !== 'profile') {
        document.getElementById('kid-invest-box')?.classList.add('hidden');
      } else {
        try { renderKidInvest(); } catch (_) {}
      }
      if (tab.getAttribute('data-panel') === 'withdraw') {
        try { renderKidInvest(); } catch (_) {}
      }
    });
  });

  // Hook into existing dashboard renders when possible
  const _rk = window.renderKidDashboard;
  if (typeof _rk === 'function') {
    window.renderKidDashboard = function() { _rk.apply(this, arguments); try { renderKidInvest(); } catch(_){} };
  } else {
    document.querySelector('.dash-tab[data-panel="profile"]')?.addEventListener('click', () => setTimeout(renderKidInvest, 50));
  }
  const _rp = window.renderParentDashboard;
  if (typeof _rp === 'function') {
    window.renderParentDashboard = function() { _rp.apply(this, arguments); try { renderParentInvest(); } catch(_){} };
  } else {
    document.querySelector('#screen-parent .dash-tab[data-panel="performance"]')?.addEventListener('click', () => setTimeout(renderParentInvest, 50));
  }
  setTimeout(() => { try { renderKidInvest(); renderParentInvest(); } catch(_){} }, 800);
})();

// Video player polish: ensure all catalog iframes unlock on play
(function featurePackVideoPolish() {
  function unlockIframe(id) {
    const iframe = document.getElementById(id);
    if (!iframe) return;
    iframe.setAttribute('allow', 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share');
    iframe.setAttribute('allowfullscreen', 'true');
    iframe.setAttribute('referrerpolicy', 'strict-origin-when-cross-origin');
  }
  ['youtube-player','draw-youtube-player','music-youtube-player','skills-youtube-player'].forEach(unlockIframe);
  // Re-bind play buttons if DOM ready late
  document.querySelectorAll('[id$="-video-play"], #btn-play-video, #btn-kid-play').forEach(btn => {
    btn.addEventListener('click', () => {
      setTimeout(() => {
        ['youtube-player','draw-youtube-player','music-youtube-player','skills-youtube-player'].forEach(id => {
          const iframe = document.getElementById(id);
          if (iframe && iframe.src && iframe.src.includes('youtube')) iframe.style.display = 'block';
        });
      }, 100);
    });
  });
})();

// =====================================================
// UX PACK: Activity pie wheel, bookshelf, avatars, invest chart
// =====================================================
(function uxPackWheelShelfChart() {
  const WHEEL_COLORS = ['#6366f1','#ec4899','#f59e0b','#22c55e','#06b6d4','#8b5cf6','#ef4444','#14b8a6','#f97316','#3b82f6','#a855f7','#84cc16'];

  function cooldownKey(kidId, actId) { return kidId + '::' + actId; }
  function ensureCooldowns() {
    DB.activityCooldowns = DB.activityCooldowns || {};
  }
  function isOnCooldown(kidId, actId) {
    ensureCooldowns();
    const until = DB.activityCooldowns[cooldownKey(kidId, actId)];
    return until && until > Date.now();
  }
  function setCooldown(kidId, actId, hours) {
    ensureCooldowns();
    DB.activityCooldowns[cooldownKey(kidId, actId)] = Date.now() + (hours || 24) * 3600 * 1000;
  }
  function clearCooldown(kidId, actId) {
    ensureCooldowns();
    delete DB.activityCooldowns[cooldownKey(kidId, actId)];
  }
  function isActivityDoneForKid(kidId, actId) {
    // Pending or approved recent report = "done" (missing pie). Rejected restores.
    const reports = (DB.reports || []).filter(r =>
      r.kidId === kidId && r.activityId === actId &&
      (r.status === 'pending' || r.status === 'approved')
    );
    if (!reports.length) return false;
    // If on cooldown OR has pending, treat as done/missing
    return isOnCooldown(kidId, actId) || reports.some(r => r.status === 'pending');
  }
  function availableActivities(filterCat) {
    const kidId = DB.currentUser && DB.currentUser.id;
    if (!kidId) return [];
    // Per-kid activity visibility
    const overrides = (DB.kidActivityOverrides && DB.kidActivityOverrides[kidId]) || {};
    return (DB.activities || []).filter(a => {
      if (filterCat !== 'all' && a.category !== filterCat) return false;
      // Per-kid remove: override disabled
      if (overrides[a.id] === false) return false;
      // Per-kid add can force include even if globally inactive
      if (overrides[a.id] === true) return true;
      return a.active !== false;
    }).map(a => ({
      ...a,
      _missing: isActivityDoneForKid(kidId, a.id)
    }));
  }
  function spinableActivities(filterCat) {
    return availableActivities(filterCat).filter(a => !a._missing);
  }

  let wheelState = { rotation: 0, spinning: false, slices: [], selectedId: null, filter: 'all' };

  function drawWheel() {
    const canvas = document.getElementById('activity-wheel-canvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const W = canvas.width, H = canvas.height;
    const cx = W/2, cy = H/2, R = Math.min(W,H)/2 - 12;
    ctx.clearRect(0,0,W,H);
    const acts = wheelState.slices;
    if (!acts.length) {
      ctx.fillStyle = '#e2e8f0';
      ctx.beginPath(); ctx.arc(cx,cy,R,0,Math.PI*2); ctx.fill();
      ctx.fillStyle = '#64748b'; ctx.font = '600 16px Nunito,sans-serif'; ctx.textAlign = 'center';
      ctx.fillText('No activities', cx, cy-6);
      ctx.font = '13px Nunito,sans-serif';
      ctx.fillText('Ask parent to add some', cx, cy+16);
      return;
    }
    const n = acts.length;
    const arc = (Math.PI * 2) / n;
    // base disc
    ctx.beginPath(); ctx.arc(cx,cy,R,0,Math.PI*2);
    ctx.fillStyle = '#f1f5f9'; ctx.fill();
    for (let i = 0; i < n; i++) {
      const start = wheelState.rotation + i * arc;
      const end = start + arc;
      const missing = !!acts[i]._missing;
      ctx.beginPath();
      ctx.moveTo(cx, cy);
      ctx.arc(cx, cy, R, start, end);
      ctx.closePath();
      if (missing) {
        // visible missing pie: hatched / dashed gap so kids see it was done
        ctx.fillStyle = '#e2e8f0';
        ctx.fill();
        ctx.save();
        ctx.clip();
        ctx.strokeStyle = '#94a3b8';
        ctx.lineWidth = 1.5;
        for (let g = -R; g < R * 2; g += 8) {
          ctx.beginPath();
          ctx.moveTo(cx - R + g, cy - R);
          ctx.lineTo(cx - R + g + R, cy + R);
          ctx.stroke();
        }
        ctx.restore();
        ctx.strokeStyle = '#cbd5e1';
        ctx.lineWidth = 2;
        ctx.stroke();
        // label muted
        const mid = start + arc/2;
        ctx.save();
        ctx.translate(cx, cy);
        ctx.rotate(mid);
        ctx.textAlign = 'right';
        ctx.fillStyle = '#94a3b8';
        ctx.font = 'bold 14px Nunito,sans-serif';
        const title = ((acts[i].title || '').slice(0, 16)) + ' ✓';
        ctx.fillText(title, R - 14, 4);
        ctx.restore();
      } else {
        ctx.fillStyle = WHEEL_COLORS[i % WHEEL_COLORS.length];
        ctx.fill();
        ctx.strokeStyle = 'rgba(255,255,255,0.85)';
        ctx.lineWidth = 2;
        ctx.stroke();
        const mid = start + arc/2;
        ctx.save();
        ctx.translate(cx, cy);
        ctx.rotate(mid);
        ctx.textAlign = 'right';
        ctx.fillStyle = '#fff';
        ctx.font = 'bold 15px Nunito,sans-serif';
        const title = (acts[i].title || '').slice(0, 20);
        ctx.fillText(title, R - 14, 4);
        ctx.restore();
      }
    }
    // outer ring
    ctx.beginPath(); ctx.arc(cx,cy,R,0,Math.PI*2);
    ctx.strokeStyle = 'rgba(15,23,42,0.15)'; ctx.lineWidth = 6; ctx.stroke();
    // centre hub
    ctx.beginPath(); ctx.arc(cx,cy,28,0,Math.PI*2);
    ctx.fillStyle = '#fff'; ctx.fill();
    ctx.strokeStyle = '#e2e8f0'; ctx.lineWidth = 2; ctx.stroke();
  }

  function showSelected(act) {
    const card = document.getElementById('wheel-selected-card');
    if (!card) return;
    if (!act) {
      card.innerHTML = '<p class="hint">Tap a coloured slice or spin, then choose an activity.</p>';
      return;
    }
    card.innerHTML = `
      <span class="cat-badge">${act.category || ''}</span>
      <h4 style="margin:0.4rem 0">${act.title}</h4>
      <p class="hint">${act.desc || ''}</p>
      <div class="reward" style="margin:0.4rem 0">${typeof formatMoney==='function' ? formatMoney(act.reward) : ('₦'+(act.reward||0))}</div>
      <button type="button" class="btn btn-primary" id="btn-wheel-done">Done</button>
    `;
    document.getElementById('btn-wheel-done')?.addEventListener('click', () => {
      if (typeof openReportModal === 'function') openReportModal(act.id);
    });
  }

  function refreshWheel(filterCat) {
    wheelState.filter = filterCat || wheelState.filter || 'all';
    // Include done activities as missing pies so kids see the gap
    wheelState.slices = availableActivities(wheelState.filter);
    if (wheelState.selectedId) {
      const sel = wheelState.slices.find(a => a.id === wheelState.selectedId);
      if (!sel || sel._missing) {
        wheelState.selectedId = null;
        showSelected(null);
      }
    }
    drawWheel();
    renderCooldownList();
  }

  function renderCooldownList() {
    const host = document.getElementById('wheel-cooldown-list');
    if (!host || !DB.currentUser) return;
    ensureCooldowns();
    const kidId = DB.currentUser.id;
    const rows = Object.keys(DB.activityCooldowns || {})
      .filter(k => k.startsWith(kidId + '::') && DB.activityCooldowns[k] > Date.now())
      .map(k => {
        const actId = k.split('::')[1];
        const act = (DB.activities || []).find(a => a.id === actId);
        const left = Math.max(0, DB.activityCooldowns[k] - Date.now());
        const hrs = Math.ceil(left / 3600000);
        return { act, hrs, actId };
      });
    host.innerHTML = rows.length
      ? '<p class="hint"><strong>Resting (24h)</strong></p>' + rows.map(r =>
          `<div class="report-item"><div class="meta">Back in ~${r.hrs}h</div><strong>${(r.act && r.act.title) || r.actId}</strong></div>`
        ).join('')
      : '';
  }

  function playWheelTick(freq) {
    if (window._7kWheelSoundOn === false) return;
    try {
      const Ctx = window.AudioContext || window.webkitAudioContext;
      if (!Ctx) return;
      if (!window._wheelAudioCtx) window._wheelAudioCtx = new Ctx();
      const ctx = window._wheelAudioCtx;
      if (ctx.state === 'suspended') ctx.resume();
      const o = ctx.createOscillator();
      const g = ctx.createGain();
      o.type = 'triangle';
      o.frequency.value = freq || 520;
      g.gain.value = 0.0001;
      o.connect(g); g.connect(ctx.destination);
      const now = ctx.currentTime;
      g.gain.exponentialRampToValueAtTime(0.08, now + 0.01);
      g.gain.exponentialRampToValueAtTime(0.0001, now + 0.07);
      o.start(now); o.stop(now + 0.08);
    } catch (_) {}
  }

  function speakWheelPrompt(activityTitle) {
    try {
      if (window._7kWheelSoundOn === false) return;
      if (!('speechSynthesis' in window)) return;
      window.speechSynthesis.cancel();
      const title = activityTitle || 'this activity';
      const u = new SpeechSynthesisUtterance(
        'You landed on ' + title + '. Have you done this activity yet? If yes, tap report activity. If not, you can spin again.'
      );
      u.rate = 0.92;
      u.pitch = 1.15;
      const voices = window.speechSynthesis.getVoices() || [];
      const kidVoice = voices.find(v => /child|kids|samantha|google us english|female/i.test(v.name)) || voices[0];
      if (kidVoice) u.voice = kidVoice;
      window.speechSynthesis.speak(u);
    } catch (_) {}
  }

  function spinWheel() {
    if (wheelState.spinning || !wheelState.slices.length) return;
    wheelState.spinning = true;
    const extra = Math.PI * 4 + Math.random() * Math.PI * 2;
    const start = wheelState.rotation;
    const t0 = performance.now();
    const dur = 2200;
    let lastTick = 0;
    function frame(t) {
      const p = Math.min(1, (t - t0) / dur);
      const ease = 1 - Math.pow(1 - p, 3);
      wheelState.rotation = start + extra * ease;
      drawWheel();
      // friendly tick sounds while spinning (faster at start, slower near stop)
      const tickEvery = 40 + p * 120;
      if (t - lastTick > tickEvery) {
        lastTick = t;
        playWheelTick(420 + (1 - p) * 280);
      }
      if (p < 1) requestAnimationFrame(frame);
      else {
        wheelState.spinning = false;
        playWheelTick(660); // stop chime
        setTimeout(() => playWheelTick(880), 90);
        // select slice under the top pointer (angle -PI/2 relative to rotation)
        const n = wheelState.slices.length;
        const arc = (Math.PI * 2) / n;
        let ang = (-Math.PI/2 - wheelState.rotation) % (Math.PI*2);
        if (ang < 0) ang += Math.PI*2;
        const idx = Math.floor(ang / arc) % n;
        let act = wheelState.slices[idx];
        // If landed on a missing (done) pie, step to nearest available slice
        if (act && act._missing) {
          let found = null;
          for (let step = 1; step < n; step++) {
            const a1 = wheelState.slices[(idx + step) % n];
            const a2 = wheelState.slices[(idx - step + n) % n];
            if (a1 && !a1._missing) { found = a1; break; }
            if (a2 && !a2._missing) { found = a2; break; }
          }
          act = found;
        }
        if (act && !act._missing) {
          wheelState.selectedId = act.id;
          showSelected(act);
          speakWheelPrompt(act.title || act.name || 'this activity');
        } else {
          wheelState.selectedId = null;
          showSelected(null);
          const card = document.getElementById('wheel-selected-card');
          if (card) card.innerHTML = '<p class="hint">That activity is already done (missing pie). Spin again or wait for parent review.</p>';
        }
      }
    }
    requestAnimationFrame(frame);
  }

  function pickSliceFromClick(e) {
    const canvas = document.getElementById('activity-wheel-canvas');
    if (!canvas || !wheelState.slices.length) return;
    const rect = canvas.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width * canvas.width;
    const y = (e.clientY - rect.top) / rect.height * canvas.height;
    const cx = canvas.width/2, cy = canvas.height/2;
    const dx = x - cx, dy = y - cy;
    const dist = Math.hypot(dx, dy);
    const R = Math.min(canvas.width, canvas.height)/2 - 12;
    if (dist < 40 || dist > R) return;
    let ang = Math.atan2(dy, dx) - wheelState.rotation;
    while (ang < 0) ang += Math.PI*2;
    while (ang >= Math.PI*2) ang -= Math.PI*2;
    const n = wheelState.slices.length;
    const idx = Math.floor(ang / ((Math.PI*2)/n)) % n;
    const act = wheelState.slices[idx];
    if (!act) return;
    if (act._missing) {
      showSelected(null);
      const card = document.getElementById('wheel-selected-card');
      if (card) card.innerHTML = `<p class="hint"><strong>${act.title}</strong> is already done — missing pie until parent approves or rejects.</p>`;
      return;
    }
    wheelState.selectedId = act.id;
    showSelected(act);
  }

  // Wrap original grid renderer
  const _origRenderActivitiesGrid = typeof renderActivitiesGrid === 'function' ? renderActivitiesGrid : null;
  window.renderActivitiesGrid = function(filterCat) {
    if (_origRenderActivitiesGrid) {
      try { _origRenderActivitiesGrid(filterCat); } catch (_) {}
    }
    refreshWheel(filterCat || 'all');
  };

  // After successful report submit — set 24h cooldown (hook existing button)
  const _submitBtn = document.getElementById('btn-submit-report');
  if (_submitBtn && !_submitBtn._wheelHooked) {
    _submitBtn._wheelHooked = true;
    _submitBtn.addEventListener('click', () => {
      // run after the original handler in next tick
      setTimeout(() => {
        try {
          if (!DB.currentUser || !currentReportActId) return;
          // if last report is pending for this activity, apply cooldown
          const last = (DB.reports || []).slice().reverse().find(r =>
            r.kidId === DB.currentUser.id && r.activityId === currentReportActId
          );
          if (last && last.status === 'pending') {
            setCooldown(DB.currentUser.id, currentReportActId, 24);
            if (typeof saveData === 'function') saveData(DB);
            refreshWheel(wheelState.filter);
            // spin celebration
            wheelState.rotation += Math.PI * 0.35;
            drawWheel();
            showSelected(null);
          }
        } catch (_) {}
      }, 50);
    });
  }

  document.getElementById('btn-spin-wheel')?.addEventListener('click', spinWheel);
  document.getElementById('activity-wheel-canvas')?.addEventListener('click', pickSliceFromClick);

  // Parent restore cooldowns
  function renderParentCooldowns() {
    const host = document.getElementById('parent-cooldown-list');
    if (!host || !DB.currentUser || DB.currentUser.role !== 'parent') return;
    ensureCooldowns();
    const kids = DB.currentUser.linkedKids || [];
    const items = [];
    Object.keys(DB.activityCooldowns || {}).forEach(k => {
      if (DB.activityCooldowns[k] <= Date.now()) return;
      const [kidId, actId] = k.split('::');
      if (kids.length && !kids.includes(kidId)) return;
      const kid = (DB.users || []).find(u => u.id === kidId);
      const act = (DB.activities || []).find(a => a.id === actId);
      items.push({ k, kidId, actId, kid, act, until: DB.activityCooldowns[k] });
    });
    host.innerHTML = items.length ? items.map(it => `
      <div class="report-item">
        <div class="meta">${(it.kid && it.kid.fullName) || it.kidId} · until ${new Date(it.until).toLocaleString()}</div>
        <strong>${(it.act && it.act.title) || it.actId}</strong>
        <div style="margin-top:0.4rem"><button type="button" class="btn btn-sm btn-primary" data-restore-cd="${it.k}">Push back to wheel</button></div>
      </div>
    `).join('') : '<p class="hint">No activities on cooldown for linked kids.</p>';
    host.querySelectorAll('[data-restore-cd]').forEach(btn => {
      btn.addEventListener('click', () => {
        delete DB.activityCooldowns[btn.dataset.restoreCd];
        if (typeof saveData === 'function') saveData(DB);
        renderParentCooldowns();
        alert('Activity restored to the kid’s wheel.');
      });
    });
  }

  // Bookshelf rendering for library
  const _origLibList = typeof renderLibraryList === 'function' ? renderLibraryList : null;
  window.renderLibraryList = function(filterSubject) {
    if (_origLibList) _origLibList(filterSubject);
    const list = document.getElementById('library-list');
    if (!list) return;
    // restyle cards into books
    list.classList.add('bookshelf-grid');
    list.querySelectorAll('.activity-card').forEach((card, i) => {
      card.classList.add('shelf-book');
      const hues = [210, 340, 25, 150, 270, 190, 45, 320];
      card.style.setProperty('--book-hue', hues[i % hues.length]);
    });
  };

  const _origBooksShelf = typeof renderBooksShelf === 'function' ? renderBooksShelf : null;
  if (_origBooksShelf) {
    window.renderBooksShelf = function() {
      _origBooksShelf();
      const grid = document.getElementById('books-shelf-grid');
      if (!grid) return;
      grid.classList.add('bookshelf-grid');
      grid.querySelectorAll('.activity-card, [class*="book"]').forEach((card, i) => {
        card.classList.add('shelf-book');
        const hues = [200, 330, 30, 160, 280, 15, 50, 300];
        card.style.setProperty('--book-hue', hues[i % hues.length]);
      });
    };
  }

  // Fewer larger avatars
  const FEW_AVATARS = ['🧒', '👧', '👦', '🦸', '🦸‍♀️', '🐱', '🦁', '⭐'];
  function renderLeanAvatars() {
    const host = document.getElementById('avatar-picker');
    if (!host || !DB.currentUser) return;
    const current = DB.currentUser.avatarPreset || '';
    host.classList.add('avatar-grid-lean');
    host.innerHTML = FEW_AVATARS.map(em =>
      `<button type="button" class="avatar-choice lean${current === em ? ' selected' : ''}" data-avatar="${em}">${em}</button>`
    ).join('');
    host.querySelectorAll('.avatar-choice').forEach(btn => {
      btn.addEventListener('click', () => {
        const u = DB.users.find(x => x.id === DB.currentUser.id);
        if (!u) return;
        u.avatarPreset = btn.dataset.avatar;
        const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="160" height="160"><rect width="160" height="160" rx="80" fill="#e0f2fe"/><text x="80" y="105" font-size="92" text-anchor="middle">${btn.dataset.avatar}</text></svg>`;
        u.avatar = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg);
        DB.currentUser = u;
        if (typeof saveData === 'function') saveData(DB);
        if (typeof renderKidProfile === 'function') renderKidProfile();
        renderLeanAvatars();
      });
    });
  }

  // Investment line chart
  function drawInvestChart(kidId) {
    const canvas = document.getElementById('invest-line-chart');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const W = canvas.width, H = canvas.height;
    ctx.clearRect(0,0,W,H);
    ctx.fillStyle = '#0f172a';
    ctx.fillRect(0,0,W,H);
    DB.investments = DB.investments || [];
    const rows = DB.investments
      .filter(x => x.kidId === kidId && (x.status === 'approved' || x.roi))
      .slice()
      .sort((a,b) => new Date(a.approvedAt || a.createdAt) - new Date(b.approvedAt || b.createdAt));
    // build cumulative series
    let inv = 0, roi = 0;
    const pts = [{ t: Date.now() - 7*864e5, inv: 0, roi: 0 }];
    rows.forEach(r => {
      inv += Number(r.amount) || 0;
      roi += Number(r.roi) || 0;
      pts.push({ t: new Date(r.approvedAt || r.createdAt).getTime(), inv, roi });
    });
    if (pts.length === 1) pts.push({ t: Date.now(), inv: 0, roi: 0 });
    const pad = 36;
    const minT = pts[0].t, maxT = pts[pts.length-1].t || Date.now();
    const maxY = Math.max(1, ...pts.map(p => Math.max(p.inv, p.roi)));
    function x(t) { return pad + ((t - minT) / Math.max(1, maxT - minT)) * (W - pad*2); }
    function y(v) { return H - pad - (v / maxY) * (H - pad*2); }
    // grid
    ctx.strokeStyle = 'rgba(148,163,184,0.25)'; ctx.lineWidth = 1;
    for (let i = 0; i < 4; i++) {
      const gy = pad + i * ((H-pad*2)/3);
      ctx.beginPath(); ctx.moveTo(pad, gy); ctx.lineTo(W-pad, gy); ctx.stroke();
    }
    function strokeSeries(key, color) {
      ctx.beginPath();
      pts.forEach((p, i) => {
        const px = x(p.t), py = y(p[key]);
        if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
      });
      ctx.strokeStyle = color; ctx.lineWidth = 3; ctx.stroke();
      pts.forEach(p => {
        ctx.beginPath(); ctx.arc(x(p.t), y(p[key]), 4, 0, Math.PI*2);
        ctx.fillStyle = color; ctx.fill();
      });
    }
    strokeSeries('inv', '#38bdf8');
    strokeSeries('roi', '#4ade80');
    ctx.fillStyle = '#94a3b8'; ctx.font = '12px Nunito,sans-serif';
    ctx.fillText('Invested', pad, 18);
    ctx.fillStyle = '#38bdf8'; ctx.fillRect(pad+58, 8, 18, 4);
    ctx.fillStyle = '#94a3b8'; ctx.fillText('ROI', pad+90, 18);
    ctx.fillStyle = '#4ade80'; ctx.fillRect(pad+118, 8, 18, 4);
  }

  // Enhance renderKidInvest to draw chart
  const _prevKidInvest = typeof renderKidInvest === 'function' ? renderKidInvest : null;
  // renderKidInvest is inside IIFE - call via periodic enhancement
  function enhanceInvestRender() {
    if (!DB.currentUser || DB.currentUser.role !== 'kid') return;
    drawInvestChart(DB.currentUser.id);
  }

  // Parent invest: already in feature pack — reinforce linked-only
  const _prevParentDash = window.renderParentDashboard;
  if (typeof _prevParentDash === 'function') {
    window.renderParentDashboard = function() {
      _prevParentDash.apply(this, arguments);
      try { renderParentCooldowns(); } catch(_){}
    };
  }

  const _prevKidDash = window.renderKidDashboard;
  if (typeof _prevKidDash === 'function') {
    window.renderKidDashboard = function() {
      _prevKidDash.apply(this, arguments);
      try {
        refreshWheel('all');
        renderLeanAvatars();
        enhanceInvestRender();
      } catch(_){}
    };
  }

  document.querySelectorAll('#screen-kid .dash-tab').forEach(tab => {
    tab.addEventListener('click', () => {
      const panel = tab.getAttribute('data-panel');
      if (panel === 'activities') setTimeout(() => refreshWheel(wheelState.filter), 30);
      if (panel === 'profile') setTimeout(renderLeanAvatars, 30);
      if (panel === 'withdraw') setTimeout(enhanceInvestRender, 40);
      if (panel === 'library') setTimeout(() => { if (typeof renderLibrary === 'function') renderLibrary(); }, 40);
      if (panel === 'books') setTimeout(() => { if (typeof renderBooksShelf === 'function') renderBooksShelf(); }, 40);
    });
  });
  document.querySelectorAll('#screen-parent .dash-tab').forEach(tab => {
    tab.addEventListener('click', () => {
      if (tab.getAttribute('data-panel') === 'performance') setTimeout(renderParentCooldowns, 40);
    });
  });

  // Category filter also refreshes wheel
  document.getElementById('category-filters')?.addEventListener('click', (e) => {
    const btn = e.target.closest('.cat-btn');
    if (!btn) return;
    setTimeout(() => refreshWheel(btn.dataset.cat || 'all'), 20);
  });

  setTimeout(() => {
    try {
      refreshWheel('all');
      renderLeanAvatars();
      enhanceInvestRender();
      renderParentCooldowns();
    } catch(_){}
  }, 600);
})();

// =====================================================
// Billing: kid-tied premium + payment history + trial copy
// =====================================================
(function billingKidPaymentsPack() {
  async function loadParentPaymentHistory() {
    const host = document.getElementById('parent-payments-list');
    if (!host) return;
    const token = localStorage.getItem('sevenk_jwt') || localStorage.getItem('7k_token');
    if (!token) {
      host.innerHTML = '<p class="hint">Sign in as parent to see payments.</p>';
      return;
    }
    try {
      const res = await fetch('/api/billing/subscriptions', {
        headers: { Authorization: 'Bearer ' + token }
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data.error || 'Could not load');
      const subs = (data.subscriptions || []).slice().sort((a, b) =>
        new Date(b.paidAt || b.createdAt || 0) - new Date(a.paidAt || a.createdAt || 0)
      );
      const success = subs.filter(s => s.status === 'active' || s.paidAt || s.paystackStatus === 'success');
      if (!success.length) {
        host.innerHTML = '<p class="hint">No successful Paystack payments yet. Subscribe for a child below.</p>';
        return;
      }
      host.innerHTML = success.map(s => {
        const kid = (DB.users || []).find(u => u.id === s.kidId);
        const kidLabel = kid ? kid.fullName : (s.kidId ? ('Kid ' + String(s.kidId).slice(0, 8)) : 'All / unassigned seat');
        const when = s.paidAt || s.createdAt || s.startsOn;
        const dateStr = when ? new Date(when).toLocaleString() : '—';
        const amt = s.amount != null ? (Number(s.amount) / 100).toFixed(2) + ' ' + (s.currency || '') : '';
        return `<div class="report-item">
          <div class="meta">✓ Paid successfully · ${dateStr}</div>
          <strong>${kidLabel}</strong>
          <div class="hint">${s.startsOn || ''} → ${s.endsOn || ''} ${amt ? '· ' + amt : ''} ${s.paystackRef ? '· Ref ' + s.paystackRef : ''}</div>
        </div>`;
      }).join('');
    } catch (e) {
      host.innerHTML = '<p class="hint">' + (e.message || 'Could not load payments') + '</p>';
    }
  }

  // Require at least one kid selected before Paystack
  const _start = typeof startParentPremiumCheckout === 'function' ? startParentPremiumCheckout : null;
  if (_start) {
    window.startParentPremiumCheckout = async function() {
      const checks = [...document.querySelectorAll('#parent-premium-kid-checks input[type=checkbox]:checked')];
      const status = document.getElementById('parent-premium-action-status');
      if (!checks.length) {
        if (status) status.textContent = 'Select at least one child — premium is tied to kid account(s).';
        return;
      }
      return _start.apply(this, arguments);
    };
  }

  // Also wrap button click to validate kid selection for alternate handlers
  document.getElementById('btn-parent-subscribe-premium')?.addEventListener('click', (e) => {
    const checks = [...document.querySelectorAll('#parent-premium-kid-checks input[type=checkbox]:checked, input[name="premium-kid"]:checked')];
    if (document.getElementById('parent-premium-kid-checks') && checks.length === 0) {
      const status = document.getElementById('parent-premium-action-status');
      if (status) status.textContent = 'Select the child or children this payment covers.';
    }
  }, true);

  const _loadSubs = typeof loadParentSubscriptions === 'function' ? loadParentSubscriptions : null;
  if (_loadSubs) {
    window.loadParentSubscriptions = async function() {
      await _loadSubs.apply(this, arguments);
      try { await loadParentPaymentHistory(); } catch (_) {}
    };
  }

  document.querySelector('[data-panel="parent-premium"]')?.addEventListener('click', () => {
    setTimeout(() => { loadParentPaymentHistory(); if (typeof loadParentSubscriptions === 'function') loadParentSubscriptions(); }, 50);
  });

  setTimeout(loadParentPaymentHistory, 1200);
})();

// =====================================================
// UX PACK 2: 3D wheel, books/lang filter, Scrabble, triangle,
// arena join 20s, clear reports/exams, collapsible withdrawals
// =====================================================
(function uxPack2WheelScrabbleArena() {
  // ---- English-only books helper ----
  const MATH_BOOK_RE = /math|maths|algebra|geometry|arithmetic|numeracy|fraction|calculus|trigonometry/i;
  const LANG_SUBJECT_RE = /english|language|french|spanish|igbo|yoruba|hausa|efik|chinese|literacy|phonics|grammar|reading|story|character/i;
  function isMathBook(b) {
    const s = [b.subject, b.title, b.category, b.topic].filter(Boolean).join(' ');
    return MATH_BOOK_RE.test(s);
  }
  function isEnglishBook(b) {
    if (isMathBook(b)) return false;
    const s = [b.subject, b.title, b.category].filter(Boolean).join(' ');
    if (/english|story|character|literacy|phonics|grammar|reading/i.test(s)) return true;
    // default story books without math
    return !/science|biology|geography|history|astronomy|computer|coding|physics|chemistry/i.test(s);
  }
  function isLanguageBook(b) {
    if (isMathBook(b)) return false;
    const s = [b.subject, b.title, b.category].filter(Boolean).join(' ');
    return LANG_SUBJECT_RE.test(s);
  }

  // Wrap library list
  const _lib = typeof renderLibraryList === 'function' ? renderLibraryList : null;
  if (_lib) {
    window.renderLibraryList = function(filterSubject) {
      const backup = DB.books;
      try {
        DB.books = (DB.books || []).filter(isEnglishBook);
        _lib(filterSubject);
      } finally {
        DB.books = backup;
      }
      const list = document.getElementById('library-list');
      if (list) {
        list.classList.add('bookshelf-grid');
        list.querySelectorAll('.activity-card').forEach((c, i) => {
          c.classList.add('shelf-book');
          c.style.setProperty('--book-hue', [210, 340, 25, 150, 270][i % 5]);
        });
      }
    };
  }
  const _shelf = typeof renderBooksShelf === 'function' ? renderBooksShelf : null;
  if (_shelf) {
    window.renderBooksShelf = function() {
      const backup = DB.books;
      try {
        DB.books = (DB.books || []).filter(isEnglishBook);
        _shelf();
      } finally {
        DB.books = backup;
      }
      const grid = document.getElementById('books-shelf-grid');
      if (grid) {
        grid.classList.add('bookshelf-grid');
        grid.querySelectorAll('.activity-card, .shelf-book').forEach((c, i) => {
          c.classList.add('shelf-book');
          c.style.setProperty('--book-hue', [200, 330, 30, 160, 280][i % 5]);
        });
      }
    };
  }
  // Languages panel books
  function filterLangBooksDom() {
    const list = document.getElementById('lang-books-list');
    if (!list) return;
    // re-render soft: hide non-language cards if present
    list.querySelectorAll('.activity-card, .shelf-book').forEach(card => {
      const txt = card.textContent || '';
      if (MATH_BOOK_RE.test(txt) || /science|biology|geography|math/i.test(txt)) {
        card.style.display = 'none';
      }
    });
  }
  document.querySelector('.dash-tab[data-panel="languages"]')?.addEventListener('click', () => setTimeout(filterLangBooksDom, 80));

  // ---- Clear exam attempts ----
  document.getElementById('btn-clear-exam-attempts')?.addEventListener('click', () => {
    if (!DB.currentUser) return;
    if (!confirm('Clear your recent exam attempts from this device view?')) return;
    const uid = DB.currentUser.id;
    DB.examAttempts = (DB.examAttempts || []).filter(a => a.userId !== uid && a.kidId !== uid);
    if (typeof saveData === 'function') saveData(DB);
    const hist = document.getElementById('exam-history');
    if (hist) hist.innerHTML = '<p class="hint">Recent attempts cleared.</p>';
    alert('Exam attempts cleared.');
  });

  // ---- Clear reports ----
  document.getElementById('btn-clear-kid-reports')?.addEventListener('click', () => {
    if (!DB.currentUser) return;
    if (!confirm('Clear your submitted reports list?')) return;
    const uid = DB.currentUser.id;
    DB.reports = (DB.reports || []).filter(r => r.kidId !== uid);
    if (typeof saveData === 'function') saveData(DB);
    if (typeof renderKidReports === 'function') renderKidReports();
  });

  // ---- Collapsible withdrawals ----
  const _rw = typeof renderKidWithdrawals === 'function' ? renderKidWithdrawals : null;
  if (_rw) {
    window.renderKidWithdrawals = function() {
      _rw.apply(this, arguments);
      const list = document.getElementById('kid-withdrawals-list');
      if (!list) return;
      list.querySelectorAll('.report-item').forEach((item, i) => {
        if (item.dataset.collapseWired) return;
        item.dataset.collapseWired = '1';
        item.classList.add('collapse-item');
        const head = document.createElement('button');
        head.type = 'button';
        head.className = 'collapse-toggle';
        const strong = item.querySelector('strong');
        const meta = item.querySelector('.meta');
        head.innerHTML = `<span>${(strong && strong.textContent) || 'Withdrawal'} · ${(meta && meta.textContent) || ''}</span> <span class="chev">▾</span>`;
        const body = document.createElement('div');
        body.className = 'collapse-body';
        while (item.firstChild) body.appendChild(item.firstChild);
        item.appendChild(head);
        item.appendChild(body);
        if (i > 0) item.classList.add('collapsed');
        head.addEventListener('click', () => item.classList.toggle('collapsed'));
      });
    };
  }

  // ---- 3D bigger wheel polish (override draw if canvas exists) ----
  const canvas = document.getElementById('activity-wheel-canvas');
  if (canvas) {
    canvas.classList.add('wheel-3d');
  }

  // ---- Full Scrabble board (15×15) ----
  const LETTER_VAL = { A:1,B:3,C:3,D:2,E:1,F:4,G:2,H:4,I:1,J:8,K:5,L:1,M:3,N:1,O:1,P:3,Q:10,R:1,S:1,T:1,U:1,V:4,W:4,X:8,Y:4,Z:10 };
  // Standard bag (100 tiles including 2 blanks)
  const BAG_LETTERS = (
    'E'.repeat(12)+'A'.repeat(9)+'I'.repeat(9)+'O'.repeat(8)+'N'.repeat(6)+'R'.repeat(6)+'T'.repeat(6)+
    'L'.repeat(4)+'S'.repeat(4)+'U'.repeat(4)+'D'.repeat(4)+'G'.repeat(3)+
    'B'.repeat(2)+'C'.repeat(2)+'M'.repeat(2)+'P'.repeat(2)+
    'F'.repeat(2)+'H'.repeat(2)+'V'.repeat(2)+'W'.repeat(2)+'Y'.repeat(2)+
    'K'+'J'+'X'+'Q'+'Z'+'??'
  ).split('');
  // Expanded kid-friendly dictionary + meanings
  const SCRABBLE_MEANINGS = {
    CAT:'A small furry pet that says meow.', DOG:'A friendly pet that barks and wags its tail.',
    SUN:'The bright star that gives us light and heat.', MOON:'The round light we see in the night sky.',
    STAR:'A shining point of light in the night sky.', BOOK:'Pages with words or pictures to read.',
    READ:'To look at words and understand them.', PLAY:'To have fun with games or toys.',
    HOME:'The place where you live with family.', LOVE:'A strong warm feeling for someone.',
    KIND:'Being nice and helpful to others.', HAPPY:'Feeling joy and smiles.',
    LEARN:'To gain new knowledge or skill.', SCHOOL:'A place where children learn.',
    FRIEND:'Someone you like and trust.', FAMILY:'Parents, brothers, sisters and relatives.',
    WATER:'Clear liquid we drink and use to wash.', MUSIC:'Sounds arranged to be pleasant.',
    DREAM:'Pictures and stories in your mind while sleeping.', LIGHT:'What helps us see in the dark.',
    PEACE:'Calm and quiet without fighting.', HOPE:'Believing good things can happen.',
    BRAVE:'Facing fear with courage.', TRUTH:'What is real and honest.',
    HEART:'The organ that pumps blood; also means love.', SMILE:'A happy look on your face.',
    DANCE:'Moving your body to music.', SING:'Making music with your voice.',
    WRITE:'To put words on paper or screen.', STORY:'A tale about people or events.',
    APPLE:'A round fruit, often red or green.', BREAD:'Food made from flour and baked.',
    HOUSE:'A building where people live.', RIVER:'A large stream of water flowing to the sea.',
    OCEAN:'A very large body of salt water.', PLANT:'A living thing that grows from the ground.',
    EARTH:'The planet we live on.', SPACE:'The area beyond Earth among the stars.',
    CHILD:'A young person.', PARENT:'A mother or father.', TEACHER:'A person who helps you learn.',
    TREE:'A tall plant with a trunk and leaves.', BIRD:'An animal with feathers that can fly.',
    FISH:'An animal that lives in water and has fins.', BALL:'A round object used in games.',
    GAME:'An activity with rules for fun.', WORD:'A unit of language with meaning.',
    LETTER:'A written character in the alphabet.', SCORE:'Points won in a game.',
    GREEN:'The colour of grass and leaves.', BLUE:'The colour of a clear sky.',
    RED:'The colour of ripe apples or stop signs.', OPEN:'Not closed; ready to use.',
    CLOSE:'To shut something.', HELP:'To make work easier for someone.',
    GOOD:'Pleasant, kind, or of high quality.', BEST:'Better than all others.',
    TIME:'Seconds, minutes, hours that pass.', DAY:'The time when it is light outside.',
    NIGHT:'The time when it is dark outside.', YEAR:'Twelve months; a full cycle of seasons.',
    FOOD:'What we eat to stay strong and healthy.', MILK:'A white drink from cows or plants.',
    RICE:'A grain often cooked as a meal.', CAKE:'A sweet baked dessert.',
    JUMP:'To push yourself up into the air.', RUN:'To move quickly on your feet.',
    WALK:'To move on foot at a steady pace.', SIT:'To rest on a chair or the ground.',
    LOOK:'To turn your eyes toward something.', LISTEN:'To pay attention to sounds.',
    SPEAK:'To say words out loud.', SHARE:'To let others use or have some of yours.',
    CLEAN:'Free from dirt; to remove dirt.', DIRTY:'Covered with mud or stains.',
    BIG:'Large in size.', SMALL:'Little in size.', FAST:'Moving quickly.', SLOW:'Not fast.',
    HOT:'Having a high temperature.', COLD:'Having a low temperature.',
    YES:'A word that means agreement.', NO:'A word that means refusal.',
    AND:'A word that joins ideas together.', THE:'A common word before a noun.',
    FOR:'A word showing purpose or benefit.', WITH:'Together or using something.',
    FROM:'Starting at a place or time.', INTO:'Moving to the inside of something.',
    OVER:'Above or across something.', UNDER:'Below something.',
    AFTER:'Later than a time or event.', BEFORE:'Earlier than a time or event.',
    ABOUT:'Concerning a topic.', AGAIN:'One more time.', ALWAYS:'At all times.',
    NEVER:'Not at any time.', OFTEN:'Many times.', SOMETIMES:'Now and then.',
    PLEASE:'A polite word when asking.', THANKS:'A word to show gratitude.',
    SORRY:'A word used when you feel regret.', HELLO:'A greeting when you meet someone.',
    GOODBYE:'A word said when leaving.', NAME:'What a person or thing is called.',
    AGE:'How many years someone has lived.', BOY:'A male child.', GIRL:'A female child.',
    MAN:'An adult male.', WOMAN:'An adult female.', BABY:'A very young child.',
    HAND:'The part of the body at the end of the arm.', FOOT:'The part of the body you stand on.',
    HEAD:'The top part of the body with the brain.', EYE:'The organ used for seeing.',
    EAR:'The organ used for hearing.', NOSE:'The part of the face used for smelling.',
    MOUTH:'The opening used for speaking and eating.', TOOTH:'A hard white part in the mouth.',
    HAIR:'Threads that grow on the head.', SKIN:'The outer covering of the body.',
    SHIRT:'Clothing worn on the upper body.', SHOE:'Footwear that protects the foot.',
    HAT:'A covering worn on the head.', BAG:'A container used to carry things.',
    BOX:'A container with straight sides.', DOOR:'A movable barrier for an entrance.',
    WINDOW:'An opening in a wall that lets in light.', ROOM:'A space inside a building.',
    BED:'Furniture used for sleeping.', CHAIR:'Furniture used for sitting.',
    TABLE:'Furniture with a flat top for placing things.', CUP:'A small container for drinking.',
    PLATE:'A flat dish for food.', SPOON:'A tool used for eating soft food.',
    FORK:'A tool with prongs used for eating.', KNIFE:'A tool with a blade for cutting.',
    CAR:'A vehicle with four wheels.', BUS:'A large vehicle that carries many people.',
    BIKE:'A two-wheeled vehicle you pedal.', TRAIN:'Vehicles linked together on tracks.',
    BOAT:'A vehicle that travels on water.', PLANE:'A vehicle that flies in the air.',
    ROAD:'A path for cars and buses.', CITY:'A large town with many buildings.',
    TOWN:'A place smaller than a city where people live.', FARM:'Land used to grow food or keep animals.',
    PARK:'An open area for play and nature.', ZOO:'A place where animals are kept for people to see.',
    BEACH:'Sandy land beside the sea.', HILL:'A raised area of land, smaller than a mountain.',
    RAIN:'Water falling from clouds.', SNOW:'Soft white flakes of frozen water.',
    WIND:'Moving air.', CLOUD:'A mass of water drops in the sky.',
    STORM:'Bad weather with strong wind and rain.', FIRE:'Heat and light from burning.',
    STONE:'A hard piece of rock.', SAND:'Tiny grains of rock found on beaches.',
    GOLD:'A shiny yellow metal.', SILVER:'A shiny grey-white metal.',
    PAPER:'Thin material used for writing or drawing.', PEN:'A tool that writes with ink.',
    PENCIL:'A tool that writes with a graphite core.', DRAW:'To make a picture with lines.',
    COLOUR:'What makes things look red, blue, green, etc.', NUMBER:'A symbol used for counting.',
    COUNT:'To say numbers in order.', ADD:'To put numbers together.',
    MATH:'The study of numbers and shapes.', SCIENCE:'The study of how the world works.',
    ART:'Creative work like drawing or painting.', SONG:'Music with words that you can sing.',
    TEAM:'A group working or playing together.', WIN:'To be first or best in a contest.',
    LOSE:'To not win a game or contest.', TRY:'To make an effort to do something.',
    WORK:'Activity done to achieve a goal.', REST:'To stop work and relax.',
    SLEEP:'To rest with eyes closed, usually at night.', WAKE:'To stop sleeping.',
    EAT:'To put food in your mouth and swallow.', DRINK:'To take liquid into your mouth.',
    COOK:'To prepare food with heat.', WASH:'To clean with water.',
    BRUSH:'To clean or tidy with a brush.', COMB:'A tool used to tidy hair.',
    GIFT:'Something given to someone for free.', TOY:'An object children play with.',
    DOLL:'A toy that looks like a person.', BALL:'A round object used in many games.',
    KITE:'A light frame flown in the wind on a string.', PUZZLE:'A game of fitting pieces together.',
    QUIZ:'A set of questions to test knowledge.', EXAM:'A formal test of learning.',
    MARK:'A score given for work.', PRIZE:'A reward for winning.',
    COIN:'A metal piece of money.', NOTE:'Paper money or a short written message.',
    BANK:'A place that keeps money safely.', SHOP:'A place where things are sold.',
    BUY:'To get something by paying money.', SELL:'To give something for money.',
    PRICE:'How much something costs.', FREE:'Costing nothing; or not locked.',
    SAFE:'Protected from harm.', CARE:'To look after someone or something.',
    SHARE:'To use or enjoy something with others.', RULE:'A guide for how to behave.',
    FAIR:'Treating everyone equally.', HONEST:'Telling the truth.',
    POLITE:'Showing good manners.', QUIET:'Making little or no noise.',
    LOUD:'Making a lot of noise.', SOFT:'Easy to press; not hard.',
    HARD:'Firm and not easy to bend or break.', SMOOTH:'Even and without bumps.',
    ROUGH:'Not smooth; having an uneven surface.', SHARP:'Having a fine edge that can cut.',
    ROUND:'Shaped like a circle or ball.', SQUARE:'A shape with four equal sides.',
    LINE:'A long thin mark.', DOT:'A small round mark.',
    PAGE:'One side of a sheet in a book.', COVER:'The outer part of a book or to protect.',
    TITLE:'The name of a book, song, or story.', AUTHOR:'A person who writes a book.',
    READER:'A person who reads.', WRITER:'A person who writes.',
    STUDENT:'A person who is learning at school.', CLASS:'A group of students learning together.',
    LESSON:'A period of learning about one topic.', HOMEWORK:'School work done at home.',
    ANSWER:'A reply to a question.', QUESTION:'Something asked to get information.',
    IDEA:'A thought or plan in the mind.', PLAN:'A way of doing something decided in advance.',
    GOAL:'Something you aim to achieve.', DREAM:'A hope for the future; or sleep images.',
    WISH:'A desire for something to happen.', LUCK:'Success that happens by chance.',
    MAGIC:'Special power in stories that makes impossible things happen.', HERO:'A person admired for courage.',
    KING:'A male ruler of a country.', QUEEN:'A female ruler of a country.',
    CASTLE:'A large strong building where rulers lived.', DRAGON:'A large mythical creature that breathes fire.',
    FAIRY:'A tiny magical being in stories.', GIANT:'A very large person in stories.',
    ROBOT:'A machine that can do tasks automatically.', COMPUTER:'A machine that processes information.',
    PHONE:'A device used to talk to people far away.', SCREEN:'A surface that shows pictures or text.',
    CODE:'Instructions for a computer; or a secret system.', GAME:'An activity with rules played for fun.'
  };
  const SCRABBLE_DICT = new Set(Object.keys(SCRABBLE_MEANINGS).concat(
    'AA AB AD AE AG AH AI AL AM AN AR AS AT AW AX AY BA BE BI BO BY DE DO ED EF EH EL EM EN ER ES ET EX FA FE GO HA HE HI HM HO ID IF IN IS IT JO KA KI LA LI LO MA ME MI MM MO MU MY NA NE NO NU OD OE OF OH OI OM ON OP OR OS OW OX OY PA PE PI PO RE SH SI SO TA TI TO UH UM UN UP US UT WE WO XI XU YA YE YO ZA'.split(' ')
  ));
  // Larger built-in list (common English, kid-friendly + school words)
  const SCRABBLE_EXTRA = (
    'ABLE ABOUT ABOVE ACROSS ACT ADD AFRAID AFTER AGAIN AGE AGO AGREE AIR ALL ALLOW ALMOST ALONE ALONG ALREADY ALSO ALWAYS AMONG ANGER ANGRY ANIMAL ANSWER ANY ANYONE ANYTHING APPEAR APPLE AREA ARM ARMY AROUND ARRIVE ART ASK ATTACK AUNT AUTUMN AWAY BABY BACK BAD BAG BALL BANK BASE BASKET BATH BATTLE BEACH BEAN BEAR BEAT BEAUTIFUL BECAUSE BECOME BED BEE BEFORE BEGAN BEGIN BEHIND BELIEVE BELL BELONG BELOW BELT BENCH BEND BESIDE BEST BETTER BETWEEN BEYOND BIBLE BICYCLE BIG BILL BIRD BIRTH BITE BLACK BLANKET BLOOD BLOW BLUE BOARD BOAT BODY BONE BOOK BOOT BORDER BORN BOTH BOTTLE BOTTOM BOWL BOX BOY BRANCH BREAD BREAK BREAKFAST BRIDGE BRIGHT BRING BROAD BROKE BROTHER BROWN BRUSH BUILD BUILDING BURN BUS BUSH BUSINESS BUSY BUT BUTTER BUTTON BUY BY CABIN CAKE CALL CALM CAME CAMEL CAMP CAN CANDLE CAP CAPITAL CAPTAIN CAR CARD CARE CAREFUL CARRY CASE CASTLE CAT CATCH CATTLE CAUGHT CAUSE CAVE CENT CENTRE CERTAIN CHAIN CHAIR CHALK CHANCE CHANGE CHARGE CHASE CHEAP CHEESE CHICKEN CHIEF CHILD CHILDREN CHIN CHOCOLATE CHOICE CHOOSE CHURCH CIRCLE CITY CLAP CLASS CLEAN CLEAR CLIMB CLOCK CLOSE CLOTH CLOUD CLUB COACH COAL COAST COAT COFFEE COLD COLLAR COLLEGE COLOUR COLUMN COMB COME COMFORT COMMON COMPANY COMPARE COMPLETE CONE CONTINUE COOK COOKIE COOL COPY CORN CORNER CORRECT COST COTTON COULD COUNT COUNTRY COURSE COVER COW CRACK CREAM CREATE CROSS CROWD CRY CUP CUPBOARD CURRENT CURTAIN CUT DAD DANCE DANGER DARK DATE DAUGHTER DAY DEAD DEAL DEAR DEATH DECIDED DEEP DEER DESERT DESK DESTROY DETAIL DIAMOND DID DIE DIFFERENCE DIFFERENT DIFFICULT DIG DINNER DIRECT DIRECTION DIRT DIRTY DISCOVER DISH DISTANCE DIVIDE DO DOCTOR DOES DOG DOLLAR DONE DONKEY DOOR DOUBLE DOUBT DOWN DRAW DRAWER DREAM DRESS DRINK DRIVE DROP DROVE DRY DUCK DURING DUST DUTY EACH EAR EARLY EARN EARTH EAST EASY EAT EDGE EDUCATION EGG EIGHT EITHER ELECTRIC ELEPHANT ELSE EMPTY END ENEMY ENERGY ENGINE ENJOY ENOUGH ENTER EQUAL ESCAPE EVEN EVENING EVENT EVER EVERY EVERYBODY EVERYONE EVERYTHING EXACTLY EXAMPLE EXCEPT EXCHANGE EXCUSE EXERCISE EXPECT EXPERIENCE EXPLAIN EYE FACE FACT FACTORY FAIL FAIR FALL FAMILY FAMOUS FAR FARM FARMER FAST FAT FATHER FEAR FEATHER FEED FEEL FELT FENCE FEVER FEW FIELD FIGHT FIGURE FILL FILM FINAL FIND FINE FINGER FINISH FIRE FIRST FISH FIT FIVE FIX FLAG FLAT FLEW FLOOR FLOWER FLY FOG FOLD FOLLOW FOOD FOOL FOOT FOOTBALL FOR FORCE FOREST FORGET FORK FORM FORTH FORTUNATE FORWARD FOUND FOUR FOX FRAME FREE FRESH FRIDAY FRIEND FRIENDLY FRIGHTEN FROM FRONT FRUIT FULL FUN FUNNY FURTHER FUTURE GAME GARDEN GAS GATE GATHER GAVE GENERAL GENTLE GET GIANT GIFT GIRL GIVE GLAD GLASS GO GOAT GOD GOLD GONE GOOD GOODBYE GOOSE GOT GOVERNMENT GRACE GRADE GRAIN GRAND GRANDFATHER GRANDMOTHER GRASS GRAY GREAT GREEN GREW GROUND GROUP GROW GUARD GUESS GUIDE GUN HAD HAIR HALF HALL HAND HANDLE HANG HAPPEN HAPPY HARD HARM HAT HATE HAVE HE HEAD HEALTH HEAP HEAR HEARD HEART HEAT HEAVEN HEAVY HEIGHT HELD HELLO HELP HEN HER HERE HERS HERSELF HID HIDE HIGH HILL HIM HIMSELF HIS HISTORY HIT HOLD HOLE HOLIDAY HOME HONEST HONEY HOOK HOPE HORN HORSE HOSPITAL HOT HOTEL HOUR HOUSE HOW HOWEVER HUGE HUMAN HUNDRED HUNG HUNGRY HUNT HURRY HURT HUSBAND ICE IDEA IF ILL IMPORTANT INCH INCLUDE INCREASE INDEED INDOOR INDUSTRY INFORMATION INK INSECT INSIDE INSTEAD INTEREST INTO INTRODUCE INVITE IRON IS ISLAND IT ITS ITSELF JACKET JAR JAW JEWEL JOB JOIN JOKE JOURNEY JOY JUDGE JUICE JUMP JUST KEEP KEPT KEY KICK KID KILL KIND KING KISS KITCHEN KITE KITTEN KNEE KNEW KNIFE KNOCK KNOW LADDER LADY LAKE LAMP LAND LANGUAGE LARGE LAST LATE LAUGH LAW LAWN LAY LAZY LEAD LEAF LEARN LEAST LEATHER LEAVE LEFT LEG LENGTH LESS LESSON LET LETTER LEVEL LIBRARY LIE LIFE LIFT LIGHT LIKE LIKELY LILY LIMIT LINE LION LIP LIST LISTEN LITTLE LIVE LOAD LOAF LOCAL LOCK LONELY LONG LOOK LOOSE LORD LOSE LOSS LOST LOT LOUD LOVE LOW LOWER LUCK LUNCH MACHINE MAD MADE MAGIC MAIL MAIN MAJOR MAKE MAN MANAGE MANY MAP MARCH MARK MARKET MARRY MASS MASTER MATCH MATERIAL MATTER MAY MAYBE ME MEAL MEAN MEASURE MEAT MEDICAL MEET MELT MEMBER MEMORY MEN MEND MESSAGE MET METHOD MIDDLE MIGHT MILE MILK MIND MINE MINUTE MIRROR MISS MISTAKE MIX MODEL MODERN MOM MOMENT MONEY MONKEY MONTH MOON MORE MORNING MOST MOTHER MOTOR MOUNTAIN MOUSE MOUTH MOVE MUCH MUD MUSIC MUST MY MYSELF NAIL NAME NARROW NATION NATIVE NATURAL NATURE NEAR NEARLY NECK NEED NEEDLE NEIGHBOUR NEITHER NEST NET NEVER NEW NEWS NEWSPAPER NEXT NICE NIGHT NINE NO NOBODY NOISE NONE NOON NOR NORTH NOSE NOT NOTE NOTHING NOTICE NOUN NOW NUMBER NURSE NUT OCCUR OCEAN OF OFF OFFER OFFICE OFTEN OH OIL OLD ON ONCE ONE ONLY ONTO OPEN OPERATION OPPOSITE OR ORANGE ORDER ORDINARY ORGAN OTHER OUGHT OUR OURS OURSELVES OUT OUTSIDE OVER OWN OWNER PACKAGE PAGE PAID PAIN PAINT PAIR PALACE PAN PAPER PARAGRAPH PARENT PARK PART PARTICULAR PARTY PASS PAST PATH PATTERN PAY PEACE PEN PENCIL PEOPLE PERFECT PERHAPS PERIOD PERSON PET PHOTO PIANO PICK PICNIC PICTURE PIE PIECE PIG PILE PILOT PIN PINK PIPE PLACE PLAIN PLAN PLANE PLANT PLATE PLAY PLAYER PLEASE PLENTY POCKET POINT POLE POLICE POLISH POND POOL POOR POPULAR POSITION POSSIBLE POST POT POTATO POUND POUR POWDER POWER PRACTICE PRAISE PREPARE PRESENT PRESS PRETTY PREVENT PRICE PRINCE PRINCESS PRINT PRISON PRIZE PROBABLY PROBLEM PROCESS PRODUCE PRODUCT PROMISE PROPER PROTECT PROUD PROVE PROVIDE PUBLIC PULL PUMP PUNISH PUPIL PURE PURPLE PURPOSE PUSH PUT QUARTER QUEEN QUESTION QUICK QUIET QUITE RABBIT RACE RADIO RAIL RAIN RAISE RAN RANGE RAT RATHER REACH READ READY REAL REALIZE REALLY REASON RECEIVE RECORD RED REFUSE REGION REMAIN REMEMBER REPEAT REPLY REPORT REST RESULT RETURN RICE RICH RIDE RIGHT RING RISE RIVER ROAD ROAR ROCK ROLL ROOF ROOM ROOT ROPE ROSE ROUGH ROUND ROW ROYAL RUB RULE RUN RUSH SAD SAFE SAID SAIL SAILOR SALT SAME SAND SANG SATISFY SAVE SAW SAY SCALE SCARED SCHOOL SCIENCE SCISSORS SCORE SEA SEARCH SEASON SEAT SECOND SECRET SEE SEED SEEM SEEN SELECT SELF SELL SEND SENSE SENT SENTENCE SEPARATE SERIOUS SERVE SERVICE SET SETTLE SEVEN SEVERAL SEW SHADE SHADOW SHAKE SHALL SHALLOW SHAME SHAPE SHARE SHARP SHE SHEEP SHEET SHELF SHELL SHINE SHIP SHIRT SHOCK SHOE SHOOT SHOP SHORE SHORT SHOT SHOULD SHOULDER SHOUT SHOW SHUT SICK SIDE SIGHT SIGN SILENCE SILENT SILK SILLY SILVER SIMILAR SIMPLE SINCE SING SINGLE SINK SIR SISTER SIT SITUATION SIX SIZE SKILL SKIN SKIRT SKY SLAVE SLEEP SLIDE SLIP SLOW SMALL SMELL SMILE SMOKE SMOOTH SNAKE SNOW SO SOAP SOCIAL SOCIETY SOCK SOFT SOIL SOLD SOLDIER SOLID SOLVE SOME SOMEBODY SOMEONE SOMETHING SOMETIMES SON SONG SOON SORRY SORT SOUND SOUP SOUTH SPACE SPEAK SPECIAL SPEECH SPEED SPELL SPEND SPENT SPIN SPIRIT SPOIL SPOKE SPOON SPORT SPOT SPREAD SPRING SQUARE STAGE STAIR STAND STAR START STATE STATION STAY STEADY STEAL STEAM STEEL STEP STICK STILL STIR STOCK STOMACH STONE STOOD STOP STORE STORM STORY STOVE STRAIGHT STRANGE STREAM STREET STRETCH STRIKE STRING STRONG STUDENT STUDY STUFF STUPID SUBJECT SUBSTANCE SUCCESS SUCH SUDDEN SUGAR SUGGEST SUMMER SUN SUNDAY SUPPER SUPPLY SUPPORT SUPPOSE SURE SURFACE SURPRISE SWEET SWIM SWING SWORD SYSTEM TABLE TAIL TAKE TALK TALL TAME TANK TAP TASTE TAX TEA TEACH TEACHER TEAM TEAR TEETH TELEPHONE TELEVISION TELL TEMPERATURE TEN TENT TERM TERRIBLE TEST THAN THANK THAT THE THEATRE THEIR THEM THEMSELVES THEN THERE THESE THEY THICK THIEF THIN THING THINK THIRD THIS THOSE THOUGH THOUGHT THOUSAND THREAD THREE THREW THROAT THROUGH THROW THUMB THUNDER THURSDAY THUS TICKET TIE TIGER TIGHT TILL TIME TIN TINY TIP TIRE TITLE TO TOAST TODAY TOE TOGETHER TOLD TOMATO TOMORROW TONE TONGUE TONIGHT TOO TOOK TOOL TOOTH TOP TOTAL TOUCH TOWARD TOWER TOWN TOY TRACK TRADE TRAFFIC TRAIN TRAVEL TRAY TREAT TREE TRIAL TRICK TRIED TRIP TROUBLE TRUCK TRUE TRUST TRUTH TRY TUBE TUESDAY TURN TWELVE TWENTY TWICE TWO TYPE UGLY UMBRELLA UNCLE UNDER UNDERSTAND UNIT UNTIL UP UPON UPPER UPSET UPSIDE US USE USEFUL USUAL VALLEY VALUE VARIOUS VEGETABLE VERB VERY VESSEL VICTORY VIEW VILLAGE VISIT VOICE VOTE VOYAGE WAGE WAGON WAIT WAKE WALK WALL WANT WAR WARM WARN WAS WASH WASTE WATCH WATER WAVE WAY WE WEAK WEALTH WEAPON WEAR WEATHER WEDNESDAY WEEK WEIGHT WELCOME WELL WENT WERE WEST WET WHALE WHAT WHEAT WHEEL WHEN WHERE WHETHER WHICH WHILE WHISPER WHITE WHO WHOLE WHOM WHOSE WHY WIDE WIFE WILD WILL WILLING WIN WIND WINDOW WINE WING WINTER WIPE WIRE WISE WISH WITH WITHIN WITHOUT WOLF WOMAN WON WONDER WOOD WOODEN WOOL WORD WORE WORK WORKER WORLD WORM WORRY WORSE WORST WORTH WOULD WOUND WRAP WRITE WRONG WROTE YARD YEAR YELLOW YES YESTERDAY YET YOU YOUNG YOUR YOURS YOURSELF ZERO ZOO'
  ).split(/\s+/).filter(Boolean);
  SCRABBLE_EXTRA.forEach(w => SCRABBLE_DICT.add(w));

  const dictApiCache = Object.create(null);
  async function isValidScrabbleWord(word) {
    word = String(word || '').toUpperCase().replace(/[^A-Z]/g, '');
    if (word.length < 2) return false;
    if (SCRABBLE_DICT.has(word)) return true;
    if (dictApiCache[word] !== undefined) return dictApiCache[word];
    // Online API optional — timeout fast so turn always continues to computer
    try {
      const ctrl = typeof AbortSignal !== 'undefined' && AbortSignal.timeout
        ? AbortSignal.timeout(2500)
        : undefined;
      const res = await fetch(
        'https://api.dictionaryapi.dev/api/v2/entries/en/' + encodeURIComponent(word.toLowerCase()),
        ctrl ? { signal: ctrl } : {}
      );
      const ok = res.ok;
      dictApiCache[word] = ok;
      if (ok) {
        try {
          const data = await res.json();
          const def = data?.[0]?.meanings?.[0]?.definitions?.[0]?.definition;
          if (def && !SCRABBLE_MEANINGS[word]) SCRABBLE_MEANINGS[word] = def;
        } catch (_) {}
      }
      return ok;
    } catch (_) {
      // Network fail: do not block the game — accept unknown words offline-friendly
      dictApiCache[word] = true;
      return true;
    }
  }


  // Premium square map (row,col) 0-indexed
  const PREMIUM = {};
  function setPrem(r, c, t) { PREMIUM[r + ',' + c] = t; }
  // Triple Word
  [[0,0],[0,7],[0,14],[7,0],[7,14],[14,0],[14,7],[14,14]].forEach(([r,c]) => setPrem(r,c,'tw'));
  // Double Word
  [[1,1],[2,2],[3,3],[4,4],[1,13],[2,12],[3,11],[4,10],[13,1],[12,2],[11,3],[10,4],[13,13],[12,12],[11,11],[10,10]].forEach(([r,c]) => setPrem(r,c,'dw'));
  // Triple Letter
  [[1,5],[1,9],[5,1],[5,5],[5,9],[5,13],[9,1],[9,5],[9,9],[9,13],[13,5],[13,9]].forEach(([r,c]) => setPrem(r,c,'tl'));
  // Double Letter
  [[0,3],[0,11],[2,6],[2,8],[3,0],[3,7],[3,14],[6,2],[6,6],[6,8],[6,12],[7,3],[7,11],[8,2],[8,6],[8,8],[8,12],[11,0],[11,7],[11,14],[12,6],[12,8],[14,3],[14,11]].forEach(([r,c]) => setPrem(r,c,'dl'));
  setPrem(7,7,'center');

  let scrabble = null;
  let selectedTileId = null;

  function shuffleArr(a) {
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }
  function makeBag() {
    return shuffleArr(BAG_LETTERS.slice()).map((L, i) => {
      const isBlank = L === '?';
      return {
        id: 't' + i + (isBlank ? 'BL' : L) + Math.random().toString(36).slice(2, 7),
        letter: isBlank ? '?' : L,
        value: isBlank ? 0 : (LETTER_VAL[L] || 1),
        isBlank: isBlank,
        blankLetter: null
      };
    });
  }
  function tileDisplayLetter(t) {
    if (!t) return '';
    if (t.isBlank) return t.blankLetter || '?';
    return t.letter;
  }
  function drawFromBag(n) {
    const out = [];
    // Professional bag: only draw from remaining tiles; never invent letters
    while (out.length < n && scrabble.bag.length) out.push(scrabble.bag.pop());
    updateBagCountUI();
    return out;
  }
  function returnToBag(tiles) {
    if (!scrabble || !tiles || !tiles.length) return;
    // Return tiles to bag and reshuffle so the next draw is fair
    for (const t of tiles) {
      // Clear blank assignment when returning to bag
      if (t && t.isBlank) { t.blankLetter = null; t.letter = '?'; }
      scrabble.bag.push(t);
    }
    shuffleArr(scrabble.bag);
    updateBagCountUI();
  }
  function updateBagCountUI() {
    const el = document.getElementById('scrabble-bag-count');
    if (!el || !scrabble) return;
    const left = scrabble.bag ? scrabble.bag.length : 0;
    el.textContent = left > 0
      ? ('Bag: ' + left + ' tile' + (left === 1 ? '' : 's') + ' left')
      : 'Bag empty — no more draws';
  }
  function emptyBoard() {
    return Array.from({ length: 15 }, () => Array(15).fill(null));
  }


  /** Sum face values of tiles still on a rack */
  function rackPoints(seat) {
    if (!scrabble || !scrabble.racks || !scrabble.racks[seat]) return 0;
    return scrabble.racks[seat].reduce(function (s, t) {
      return s + (Number(t && t.value) || 0);
    }, 0);
  }

  /**
   * Optimal moments to declare a winner (standard Scrabble, kid-friendly):
   *  1) A player empties their rack AND the bag is empty (classic end).
   *  2) Four consecutive passes (both sides unable/unwilling to play).
   * Does not change scoring or placement rules mid-game.
   */
  function declareScrabbleWinner(reason, goingOutSeat) {
    if (!scrabble || scrabble.gameOver) return;
    scrabble.gameOver = true;
    try { recallPending(); } catch (_) {}

    var s1 = Number(scrabble.scores[1]) || 0;
    var s2 = Number(scrabble.scores[2]) || 0;
    var r1 = rackPoints(1);
    var r2 = rackPoints(2);
    var note = '';

    if (reason === 'emptied' && goingOutSeat) {
      // Player who went out receives the opponent's remaining tile values
      var other = goingOutSeat === 1 ? 2 : 1;
      var bonus = rackPoints(other);
      scrabble.scores[goingOutSeat] = (Number(scrabble.scores[goingOutSeat]) || 0) + bonus;
      scrabble.scores[other] = Math.max(0, (Number(scrabble.scores[other]) || 0) - bonus);
      note = ' Player ' + goingOutSeat + ' used all tiles (bag empty) and gains +' + bonus + ' from remaining tiles.';
    } else {
      // Ended by consecutive passes: each player loses their remaining tile values
      scrabble.scores[1] = Math.max(0, s1 - r1);
      scrabble.scores[2] = Math.max(0, s2 - r2);
      note = ' No more plays (consecutive passes). Remaining tiles subtracted from each score.';
    }

    s1 = Number(scrabble.scores[1]) || 0;
    s2 = Number(scrabble.scores[2]) || 0;
    try {
      document.getElementById('scrabble-score-you').textContent = 'You: ' + s1;
      document.getElementById('scrabble-score-opp').textContent = 'Opp: ' + s2;
    } catch (_) {}

    var isDraw = s1 === s2;
    var winnerSeat = isDraw ? 0 : (s1 > s2 ? 1 : 2);
    var mode = scrabble.mode || 'cpu';
    var youLabel = mode === 'cpu' ? 'You' : 'Player 1';
    var oppLabel = mode === 'cpu' ? 'Computer' : 'Player 2';
    var msg;
    if (isDraw) {
      msg = 'Game over — it\'s a draw! Final score ' + s1 + ' – ' + s2 + '.' + note;
    } else if (winnerSeat === 1) {
      msg = 'Game over — ' + youLabel + ' win' + (mode === 'cpu' ? '' : 's') + '! Final score ' + s1 + ' – ' + s2 + '.' + note;
    } else {
      msg = 'Game over — ' + oppLabel + ' wins! Final score ' + s1 + ' – ' + s2 + '.' + note;
    }

    try {
      document.getElementById('scrabble-status').textContent = msg;
      document.getElementById('scrabble-log').textContent = msg;
    } catch (_) {}
    try {
      if (typeof showToast === 'function') showToast(msg, isDraw ? 'info' : 'success');
    } catch (_) {}
    try {
      if (typeof speak === 'function') speak(msg);
      else if (window.speechSynthesis) {
        window.speechSynthesis.cancel();
        window.speechSynthesis.speak(new SpeechSynthesisUtterance(msg));
      }
    } catch (_) {}

    // Online: notify the other player without closing their board
    if (scrabble.mode === 'online' && scrabble.roomCode) {
      try {
        pushOnlineMove({
          type: 'end',
          ended: true,
          turn: scrabble.turn,
          scores: scrabble.scores,
          board: scrabble.board,
          racks: scrabble.racks,
          bag: scrabble.bag,
          firstMove: scrabble.firstMove,
          lastLog: msg,
          winnerSeat: winnerSeat,
          reason: reason
        });
      } catch (_) {}
    }
  }

  function maybeEndScrabbleAfterPlay(owner) {
    if (!scrabble || scrabble.gameOver) return false;
    scrabble.consecutivePasses = 0;
    var rackEmpty = !(scrabble.racks[owner] && scrabble.racks[owner].length);
    var bagEmpty = !(scrabble.bag && scrabble.bag.length);
    // Optimal: declare when a player has no tiles left and the bag is empty
    if (rackEmpty && bagEmpty) {
      declareScrabbleWinner('emptied', owner);
      return true;
    }
    return false;
  }

  function maybeEndScrabbleAfterPass() {
    if (!scrabble || scrabble.gameOver) return false;
    scrabble.consecutivePasses = (Number(scrabble.consecutivePasses) || 0) + 1;
    // Optimal secondary end: four consecutive passes (full cycle both sides twice)
    if (scrabble.consecutivePasses >= 4) {
      declareScrabbleWinner('passes', null);
      return true;
    }
    return false;
  }

  function initScrabble() {
    const bag = makeBag();
    scrabble = {
      bag,
      board: emptyBoard(),
      racks: { 1: [], 2: [] },
      scores: { 1: 0, 2: 0 },
      turn: 1,
      mode: document.getElementById('scrabble-mode')?.value || 'cpu',
      pending: [], // {tile, r, c}
      firstMove: true,
      consecutivePasses: 0, // scoreless consecutive passes
      gameOver: false
    };
    scrabble.racks[1] = drawFromBag(7);
    scrabble.racks[2] = drawFromBag(7);
    selectedTileId = null;
    renderScrabbleBoard();
    renderScrabbleRack();
    document.getElementById('scrabble-status').textContent =
      (scrabble.mode === 'cpu' ? 'Your turn' : 'Player 1 turn') + ' — select a tile, then a square. First word must cover the centre ★.';
    document.getElementById('scrabble-score-you').textContent = 'You: 0';
    document.getElementById('scrabble-score-opp').textContent = 'Opp: 0';
    document.getElementById('scrabble-log').textContent = '';
    const mean = document.getElementById('scrabble-meaning');
    if (mean) { mean.classList.add('hidden'); mean.innerHTML = ''; }
    updateBagCountUI();
  }

  function cellLabel(r, c) {
    const t = PREMIUM[r + ',' + c];
    if (t === 'tw') return 'TW';
    if (t === 'dw') return 'DW';
    if (t === 'tl') return 'TL';
    if (t === 'dl') return 'DL';
    if (t === 'center') return '★';
    return '';
  }
  function cellClass(r, c) {
    const t = PREMIUM[r + ',' + c];
    if (t === 'center') return 'scrabble-cell center';
    if (t) return 'scrabble-cell ' + t;
    return 'scrabble-cell';
  }

  function renderScrabbleBoard() {
    const host = document.getElementById('scrabble-board');
    if (!host || !scrabble) return;
    const pendingMap = {};
    scrabble.pending.forEach(p => { pendingMap[p.r + ',' + p.c] = p; });
    let html = '';
    for (let r = 0; r < 15; r++) {
      for (let c = 0; c < 15; c++) {
        const fixed = scrabble.board[r][c];
        const pend = pendingMap[r + ',' + c];
        const tile = fixed || (pend && pend.tile);
        const cls = cellClass(r, c) + (tile ? ' has-tile' : '') + (pend ? ' preview' : '');
        if (tile) {
          const ownerCls = fixed ? (fixed.owner === 1 ? ' player1' : ' player2') : '';
          const L = tileDisplayLetter(tile);
          const blankCls = tile.isBlank ? ' blank' + (tile.blankLetter || tile.letter !== '?' ? ' blank-chosen' : '') : '';
          html += `<div class="${cls}" data-r="${r}" data-c="${c}">` +
            `<button type="button" class="scrabble-tile${ownerCls}${blankCls}" data-fixed="${fixed ? '1' : '0'}" data-tid="${tile.id}">` +
            `<span class="L">${L}</span><span class="V">${tile.value}</span></button></div>`;
        } else {
          html += `<div class="${cls}" data-r="${r}" data-c="${c}">${cellLabel(r, c)}</div>`;
        }
      }
    }
    host.innerHTML = html;
    host.querySelectorAll('.scrabble-cell').forEach(cell => {
      cell.addEventListener('click', () => onCellClick(+cell.dataset.r, +cell.dataset.c));
    });
    // Click fixed tiles to show meaning of words they belong to
    host.querySelectorAll('.scrabble-tile[data-fixed="1"]').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        showWordMeaningAt(+btn.closest('.scrabble-cell').dataset.r, +btn.closest('.scrabble-cell').dataset.c);
      });
    });
  }

  function renderScrabbleRack() {
    const rackEl = document.getElementById('scrabble-rack');
    if (!rackEl || !scrabble) return;
    const seat = (scrabble.mode === 'online' && scrabble.mySeat) ? scrabble.mySeat : scrabble.turn;
    const rack = scrabble.racks[seat] || [];
    rackEl.innerHTML = rack.map(t => {
      const L = tileDisplayLetter(t);
      const blankCls = t.isBlank ? ' blank' + (t.blankLetter ? ' blank-chosen' : '') : '';
      return `<button type="button" class="scrabble-tile${selectedTileId === t.id ? ' selected' : ''}${blankCls}" data-tid="${t.id}">` +
        `<span class="L">${L}</span><span class="V">${t.value}</span></button>`;
    }).join('') || '<span class="hint">No tiles left</span>';
    rackEl.querySelectorAll('.scrabble-tile').forEach(btn => {
      btn.addEventListener('click', () => {
        selectedTileId = selectedTileId === btn.dataset.tid ? null : btn.dataset.tid;
        renderScrabbleRack();
      });
    });
  }

  function openBlankPicker(tile, r, c) {
    const modal = document.getElementById('scrabble-blank-modal');
    const host = document.getElementById('scrabble-blank-letters');
    if (!modal || !host) {
      tile.blankLetter = 'A';
      tile.letter = 'A';
      scrabble.pending.push({ tile, r, c });
      selectedTileId = null;
      renderScrabbleBoard();
      renderScrabbleRack();
      return;
    }
    // data-letter: HTML dataset lowercases attribute names (data-L was broken)
    host.innerHTML = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('').map(L =>
      `<button type="button" class="scrabble-blank-key" data-letter="${L}">${L}</button>`
    ).join('');
    modal.classList.remove('hidden');
    const finish = (letter) => {
      modal.classList.add('hidden');
      host.innerHTML = '';
      if (!letter) {
        const seat = (scrabble.mode === 'online' && scrabble.mySeat) ? scrabble.mySeat : scrabble.turn;
        scrabble.racks[seat] = scrabble.racks[seat] || [];
        scrabble.racks[seat].push(tile);
        selectedTileId = tile.id;
        renderScrabbleRack();
        document.getElementById('scrabble-status').textContent = 'Blank cancelled — pick a tile again.';
        return;
      }
      tile.blankLetter = letter;
      tile.letter = letter;
      scrabble.pending.push({ tile, r, c });
      selectedTileId = null;
      renderScrabbleBoard();
      renderScrabbleRack();
      document.getElementById('scrabble-status').textContent = `Blank set to ${letter}. Place more or Play word.`;
    };
    host.querySelectorAll('button[data-letter]').forEach(btn => {
      btn.onclick = (ev) => {
        ev.preventDefault();
        ev.stopPropagation();
        finish(btn.getAttribute('data-letter') || btn.dataset.letter);
      };
    });
    const cancelBtn = document.getElementById('btn-scrabble-blank-cancel');
    if (cancelBtn) cancelBtn.onclick = () => finish(null);
    modal.onclick = (ev) => { if (ev.target === modal) finish(null); };
  }

  function onCellClick(r, c) {
    if (!scrabble) return;
    if (scrabble.mode === 'online' && scrabble.mySeat && scrabble.turn !== scrabble.mySeat) {
      document.getElementById('scrabble-status').textContent = 'Wait for your opponent’s turn.';
      return;
    }
    const pi = scrabble.pending.findIndex(p => p.r === r && p.c === c);
    if (pi >= 0) {
      const [p] = scrabble.pending.splice(pi, 1);
      if (p.tile.isBlank) { p.tile.blankLetter = null; p.tile.letter = '?'; }
      scrabble.racks[scrabble.turn].push(p.tile);
      selectedTileId = p.tile.id;
      renderScrabbleBoard();
      renderScrabbleRack();
      return;
    }
    if (scrabble.board[r][c]) return;
    if (!selectedTileId) {
      document.getElementById('scrabble-status').textContent = 'Select a tile from your rack first.';
      return;
    }
    const rack = scrabble.racks[scrabble.turn];
    const ti = rack.findIndex(t => t.id === selectedTileId);
    if (ti < 0) return;
    const [tile] = rack.splice(ti, 1);
    if (tile.isBlank && !tile.blankLetter) {
      openBlankPicker(tile, r, c);
      return;
    }
    scrabble.pending.push({ tile, r, c });
    selectedTileId = null;
    renderScrabbleBoard();
    renderScrabbleRack();
    document.getElementById('scrabble-status').textContent =
      `Placed ${tileDisplayLetter(tile)}. Place more or Play word.`;
  }

  function getWordAt(board, r, c, dir) {
    // dir: 'h' or 'v' — return full word covering (r,c) if length >= 2
    let sr = r, sc = c;
    if (dir === 'h') while (sc > 0 && board[r][sc - 1]) sc--;
    else while (sr > 0 && board[sr - 1][c]) sr--;
    const cells = [];
    let cr = sr, cc = sc;
    while (cr < 15 && cc < 15 && board[cr][cc]) {
      cells.push({ r: cr, c: cc, tile: board[cr][cc] });
      if (dir === 'h') cc++; else cr++;
    }
    if (cells.length < 2) return null;
    return {
      word: cells.map(x => tileDisplayLetter(x.tile)).join(''),
      cells
    };
  }

  function collectNewWords() {
    // Build temp board with pending
    const board = scrabble.board.map(row => row.slice());
    scrabble.pending.forEach(p => { board[p.r][p.c] = p.tile; });
    const pendingSet = new Set(scrabble.pending.map(p => p.r + ',' + p.c));
    const words = [];
    const seen = new Set();
    scrabble.pending.forEach(p => {
      ['h', 'v'].forEach(dir => {
        const w = getWordAt(board, p.r, p.c, dir);
        if (!w) return;
        const key = dir + ':' + w.cells[0].r + ',' + w.cells[0].c + ':' + w.word;
        if (seen.has(key)) return;
        // must include at least one new tile
        if (!w.cells.some(cell => pendingSet.has(cell.r + ',' + cell.c))) return;
        seen.add(key);
        words.push(w);
      });
    });
    // Single-letter plays only valid if they form cross words — already handled
    // If only one pending and no cross word of len>=2, treat single letter as invalid unless adjacent creates word
    return { words, board };
  }

  function scoreWord(w, board, pendingSet) {
    let letterSum = 0;
    let wordMult = 1;
    w.cells.forEach(cell => {
      const tile = cell.tile;
      let v = tile.value;
      const isNew = pendingSet.has(cell.r + ',' + cell.c);
      if (isNew) {
        const prem = PREMIUM[cell.r + ',' + cell.c];
        if (prem === 'dl') v *= 2;
        else if (prem === 'tl') v *= 3;
        else if (prem === 'dw' || prem === 'center') wordMult *= 2;
        else if (prem === 'tw') wordMult *= 3;
      }
      letterSum += v;
    });
    return letterSum * wordMult;
  }

  function validatePlacement() {
    if (!scrabble.pending.length) return { ok: false, msg: 'Place at least one tile.' };
    // All pending must be in one row or one column
    const rows = new Set(scrabble.pending.map(p => p.r));
    const cols = new Set(scrabble.pending.map(p => p.c));
    if (rows.size > 1 && cols.size > 1) return { ok: false, msg: 'Tiles must be in a single row or column.' };
    const { words, board } = collectNewWords();
    // Continuity: no gaps in the line of pending+existing
    if (rows.size === 1) {
      const r = [...rows][0];
      const cs = scrabble.pending.map(p => p.c).sort((a, b) => a - b);
      for (let c = cs[0]; c <= cs[cs.length - 1]; c++) {
        if (!board[r][c]) return { ok: false, msg: 'No gaps allowed in the word.' };
      }
    } else {
      const c = [...cols][0];
      const rs = scrabble.pending.map(p => p.r).sort((a, b) => a - b);
      for (let r = rs[0]; r <= rs[rs.length - 1]; r++) {
        if (!board[r][c]) return { ok: false, msg: 'No gaps allowed in the word.' };
      }
    }
    // First move must cover centre
    if (scrabble.firstMove) {
      const covers = scrabble.pending.some(p => p.r === 7 && p.c === 7);
      if (!covers) return { ok: false, msg: 'First word must cover the centre star ★.' };
      if (scrabble.pending.length < 2 && words.length === 0) {
        // allow 2+ letter word only
      }
    } else {
      // Must touch an existing tile
      const touches = scrabble.pending.some(p => {
        const dirs = [[0,1],[0,-1],[1,0],[-1,0]];
        return dirs.some(([dr, dc]) => {
          const rr = p.r + dr, cc = p.c + dc;
          return rr >= 0 && rr < 15 && cc >= 0 && cc < 15 && scrabble.board[rr][cc];
        });
      });
      if (!touches && !scrabble.firstMove) return { ok: false, msg: 'New tiles must touch existing letters.' };
    }
    // Need at least one word of length >= 2
    if (!words.length) {
      if (scrabble.pending.length === 1 && !scrabble.firstMove) {
        return { ok: false, msg: 'Single letter must form a word with existing tiles.' };
      }
      if (scrabble.pending.length >= 2) {
        // main line should form a word
        const main = mainLineWord(board);
        if (main) words.push(main);
      }
      if (!words.length) return { ok: false, msg: 'Place tiles to form a word of 2+ letters.' };
    }
    // Dictionary check deferred to submit (local + API); structural OK here
    const pendingSet = new Set(scrabble.pending.map(p => p.r + ',' + p.c));
    let total = 0;
    words.forEach(w => { total += scoreWord(w, board, pendingSet); });
    // Bingo: use all 7 tiles
    if (scrabble.pending.length === 7) total += 50;
    return { ok: true, words, total, board };
  }

  function mainLineWord(board) {
    const rows = new Set(scrabble.pending.map(p => p.r));
    const cols = new Set(scrabble.pending.map(p => p.c));
    if (rows.size === 1) {
      const r = [...rows][0];
      const cs = scrabble.pending.map(p => p.c);
      const minC = Math.min(...cs), maxC = Math.max(...cs);
      // expand
      let sc = minC; while (sc > 0 && board[r][sc - 1]) sc--;
      let ec = maxC; while (ec < 14 && board[r][ec + 1]) ec++;
      const cells = [];
      for (let c = sc; c <= ec; c++) cells.push({ r, c, tile: board[r][c] });
      if (cells.length >= 2) return { word: cells.map(x => tileDisplayLetter(x.tile)).join(''), cells };
    } else if (cols.size === 1) {
      const c = [...cols][0];
      const rs = scrabble.pending.map(p => p.r);
      const minR = Math.min(...rs), maxR = Math.max(...rs);
      let sr = minR; while (sr > 0 && board[sr - 1][c]) sr--;
      let er = maxR; while (er < 14 && board[er + 1][c]) er++;
      const cells = [];
      for (let r = sr; r <= er; r++) cells.push({ r, c, tile: board[r][c] });
      if (cells.length >= 2) return { word: cells.map(x => tileDisplayLetter(x.tile)).join(''), cells };
    }
    return null;
  }

  function flashWrong() {
    document.querySelectorAll('.scrabble-cell.preview .scrabble-tile').forEach(el => {
      el.classList.add('flash-wrong');
    });
  }

  async function submitScrabbleWord() {
    if (!scrabble) return;
    if (scrabble.gameOver) {
      document.getElementById('scrabble-status').textContent = 'Game over — start a New game to play again.';
      return;
    }
    if (scrabble.mode === 'online' && scrabble.mySeat && scrabble.turn !== scrabble.mySeat) {
      document.getElementById('scrabble-status').textContent = 'Not your turn.';
      return;
    }
    let result = validatePlacement();
    if (!result.ok) {
      flashWrong();
      document.getElementById('scrabble-status').textContent = result.msg;
      document.getElementById('scrabble-log').textContent = result.msg;
      setTimeout(() => {
        scrabble.pending.forEach(p => {
          if (p.tile.isBlank) { p.tile.blankLetter = null; p.tile.letter = '?'; }
          scrabble.racks[scrabble.turn].push(p.tile);
        });
        scrabble.pending = [];
        selectedTileId = null;
        renderScrabbleBoard();
        renderScrabbleRack();
        document.getElementById('scrabble-status').textContent =
          (scrabble.turn === 1 ? (scrabble.mode === 'cpu' ? 'Your' : 'Player 1') : 'Player 2') + ' turn — try again.';
      }, 800);
      return;
    }
    // Async dictionary check (local set + free API)
    document.getElementById('scrabble-status').textContent = 'Checking dictionary…';
    const checks = await Promise.all(result.words.map(async w => ({ w, ok: await isValidScrabbleWord(w.word) })));
    const bad = checks.filter(x => !x.ok).map(x => x.w.word);
    if (bad.length) {
      flashWrong();
      const msg = 'Not in dictionary: ' + bad.join(', ') + ' — turn lost!';
      document.getElementById('scrabble-status').textContent = msg;
      document.getElementById('scrabble-log').textContent = msg;
      const failedSeat = scrabble.turn;
      setTimeout(async () => {
        scrabble.pending.forEach(p => {
          if (p.tile.isBlank) { p.tile.blankLetter = null; p.tile.letter = '?'; }
          scrabble.racks[failedSeat].push(p.tile);
        });
        scrabble.pending = [];
        selectedTileId = null;
        // Rule: invalid word loses the turn to the opponent
        const nextTurn = failedSeat === 1 ? 2 : 1;
        scrabble.turn = nextTurn;
        renderScrabbleBoard();
        renderScrabbleRack();
        if (scrabble.mode === 'online' && scrabble.roomCode) {
          try {
            await pushOnlineMove({
              type: 'invalid',
              turn: nextTurn,
              racks: scrabble.racks,
              board: scrabble.board,
              scores: scrabble.scores,
              bag: scrabble.bag,
              firstMove: scrabble.firstMove,
              lastLog: msg
            });
          } catch (_) {}
        }
        if (scrabble.mode === 'cpu' && nextTurn === 2) {
          document.getElementById('scrabble-status').textContent = 'Computer is thinking…';
          setTimeout(cpuScrabble, 700);
        } else if (scrabble.mode === 'online') {
          const my = scrabble.mySeat || 1;
          document.getElementById('scrabble-status').textContent =
            (scrabble.turn === my ? 'Your turn' : ((scrabble.playerNames && scrabble.playerNames[scrabble.turn]) || 'Opponent') + "'s turn");
        } else {
          document.getElementById('scrabble-status').textContent =
            (scrabble.turn === 1 ? 'Player 1' : 'Player 2') + ' turn (hotseat).';
        }
        try { updateScrabbleNamesUI(); } catch (_) {}
      }, 900);
      return;
    }
    const owner = scrabble.turn;
    const pendingSnapshot = scrabble.pending.map(p => ({ r: p.r, c: p.c, tile: { ...p.tile } }));
    scrabble.pending.forEach(p => {
      scrabble.board[p.r][p.c] = { ...p.tile, owner };
    });
    scrabble.scores[owner] += result.total;
    scrabble.firstMove = false;
    const wordList = result.words.map(w => w.word).join(', ');
    document.getElementById('scrabble-log').textContent = `Played ${wordList} (+${result.total})`;
    document.getElementById('scrabble-score-you').textContent = 'You: ' + scrabble.scores[1];
    document.getElementById('scrabble-score-opp').textContent = 'Opp: ' + scrabble.scores[2];
    if (result.words[0]) showMeaning(result.words[0].word);
    scrabble.pending = [];
    const need = 7 - scrabble.racks[owner].length;
    if (need > 0) scrabble.racks[owner] = scrabble.racks[owner].concat(drawFromBag(need));
    renderScrabbleBoard();
    renderScrabbleRack();
    // Declare winner when optimal (empty rack + empty bag) — does not change normal play otherwise
    if (maybeEndScrabbleAfterPlay(owner)) {
      if (scrabble.mode === 'online' && scrabble.roomCode) {
        try {
          await pushOnlineMove({ type: 'play', owner, pending: pendingSnapshot, scores: scrabble.scores, board: scrabble.board, racks: scrabble.racks, bag: scrabble.bag, turn: owner, firstMove: false, words: wordList, points: result.total, ended: true, lastLog: (document.getElementById('scrabble-log') || {}).textContent });
        } catch (_) {}
      }
      return;
    }
    if (scrabble.mode === 'online' && scrabble.roomCode) {
      await pushOnlineMove({ type: 'play', owner, pending: pendingSnapshot, scores: scrabble.scores, board: scrabble.board, racks: scrabble.racks, bag: scrabble.bag, turn: owner === 1 ? 2 : 1, firstMove: false, words: wordList, points: result.total });
    }
    nextScrabbleTurn();
  }

  function showMeaning(word) {
    const el = document.getElementById('scrabble-meaning');
    if (!el) return;
    const m = SCRABBLE_MEANINGS[word] || 'No definition stored for this word yet.';
    el.classList.remove('hidden');
    el.innerHTML = `<strong>${word}</strong> — ${m}`;
  }

  function showWordMeaningAt(r, c) {
    if (!scrabble || !scrabble.board[r][c]) return;
    const h = getWordAt(scrabble.board, r, c, 'h');
    const v = getWordAt(scrabble.board, r, c, 'v');
    const parts = [];
    if (h) parts.push(h.word);
    if (v) parts.push(v.word);
    if (!parts.length) {
      const L = scrabble.board[r][c].letter;
      showMeaning(L);
      return;
    }
    const el = document.getElementById('scrabble-meaning');
    if (!el) return;
    el.classList.remove('hidden');
    el.innerHTML = parts.map(w => {
      const m = SCRABBLE_MEANINGS[w] || 'No definition stored yet.';
      return `<div><strong>${w}</strong> — ${m}</div>`;
    }).join('');
  }

  function nextScrabbleTurn() {
    if (!scrabble) return;
    if (scrabble.gameOver) return;
    if (scrabble.mode === 'cpu') {
      if (scrabble.turn === 1) {
        scrabble.turn = 2;
        try { document.getElementById('scrabble-status').textContent = 'Computer is thinking…'; } catch (_) {}
        try { renderScrabbleRack(); } catch (_) {}
        setTimeout(function () {
          try { cpuScrabble(); } catch (e) { console.error(e); try { scrabble.turn = 1; } catch (_) {} }
        }, 500);
      } else {
        scrabble.turn = 1;
        try { document.getElementById('scrabble-status').textContent = 'Your turn — select a tile, then a square.'; } catch (_) {}
        try { renderScrabbleRack(); } catch (_) {}
      }
    } else {
      scrabble.turn = scrabble.turn === 1 ? 2 : 1;
      try {
        document.getElementById('scrabble-status').textContent =
          (scrabble.turn === 1 ? 'Player 1' : 'Player 2') + ' turn (hotseat).';
      } catch (_) {}
      try { renderScrabbleRack(); } catch (_) {}
    }
  }

  function cpuScrabble() {
    try {
      if (!scrabble) return;
      if (scrabble.mode !== 'cpu') {
        document.getElementById('scrabble-status').textContent = 'Computer skipped (not CPU mode).';
        return;
      }
      scrabble.turn = 2;
      const rack = scrabble.racks[2];
      if (!rack || !rack.length) {
        document.getElementById('scrabble-log').textContent = 'Computer passes (empty rack).';
        if (maybeEndScrabbleAfterPass()) return;
        // If bag still has tiles but rack empty, rare — still treat as pass
        scrabble.turn = 1;
        renderScrabbleRack();
        document.getElementById('scrabble-status').textContent = 'Your turn.';
        return;
      }

      document.getElementById('scrabble-status').textContent = 'Computer is thinking…';

      /** Only words in SCRABBLE_DICT are allowed for the computer */
      function allWordsInDict(words) {
        if (!words || !words.length) return false;
        return words.every(w => {
          const word = String(w.word || w || '').toUpperCase();
          return word.length >= 2 && SCRABBLE_DICT.has(word);
        });
      }

      function planPlacement(word, dir, r0, c0) {
        const need = [];
        const path = [];
        for (let i = 0; i < word.length; i++) {
          const r = dir === 'h' ? r0 : r0 + i;
          const c = dir === 'h' ? c0 + i : c0;
          if (r < 0 || r > 14 || c < 0 || c > 14) return null;
          const cell = scrabble.board[r][c];
          const ch = word[i];
          if (cell) {
            if (tileDisplayLetter(cell) !== ch) return null;
            path.push({ r, c, letter: ch, fromBoard: true });
          } else {
            path.push({ r, c, letter: ch, fromBoard: false });
            need.push(ch);
          }
        }
        if (!need.length) return null;
        if (scrabble.firstMove && !path.some(p => p.r === 7 && p.c === 7)) return null;
        const pool = rack.map(t => ({ t, used: false }));
        const pend = [];
        for (const ch of need) {
          let idx = pool.findIndex(p => !p.used && !p.t.isBlank && p.t.letter === ch);
          if (idx < 0) idx = pool.findIndex(p => !p.used && p.t.isBlank);
          if (idx < 0) return null;
          pool[idx].used = true;
          const tile = Object.assign({}, pool[idx].t);
          if (tile.isBlank) { tile.blankLetter = ch; tile.letter = ch; }
          const cell = path.find(p => !p.fromBoard && !p._assigned && p.letter === ch);
          if (!cell) return null;
          cell._assigned = true;
          pend.push({ r: cell.r, c: cell.c, tile });
        }
        return pend;
      }

      function scoreCandidate(pend) {
        const backup = scrabble.pending;
        scrabble.pending = pend;
        let result;
        try { result = validatePlacement(); } catch (e) { result = { ok: false }; }
        scrabble.pending = backup;
        if (!result || !result.ok) return null;
        // Reject if any formed word is missing from the dictionary
        if (!allWordsInDict(result.words)) return null;
        return {
          pend: pend.map(p => ({ r: p.r, c: p.c, tile: Object.assign({}, p.tile) })),
          score: result.total,
          words: result.words
        };
      }

      const anchors = [];
      if (scrabble.firstMove) {
        anchors.push({ r: 7, c: 7 });
      } else {
        for (let r = 0; r < 15; r++) {
          for (let c = 0; c < 15; c++) {
            if (scrabble.board[r][c]) continue;
            const touch = [[0,1],[0,-1],[1,0],[-1,0]].some(([dr,dc]) => {
              const rr = r+dr, cc = c+dc;
              return rr>=0&&rr<15&&cc>=0&&cc<15&&scrabble.board[rr][cc];
            });
            if (touch) anchors.push({ r, c });
          }
        }
      }
      if (!anchors.length) anchors.push({ r: 7, c: 7 });

      let best = null;
      function consider(word) {
        // Candidate stem must be in dictionary
        if (!word || word.length < 2 || !SCRABBLE_DICT.has(word)) return;
        for (const a of anchors) {
          for (const dir of ['h', 'v']) {
            for (let i = 0; i < word.length; i++) {
              const r0 = dir === 'h' ? a.r : a.r - i;
              const c0 = dir === 'h' ? a.c - i : a.c;
              const pend = planPlacement(word, dir, r0, c0);
              if (!pend) continue;
              const scored = scoreCandidate(pend);
              if (scored && (!best || scored.score > best.score)) best = scored;
            }
          }
        }
      }

      // Search dictionary words only (local SCRABBLE_DICT)
      const dictList = [...SCRABBLE_DICT].filter(w => w.length >= 2 && w.length <= Math.min(7, rack.length));
      dictList.sort((a, b) => a.length - b.length);
      for (let i = 0; i < Math.min(dictList.length, 2000); i++) {
        consider(dictList[i]);
        if (best && best.score >= 14) break;
      }

      // Extra pass: every 2-letter dict word formable from rack
      if (!best) {
        const seen = new Set();
        for (let i = 0; i < rack.length; i++) {
          for (let j = 0; j < rack.length; j++) {
            if (i === j) continue;
            const A = rack[i].isBlank ? 'ABCDEFGHIJKLMNOPQRSTUVWXYZ' : rack[i].letter;
            const B = rack[j].isBlank ? 'ABCDEFGHIJKLMNOPQRSTUVWXYZ' : rack[j].letter;
            for (const a of A) {
              for (const b of B) {
                const w = a + b;
                if (seen.has(w)) continue;
                seen.add(w);
                if (SCRABBLE_DICT.has(w)) consider(w);
              }
            }
          }
        }
      }

      if (!best) {
        document.getElementById('scrabble-status').textContent = 'Computer passes.';
        document.getElementById('scrabble-log').textContent = 'Computer passes (no dictionary word).';
        if (maybeEndScrabbleAfterPass()) return;
        scrabble.turn = 1;
        renderScrabbleRack();
        document.getElementById('scrabble-status').textContent = 'Your turn.';
        return;
      }

      // Commit only after re-checking dictionary on the live placement
      const usedIds = [];
      best.pend.forEach(p => {
        const want = tileDisplayLetter(p.tile);
        let i = rack.findIndex(t => !usedIds.includes(t.id) && !t.isBlank && t.letter === want);
        if (i < 0) i = rack.findIndex(t => !usedIds.includes(t.id) && t.isBlank);
        if (i >= 0) {
          const t = rack.splice(i, 1)[0];
          if (t.isBlank) { t.blankLetter = want; t.letter = want; }
          p.tile = t;
          usedIds.push(t.id);
        }
      });
      scrabble.pending = best.pend;
      const result = validatePlacement();
      if (!result.ok || !allWordsInDict(result.words)) {
        // Put tiles back — never play non-dictionary words
        scrabble.pending.forEach(p => {
          if (p.tile.isBlank) { p.tile.blankLetter = null; p.tile.letter = '?'; }
          rack.push(p.tile);
        });
        scrabble.pending = [];
        document.getElementById('scrabble-log').textContent = 'Computer passes (word not in dictionary).';
        if (maybeEndScrabbleAfterPass()) return;
        scrabble.turn = 1;
        renderScrabbleBoard();
        renderScrabbleRack();
        document.getElementById('scrabble-status').textContent = 'Your turn.';
        return;
      }

      scrabble.pending.forEach(p => {
        scrabble.board[p.r][p.c] = Object.assign({}, p.tile, { owner: 2 });
      });
      scrabble.scores[2] += result.total;
      scrabble.firstMove = false;
      document.getElementById('scrabble-score-opp').textContent = 'Opp: ' + scrabble.scores[2];
      document.getElementById('scrabble-log').textContent =
        'Computer played ' + result.words.map(w => w.word).join(', ') + ' (+' + result.total + ')';
      if (result.words[0]) showMeaning(result.words[0].word);
      scrabble.pending = [];
      const needDraw = 7 - scrabble.racks[2].length;
      if (needDraw > 0) scrabble.racks[2] = scrabble.racks[2].concat(drawFromBag(needDraw));
      
      if (maybeEndScrabbleAfterPlay(2)) return;
renderScrabbleBoard();
      scrabble.turn = 1;
      renderScrabbleRack();
      document.getElementById('scrabble-status').textContent = 'Your turn — select a tile, then a square.';
    } catch (err) {
      console.error('[scrabble cpu]', err);
      try {
        document.getElementById('scrabble-log').textContent = 'Computer error — your turn continues.';
        if (scrabble) scrabble.turn = 1;
        renderScrabbleRack();
        document.getElementById('scrabble-status').textContent = 'Your turn.';
      } catch (_) {}
    }
  }

  function recallPending() {
    if (!scrabble || !scrabble.pending.length) return;
    scrabble.pending.forEach(p => scrabble.racks[scrabble.turn].push(p.tile));
    scrabble.pending = [];
    selectedTileId = null;
    renderScrabbleBoard();
    renderScrabbleRack();
    document.getElementById('scrabble-status').textContent = 'Tiles returned to rack.';
  }


  // ---- Online invite: Socket.io real-time (/scrabble-socket) + REST fallback ----
  let scrabblePollTimer = null;
  let scrabbleSocket = null;

  function stopScrabblePoll() {
    if (scrabblePollTimer) { clearInterval(scrabblePollTimer); scrabblePollTimer = null; }
  }
  window.stopScrabblePoll = stopScrabblePoll;
  window._7kGetScrabble = function () { return scrabble; };
  window._7kGetScrabbleSocket = function () { return scrabbleSocket; };
  window._7kClearScrabble = function () {
    try { stopScrabblePoll(); } catch (_) {}
    try {
      if (scrabbleSocket) {
        scrabbleSocket.removeAllListeners();
        scrabbleSocket.disconnect();
      }
    } catch (_) {}
    scrabbleSocket = null;
    scrabble = null;
  };


  // Link friend activity-invite session → shared Scrabble room (synced board)
  window._7kStartScrabbleFromDuo = async function (session) {
    try {
      if (!session || session.activityType !== 'scrabble') return;
      const user = DB.currentUser;
      if (!user) return;
      document.querySelector('.dash-tab[data-panel="puzzle"]')?.click();
      setTimeout(async function () {
        document.getElementById('btn-open-scrabble')?.click();
        document.getElementById('scrabble-online-bar')?.classList.remove('hidden');
        // Deterministic room code from session id (6 chars)
        const raw = String(session.id || '').replace(/[^a-zA-Z0-9]/g, '').toUpperCase();
        const code = (raw.slice(-6) || 'SCR001').slice(0, 6);
        const sock = connectScrabbleSocket();
        const isHost = String(session.hostId) === String(user.id);
        const myName = user.fullName || user.username || 'Player';
        const friendName = isHost ? (session.guestName || 'Friend') : (session.hostName || 'Friend');

        function afterRoom(data) {
          if (!data || !data.ok) {
            // fallback create
            return;
          }
          if (!scrabble) initScrabble();
          scrabble.mode = 'online';
          scrabble.roomCode = data.code || code;
          scrabble.mySeat = data.seat || (isHost ? 1 : 2);
          scrabble.playerNames = {
            1: isHost ? myName : friendName,
            2: isHost ? friendName : myName
          };
          if (data.room && data.room.state) applyOnlineState(data.room.state);
          document.getElementById('scrabble-room-info').textContent =
            'Live with ' + friendName + ' · Room ' + scrabble.roomCode;
          updateScrabbleNamesUI();
          stopScrabblePoll();
          scrabblePollTimer = setInterval(pollScrabbleRoom, 2000);
          // Host pushes initial empty state with names
          if (isHost) {
            pushOnlineMove({
              turn: 1,
              firstMove: true,
              lastLog: myName + ' vs ' + friendName + ' — game started'
            });
          } else if (sock && sock.connected) {
            sock.emit('scrabble:sync-request', { code: scrabble.roomCode });
          }
        }

        const tryJoin = function () {
          if (!sock) return;
          if (isHost) {
            sock.emit('scrabble:create', {
              name: myName,
              userId: user.id,
              state: null
            }, function (res) {
              afterRoom(res);
              // Publish room code so guest can join the same board
              try {
                const token = localStorage.getItem('sevenk_jwt');
                if (res && res.ok && res.code && session.id && token) {
                  fetch('/api/activity-session/scrabble-code', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + token },
                    body: JSON.stringify({ sessionId: session.id, code: res.code })
                  }).catch(function () {});
                }
              } catch (_) {}
            });
          } else {
            // Guest: poll until host publishes scrabbleCode, then join
            let tries = 0;
            const tryGuestJoin = async function () {
              tries++;
              let joinCode = session.scrabbleCode || '';
              try {
                const token = localStorage.getItem('sevenk_jwt');
                const r = await fetch('/api/activity-session', {
                  headers: { Authorization: 'Bearer ' + token },
                  cache: 'no-store'
                });
                const d = await r.json().catch(function () { return {}; });
                if (d.session && d.session.scrabbleCode) {
                  joinCode = d.session.scrabbleCode;
                  window._7kDuoSession = d.session;
                }
              } catch (_) {}
              if (!joinCode) {
                if (tries < 20) setTimeout(tryGuestJoin, 1500);
                else document.getElementById('scrabble-status').textContent = 'Waiting for host room…';
                return;
              }
              sock.emit('scrabble:join', {
                code: joinCode,
                name: myName,
                userId: user.id
              }, afterRoom);
            };
            tryGuestJoin();
          }
        };

        if (sock && !sock.connected) {
          sock.once('connect', tryJoin);
          setTimeout(tryJoin, 2000);
        } else {
          tryJoin();
        }
      }, 400);
    } catch (e) {
      console.warn('[scrabble duo]', e);
    }
  };

    function connectScrabbleSocket() {
    if (scrabbleSocket && scrabbleSocket.connected) return scrabbleSocket;
    if (typeof io === 'undefined') {
      console.warn('[scrabble] Socket.io client not loaded – will use REST poll fallback');
      return null;
    }
    const origin = window.location.origin;
    if (origin === 'null' || origin.startsWith('file:')) return null;
    if (scrabbleSocket) {
      try { scrabbleSocket.removeAllListeners(); scrabbleSocket.disconnect(); } catch (_) {}
      scrabbleSocket = null;
    }
    scrabbleSocket = io(origin, {
      path: '/scrabble-socket',
      transports: ['websocket', 'polling'],
      reconnection: true,
      reconnectionAttempts: 8,
      timeout: 10000
    });
    scrabbleSocket.on('connect', () => {
      console.log('[scrabble] socket connected', scrabbleSocket.id);
      window._scrabbleSocket = scrabbleSocket;
    });
    scrabbleSocket.on('connect_error', (err) => console.warn('[scrabble] connect_error', err && err.message));
    scrabbleSocket.on('scrabble:state', (p) => {
      if (p && p.state) applyOnlineState(p.state);
    });
    scrabbleSocket.on('scrabble:players', (p) => {
      const info = document.getElementById('scrabble-room-info');
      if (!scrabble) return;
      const list = p.players || [];
      scrabble.playerNames = scrabble.playerNames || {};
      list.forEach(function (pl) {
        if (pl && pl.seat) scrabble.playerNames[pl.seat] = pl.name || ('Player ' + pl.seat);
      });
      const n = list.length;
      const n1 = scrabble.playerNames[1] || 'Player 1';
      const n2 = scrabble.playerNames[2] || 'Player 2';
      if (info) {
        info.textContent = 'Room ' + (scrabble.roomCode || '') + ' · ' + n1 + ' vs ' + (n > 1 ? n2 : 'waiting…') +
          (n < 2 ? ' — share code with a friend' : ' — live');
      }
      try { updateScrabbleNamesUI(); } catch (_) {}
    });
    scrabbleSocket.on('scrabble:room', (p) => {
      if (!p || !p.ok || !scrabble) return;
      scrabble.roomCode = p.code;
      scrabble.mySeat = p.seat;
      if (p.room && p.room.state) applyOnlineState(p.room.state);
    });
    return scrabbleSocket;
  }

  async function pushOnlineMove(payload) {
    if (!scrabble?.roomCode) return;
    const state = {
      board: scrabble.board,
      racks: scrabble.racks,
      scores: scrabble.scores,
      turn: payload.turn != null ? payload.turn : scrabble.turn,
      firstMove: payload.firstMove != null ? payload.firstMove : scrabble.firstMove,
      bag: scrabble.bag,
      playerNames: scrabble.playerNames || null,
      lastLog: payload.lastLog || (payload.words ? `Played ${payload.words} (+${payload.points || 0})` : undefined)
    };
    Object.assign(scrabble, {
      turn: state.turn,
      firstMove: state.firstMove
    });
    // Dual-write: socket (realtime) AND REST (shared room store / poll clients)
    const sock = connectScrabbleSocket();
    if (sock) {
      const emitState = () => {
        try {
          sock.emit('scrabble:state', { code: scrabble.roomCode, fromSeat: scrabble.mySeat, state });
        } catch (e) { console.warn('scrabble socket emit failed', e); }
      };
      if (sock.connected) emitState();
      else sock.once('connect', emitState);
    }
    try {
      const token = localStorage.getItem('sevenk_jwt') || localStorage.getItem('7k_token') || sessionStorage.getItem('7k_token') || '';
      await fetch('/api/scrabble/rooms/' + encodeURIComponent(scrabble.roomCode) + '/state', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', ...(token ? { Authorization: 'Bearer ' + token } : {}) },
        body: JSON.stringify({ ...payload, ...state })
      });
    } catch (e) {
      console.warn('scrabble REST push failed', e);
    }
  }

  window._7kApplyScrabbleState = function (st) { try { if (typeof applyOnlineState === "function") applyOnlineState(st); } catch(e){} };
  function applyOnlineState(st) {
    if (!scrabble || !st) return;
    if (st.ended) {
      try {
        document.getElementById('scrabble-status').textContent = st.lastLog || 'Game ended by opponent.';
        document.getElementById('scrabble-log').textContent = st.lastLog || 'Game ended.';
      } catch (_) {}
      setTimeout(function () { endActiveGame('scrabble'); }, 800);
      return;
    }
    if (st.board) {
      try {
        scrabble.board = st.board.map(row => (row || []).map(cell => cell ? Object.assign({}, cell) : null));
      } catch (_) {
        scrabble.board = st.board;
      }
    }
    if (st.scores) scrabble.scores = Object.assign({ 1: 0, 2: 0 }, st.scores);
    if (st.racks) {
      scrabble.racks = scrabble.racks || { 1: [], 2: [] };
      if (st.racks[1]) scrabble.racks[1] = st.racks[1].slice();
      if (st.racks[2]) scrabble.racks[2] = st.racks[2].slice();
    }
    if (typeof st.turn === 'number') scrabble.turn = st.turn;
    if (typeof st.firstMove === 'boolean') scrabble.firstMove = st.firstMove;
    if (Array.isArray(st.bag)) scrabble.bag = st.bag.slice();
    if (st.playerNames) scrabble.playerNames = Object.assign({}, st.playerNames);
    scrabble.pending = [];
    selectedTileId = null;
    const my = scrabble.mySeat || 1;
    const opp = my === 1 ? 2 : 1;
    const myName = (scrabble.playerNames && scrabble.playerNames[my]) || 'You';
    const oppName = (scrabble.playerNames && scrabble.playerNames[opp]) || 'Opponent';
    const youEl = document.getElementById('scrabble-score-you');
    const oppEl = document.getElementById('scrabble-score-opp');
    if (youEl) youEl.textContent = myName + ': ' + (scrabble.scores[my] || 0);
    if (oppEl) oppEl.textContent = oppName + ': ' + (scrabble.scores[opp] || 0);
    if (st.lastLog) {
      const logEl = document.getElementById('scrabble-log');
      if (logEl) logEl.textContent = st.lastLog;
    }
    renderScrabbleBoard();
    renderScrabbleRack();
    try { updateBagCountUI(); } catch (_) {}
    const myTurn = scrabble.turn === my;
    const statusEl = document.getElementById('scrabble-status');
    if (statusEl) {
      statusEl.textContent = myTurn
        ? 'Your turn (' + myName + ') — select a tile, then a square.'
        : oppName + "'s turn — wait for their move…";
    }
    try { updateScrabbleNamesUI(); } catch (_) {}
  }

  function updateScrabbleNamesUI() {
    if (!scrabble) return;
    const info = document.getElementById('scrabble-room-info');
    const n1 = (scrabble.playerNames && scrabble.playerNames[1]) || 'Player 1';
    const n2 = (scrabble.playerNames && scrabble.playerNames[2]) || 'Player 2';
    const my = scrabble.mySeat || 1;
    if (info && scrabble.mode === 'online') {
      info.textContent = 'Room ' + (scrabble.roomCode || '') + ' · ' + n1 + ' vs ' + n2 +
        ' · Turn: ' + ((scrabble.playerNames && scrabble.playerNames[scrabble.turn]) || ('P' + scrabble.turn)) +
        (scrabble.turn === my ? ' (you)' : '');
    }
    const you = document.getElementById('scrabble-score-you');
    const opp = document.getElementById('scrabble-score-opp');
    if (you) you.textContent = ((scrabble.playerNames && scrabble.playerNames[my]) || 'You') + ': ' + (scrabble.scores[my] || 0);
    if (opp) {
      const o = my === 1 ? 2 : 1;
      opp.textContent = ((scrabble.playerNames && scrabble.playerNames[o]) || 'Opponent') + ': ' + (scrabble.scores[o] || 0);
    }
  }

  async function pollScrabbleRoom() {
    if (!scrabble?.roomCode) return;
    // Prefer socket sync request
    const sock = scrabbleSocket;
    if (sock && sock.connected) {
      sock.emit('scrabble:sync-request', { code: scrabble.roomCode });
      return;
    }
    try {
      const res = await fetch('/api/scrabble/rooms/' + encodeURIComponent(scrabble.roomCode));
      const data = await res.json().catch(() => ({}));
      if (!res.ok) return;
      if (data.state) applyOnlineState(data.state);
      if (data.players) {
        const info = document.getElementById('scrabble-room-info');
        if (info) info.textContent = `Room ${scrabble.roomCode} · ${data.players.length}/2 players` +
          (data.players.length < 2 ? ' — share code with a friend' : '');
      }
    } catch (_) {}
  }

  async function createScrabbleRoom() {
    const user = DB.currentUser;
    if (!user) return alert('Sign in first to create an online room.');
    initScrabble();
    scrabble.mode = 'online';
    scrabble.mySeat = 1;
    const bar = document.getElementById('scrabble-online-bar');
    bar?.classList.remove('hidden');

    const sock = connectScrabbleSocket();
    const initialState = {
      board: scrabble.board,
      racks: scrabble.racks,
      scores: scrabble.scores,
      turn: 1,
      firstMove: true,
      bag: scrabble.bag
    };

    const onCreated = (data) => {
      if (!data || !data.ok) {
        alert((data && data.error) || 'Could not create room');
        return;
      }
      scrabble.roomCode = data.code;
      scrabble.mySeat = data.seat || 1;
      document.getElementById('scrabble-room-info').textContent =
        `Invite code: ${data.code} — share with a friend. Waiting for player 2… (live socket)`;
      try { navigator.clipboard.writeText(data.code); } catch (_) {}
      document.getElementById('scrabble-status').textContent = 'Online room ready. Waiting for friend to join…';
      stopScrabblePoll();
      // Light poll only as safety net when socket drops
      scrabblePollTimer = setInterval(pollScrabbleRoom, 2000);
    };

    if (sock) {
      if (!sock.connected) {
        await new Promise((resolve) => {
          const t = setTimeout(resolve, 2500);
          sock.once('connect', () => { clearTimeout(t); resolve(); });
        });
      }
      if (sock.connected) {
        sock.emit('scrabble:create', {
          name: user.fullName || user.username,
          userId: user.id,
          state: initialState
        }, onCreated);
        return;
      }
    }

    // REST fallback
    try {
      const token = localStorage.getItem('sevenk_jwt') || localStorage.getItem('7k_token') || sessionStorage.getItem('7k_token') || '';
      const res = await fetch('/api/scrabble/rooms', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', ...(token ? { Authorization: 'Bearer ' + token } : {}) },
        body: JSON.stringify({ name: user.fullName || user.username, userId: user.id, state: initialState })
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data.error || 'Could not create room');
      onCreated({ ok: true, code: data.code, seat: 1 });
      stopScrabblePoll();
      scrabblePollTimer = setInterval(pollScrabbleRoom, 2000);
    } catch (e) {
      alert(e.message || 'Online room failed');
    }
  }

  async function joinScrabbleRoom() {
    const code = (document.getElementById('scrabble-join-code')?.value || '').trim().toUpperCase();
    if (!code) return alert('Enter the invite code');
    const user = DB.currentUser;
    if (!user) return alert('Sign in first to join an online room.');

    const sock = connectScrabbleSocket();
    const finishJoin = (data) => {
      if (!data || !data.ok) {
        alert((data && data.error) || 'Could not join');
        return;
      }
      initScrabble();
      scrabble.mode = 'online';
      scrabble.roomCode = data.code || code;
      scrabble.mySeat = data.seat || 2;
      if (data.room && data.room.state) applyOnlineState(data.room.state);
      else if (data.state) applyOnlineState(data.state);
      document.getElementById('scrabble-online-bar')?.classList.remove('hidden');
      document.getElementById('scrabble-room-info').textContent =
        `Joined room ${scrabble.roomCode} as Player ${scrabble.mySeat} (live)`;
      stopScrabblePoll();
      scrabblePollTimer = setInterval(pollScrabbleRoom, 2000);
      if (sock && sock.connected) sock.emit('scrabble:sync-request', { code: scrabble.roomCode });
    };

    if (sock) {
      if (!sock.connected) {
        await new Promise((resolve) => {
          const t = setTimeout(resolve, 2500);
          sock.once('connect', () => { clearTimeout(t); resolve(); });
        });
      }
      if (sock.connected) {
        sock.emit('scrabble:join', {
          code,
          name: user.fullName || user.username,
          userId: user.id
        }, finishJoin);
        return;
      }
    }

    try {
      const token = localStorage.getItem('sevenk_jwt') || localStorage.getItem('7k_token') || sessionStorage.getItem('7k_token') || '';
      const res = await fetch('/api/scrabble/rooms/' + encodeURIComponent(code) + '/join', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', ...(token ? { Authorization: 'Bearer ' + token } : {}) },
        body: JSON.stringify({ name: user.fullName || user.username, userId: user.id })
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data.error || 'Could not join');
      finishJoin({ ok: true, code, seat: data.seat || 2, state: data.state });
      stopScrabblePoll();
      scrabblePollTimer = setInterval(pollScrabbleRoom, 2000);
    } catch (e) {
      alert(e.message || 'Join failed');
    }
  }

  document.getElementById('btn-open-scrabble')?.addEventListener('click', () => {
    ['game-chess','game-memory','game-scrabble','game-triangle','classic-puzzle-wrap','game-pattern'].forEach(id => {
      document.getElementById(id)?.classList.add('hidden');
    });
    document.getElementById('game-scrabble')?.classList.remove('hidden');
    const mode = document.getElementById('scrabble-mode')?.value || 'cpu';
    document.getElementById('scrabble-online-bar')?.classList.toggle('hidden', mode !== 'online');
    initScrabble();
  });
  document.getElementById('scrabble-mode')?.addEventListener('change', () => {
    const mode = document.getElementById('scrabble-mode')?.value || 'cpu';
    document.getElementById('scrabble-online-bar')?.classList.toggle('hidden', mode !== 'online');
    stopScrabblePoll();
    initScrabble();
  });
  document.getElementById('btn-scrabble-create-room')?.addEventListener('click', createScrabbleRoom);
  document.getElementById('btn-scrabble-join-room')?.addEventListener('click', joinScrabbleRoom);
  document.getElementById('btn-scrabble-back')?.addEventListener('click', () => endActiveGame('scrabble'));
  document.getElementById('btn-scrabble-end')?.addEventListener('click', () => endActiveGame('scrabble'));
  document.getElementById('btn-scrabble-reset')?.addEventListener('click', () => { stopScrabblePoll(); initScrabble(); });
  document.getElementById('btn-scrabble-clear')?.addEventListener('click', recallPending);
  document.getElementById('btn-scrabble-submit')?.addEventListener('click', () => { submitScrabbleWord(); });
  document.getElementById('btn-scrabble-shuffle')?.addEventListener('click', () => {
    if (!scrabble) return;
    const seat = scrabble.mode === 'online' ? (scrabble.mySeat || scrabble.turn) : scrabble.turn;
    shuffleArr(scrabble.racks[seat]);
    renderScrabbleRack();
  });
  document.getElementById('btn-scrabble-pass')?.addEventListener('click', async () => {
    if (!scrabble) return;
    if (scrabble.gameOver) {
      try { document.getElementById('scrabble-status').textContent = 'Game already over.'; } catch (_) {}
      return;
    }
    recallPending();
    document.getElementById('scrabble-log').textContent = (scrabble.turn === 1 ? 'You' : 'Player ' + scrabble.turn) + ' passed.';
    if (maybeEndScrabbleAfterPass()) return;
    if (scrabble.mode === 'online' && scrabble.roomCode) {
      const next = scrabble.turn === 1 ? 2 : 1;
      await pushOnlineMove({ type: 'pass', turn: next, scores: scrabble.scores, board: scrabble.board, racks: scrabble.racks, bag: scrabble.bag, firstMove: scrabble.firstMove, lastLog: 'Player ' + scrabble.turn + ' passed. (' + scrabble.consecutivePasses + ' consecutive)' });
      scrabble.turn = next;
      renderScrabbleRack();
      return;
    }
    nextScrabbleTurn();
  });

  // Exchange selected rack tiles with the bag (professional Scrabble rule)
  document.getElementById('btn-scrabble-exchange')?.addEventListener('click', () => {
    if (!scrabble) return;
    if (scrabble.mode === 'online' && scrabble.mySeat && scrabble.turn !== scrabble.mySeat) {
      document.getElementById('scrabble-status').textContent = 'Wait for your turn to exchange.';
      return;
    }
    if (!scrabble.bag.length) {
      document.getElementById('scrabble-status').textContent = 'Bag is empty — cannot exchange.';
      return;
    }
    recallPending();
    const seat = (scrabble.mode === 'online' && scrabble.mySeat) ? scrabble.mySeat : scrabble.turn;
    const rack = scrabble.racks[seat] || [];
    // If a tile is selected, exchange only that; otherwise require selection of 1+
    let toSwap = [];
    if (selectedTileId) {
      const t = rack.find(x => x.id === selectedTileId);
      if (t) toSwap = [t];
    }
    if (!toSwap.length) {
      document.getElementById('scrabble-status').textContent = 'Select one or more tiles on your rack, then Exchange.';
      // Allow multi-select via data attribute if present
      const selected = rack.filter(t => t._exchangeMarked);
      if (selected.length) toSwap = selected;
    }
    if (!toSwap.length) return;
    const n = Math.min(toSwap.length, scrabble.bag.length);
    if (n < 1) return;
    const swapIds = new Set(toSwap.slice(0, n).map(t => t.id));
    const returning = rack.filter(t => swapIds.has(t.id));
    scrabble.racks[seat] = rack.filter(t => !swapIds.has(t.id));
    returnToBag(returning);
    const drawn = drawFromBag(returning.length);
    scrabble.racks[seat] = scrabble.racks[seat].concat(drawn);
    selectedTileId = null;
    renderScrabbleRack();
    document.getElementById('scrabble-log').textContent = 'Exchanged ' + returning.length + ' tile(s).';
    document.getElementById('scrabble-status').textContent = 'Tiles exchanged from the bag.';
    // Exchange costs the turn in classic rules
    nextScrabbleTurn();
  });

  // ---- Bigger Triangle Claim (5 rows) ----
  // Override triangle init if present by redefining click on open
  const triBtn = document.getElementById('btn-open-triangle');
  if (triBtn) {
    triBtn.addEventListener('click', () => {
      setTimeout(() => {
        // rebuild larger board if tri state exists in outer scope - local larger version
        const host = document.getElementById('tri-board');
        if (!host) return;
        host.style.width = 'min(100%, 380px)';
        host.style.height = '360px';
      }, 50);
    });
  }

  // ---- Arena: poll open rooms + join in last 20s ----
  function refreshOpenRooms() {
    try {
      const sock = typeof getArenaSocket === 'function' ? getArenaSocket() : (window.arenaSocket || null);
      // try from closure - emit if socket available globally
      if (window._arenaSocket && window._arenaSocket.connected) {
        window._arenaSocket.emit('quiz:list-open-rooms');
      }
    } catch (_) {}
  }
  // Hook after arena socket create - poll
  setInterval(() => {
    try {
      // find socket via document presence
      if (document.getElementById('panel-arena')?.classList.contains('active')) {
        document.dispatchEvent(new CustomEvent('7k-arena-poll-open'));
      }
    } catch (_) {}
  }, 3000);

  // Patch: listen for open rooms on any socket.io connection if possible
  document.addEventListener('7k-arena-poll-open', () => {
    // no-op placeholder; client arena module may set window._arenaSocket
  });

  // Enhance existing arena UI if list exists
  function renderOpenRoomsList(rooms) {
    const host = document.getElementById('arena-open-rooms-list');
    if (!host) return;
    if (!rooms || !rooms.length) {
      host.innerHTML = '<p class="hint">No open quizzes right now. Start one or wait for a friend.</p>';
      return;
    }
    host.innerHTML = rooms.map(r => `
      <div class="report-item">
        <div class="meta">${r.countdownSec}s left · ${r.players.length} player(s) · ${r.seatsLeft} seat(s)</div>
        <strong>${(r.players || []).map(p => p.name).join(', ') || 'Quiz room'}</strong>
        <div style="margin-top:0.4rem">
          <button type="button" class="btn btn-sm btn-primary" data-join-room="${r.roomId}" ${r.countdownSec <= 0 ? 'disabled' : ''}>Join</button>
        </div>
      </div>
    `).join('');
    host.querySelectorAll('[data-join-room]').forEach(btn => {
      btn.addEventListener('click', () => {
        const user = DB.currentUser;
        if (!user) return alert('Sign in first');
        const sock = window._arenaSocket;
        if (!sock || !sock.connected) return alert('Arena not connected — open Quiz Arena and wait for connection.');
        sock.emit('quiz:join-open-room', {
          roomId: btn.dataset.joinRoom,
          userId: user.id,
          name: user.fullName || user.username
        });
      });
    });
  }
  window.renderOpenRoomsList = renderOpenRoomsList;

  // Parent can remove default activities from kid pie (toggle active for family)
  // Admin already has delete — parent edit rewards panel may list activities
  // Soft: if parent has activity list with remove buttons elsewhere, leave it

  console.log('[uxPack2] wheel/scrabble/arena/books filters ready');
})();

(function arenaOpenRoomsPoll() {
  setInterval(() => {
    try {
      const panel = document.getElementById('panel-arena');
      if (!panel || !panel.classList.contains('active')) return;
      const sock = window._arenaSocket;
      if (sock && sock.connected) sock.emit('quiz:list-open-rooms');
    } catch (_) {}
  }, 2500);
})();



// ===== Music video reading notes + paragraph slideshow (library-style) =====
(function musicNotesSlideshow() {
  const SLIDES = [
    { text: 'Listen for the main melody — can you hum it?', emoji: '🎵' },
    { text: 'Which instruments or voices do you hear?', emoji: '🎸' },
    { text: 'What is the mood of this song? Happy, calm, energetic?', emoji: '😊' },
    { text: 'Write one new word or phrase you learned.', emoji: '📝' },
    { text: 'What message or story does the song tell?', emoji: '📖' },
    { text: 'Would you recommend this song to a friend? Why?', emoji: '🤝' }
  ];
  let idx = 0;

  function renderSlide() {
    const t = document.getElementById('music-slide-text');
    const img = document.getElementById('music-slide-image');
    const pos = document.getElementById('music-slide-pos');
    if (!SLIDES.length) return;
    const s = SLIDES[idx];
    if (t) t.textContent = s.text;
    if (img) img.textContent = s.emoji || '';
    if (pos) pos.textContent = (idx + 1) + ' / ' + SLIDES.length;
  }

  document.getElementById('btn-music-slide-prev')?.addEventListener('click', () => {
    idx = (idx - 1 + SLIDES.length) % SLIDES.length;
    renderSlide();
  });
  document.getElementById('btn-music-slide-next')?.addEventListener('click', () => {
    idx = (idx + 1) % SLIDES.length;
    renderSlide();
  });

  document.getElementById('btn-music-notes-save')?.addEventListener('click', () => {
    const notes = (document.getElementById('music-reading-notes')?.value || '').trim();
    const status = document.getElementById('music-notes-status');
    const title = document.getElementById('music-video-title')?.textContent || '';
    const sel = document.getElementById('music-video-select');
    const itemTitle = sel?.selectedOptions?.[0]?.textContent || title || 'Music';
    if (!notes) {
      if (status) status.textContent = 'Write something in the notes box first.';
      return;
    }
    if (!DB.currentUser) {
      if (status) status.textContent = 'Please sign in to save notes.';
      return;
    }
    DB.musicNotes = DB.musicNotes || [];
    DB.musicNotes.unshift({
      id: 'mn' + Date.now(),
      userId: DB.currentUser.id,
      kidName: DB.currentUser.fullName || DB.currentUser.username,
      title: itemTitle,
      notes,
      createdAt: new Date().toISOString()
    });
    if (typeof saveData === 'function') saveData(DB);
    if (status) status.textContent = 'Notes saved!';
    try {
      const token = localStorage.getItem('sevenk_jwt');
      if (token && typeof syncFamilyToServer === 'function') syncFamilyToServer();
    } catch (_) {}
  });

  // When music selection changes, reset slideshow
  document.getElementById('music-video-select')?.addEventListener('change', () => {
    idx = 0;
    renderSlide();
  });

  setTimeout(renderSlide, 400);
})();


// ===== Expand any game board to fullscreen =====
(function gameFullscreen() {
  function toggleFs(wrap) {
    if (!wrap) return;
    const on = wrap.classList.toggle('game-fs');
    document.body.style.overflow = on ? 'hidden' : '';
    const btn = wrap.querySelector('.btn-game-fs');
    if (btn) btn.textContent = on ? '⛶ Exit full' : '⛶ Full screen';
  }
  function ensureFsButton(wrapId) {
    const wrap = document.getElementById(wrapId);
    if (!wrap) return;
    const toolbar = wrap.querySelector('.game-toolbar');
    if (!toolbar) return;
    if (toolbar.querySelector('.btn-game-fs')) return;
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'btn btn-sm btn-secondary btn-game-fs';
    btn.textContent = '⛶ Full screen';
    btn.addEventListener('click', () => toggleFs(wrap));
    toolbar.appendChild(btn);
  }
  ['game-chess','game-memory','game-pattern','game-triangle','game-scrabble','classic-puzzle-wrap'].forEach(ensureFsButton);
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      document.querySelectorAll('.game-board-wrap.game-fs').forEach(w => {
        w.classList.remove('game-fs');
        const btn = w.querySelector('.btn-game-fs');
        if (btn) btn.textContent = '⛶ Full screen';
      });
      document.body.style.overflow = '';
    }
  });
})();


// =====================================================
// FRIENDS: codes, list, invites, party posts
// =====================================================
(function friendsAndParty() {
  function ensureFriends(user) {
    if (!user) return;
    if (!Array.isArray(user.friends)) user.friends = [];
    if (!Array.isArray(user.partyPosts)) user.partyPosts = [];
    if (!Array.isArray(user.friendInvites)) user.friendInvites = [];
  }

  function findKidByCode(code) {
    const c = String(code || '').trim().toUpperCase();
    if (!c) return null;
    return (DB.users || []).find(u => u.role === 'kid' && String(u.uniqueCode || u.unique_code || '').toUpperCase() === c) || null;
  }

  function renderFriendsDropdown() {
    const sel = document.getElementById('my-friends-dropdown');
    if (!sel || !DB.currentUser) return;
    ensureFriends(DB.currentUser);
    const list = DB.currentUser.friends || [];
    if (!list.length) {
      sel.innerHTML = '<option value="">— No friends yet —</option>';
      return;
    }
    sel.innerHTML = '<option value="">— ' + list.length + ' friend(s) —</option>' +
      list.map(f => '<option value="' + String(f.id).replace(/"/g,'') + '">' +
        String(f.name || f.username || 'Friend').replace(/</g,'&lt;') +
        (f.code ? ' · ' + String(f.code).replace(/</g,'&lt;') : '') +
        '</option>').join('');
  }

  function renderPartyFeed() {
    const feed = document.getElementById('friends-party-feed');
    if (!feed || !DB.currentUser) return;
    ensureFriends(DB.currentUser);
    const mine = DB.currentUser.partyPosts || [];
    // Also show parties from friends if we have them mirrored
    const friendParties = [];
    (DB.currentUser.friends || []).forEach(f => {
      const fu = (DB.users || []).find(u => u.id === f.id);
      if (fu && Array.isArray(fu.partyPosts)) {
        fu.partyPosts.forEach(p => friendParties.push({ ...p, fromName: fu.fullName || fu.username }));
      }
    });
    const all = mine.map(p => ({ ...p, fromName: 'You' })).concat(friendParties)
      .sort((a,b) => String(b.createdAt||'').localeCompare(String(a.createdAt||'')))
      .slice(0, 12);
    if (!all.length) {
      feed.innerHTML = '<p class="hint">No party posts yet.</p>';
      return;
    }
    feed.innerHTML = all.map(p => {
      const img = p.photoDataUrl ? '<img src="' + p.photoDataUrl + '" alt="Party" style="max-width:100%;max-height:140px;border-radius:10px;margin-top:0.35rem" />' : '';
      return '<div class="report-item"><div class="meta">' + String(p.fromName||'Friend').replace(/</g,'&lt;') +
        ' · ' + (p.createdAt ? new Date(p.createdAt).toLocaleString() : '') +
        '</div><strong>🎉 Party</strong><p style="margin:0.35rem 0 0">' + String(p.note||'').replace(/</g,'&lt;') +
        '</p>' + img + '</div>';
    }).join('');
  }

  async function refreshFriendsFromServer() {
    if (!DB.currentUser || DB.currentUser.role !== 'kid') return;
    const token = localStorage.getItem('sevenk_jwt');
    if (!token) return;
    try {
      const res = await fetch('/api/friends', {
        headers: { Authorization: 'Bearer ' + token, 'Cache-Control': 'no-cache' },
        cache: 'no-store'
      });
      if (!res.ok) return;
      const data = await res.json();
      ensureFriends(DB.currentUser);
      if (Array.isArray(data.friends)) DB.currentUser.friends = data.friends;
      DB.currentUser._pendingIncoming = data.incoming || [];
      DB.currentUser._pendingOutgoing = data.outgoing || [];
      renderFriendsDropdown();
      renderPendingInvites();
      if (typeof window._7kFillFriendSelects === 'function') window._7kFillFriendSelects();
      if (typeof saveData === 'function') saveData(DB);
    } catch (e) {
      console.warn('friends refresh failed', e);
    }
  }

  function renderPendingInvites() {
    const host = document.getElementById('friend-pending-list');
    if (!host || !DB.currentUser) return;
    const incoming = DB.currentUser._pendingIncoming || [];
    if (!incoming.length) {
      host.innerHTML = '<p class="hint" style="margin:0.25rem 0">No pending invitations.</p>';
      return;
    }
    host.innerHTML = incoming.map(inv => {
      const name = String(inv.fromName || 'A friend').replace(/</g, '&lt;');
      const code = String(inv.fromCode || '').replace(/</g, '&lt;');
      const id = String(inv.id || '').replace(/"/g, '');
      return '<div class="report-item" style="display:flex;flex-wrap:wrap;gap:0.4rem;align-items:center;justify-content:space-between">' +
        '<div><strong>' + name + '</strong>' + (code ? ' <span class="hint">(' + code + ')</span>' : '') +
        '<div class="hint">wants to be friends</div></div>' +
        '<div style="display:flex;gap:0.35rem">' +
        '<button type="button" class="btn btn-success btn-sm btn-friend-accept" data-invite-id="' + id + '">Accept</button>' +
        '<button type="button" class="btn btn-secondary btn-sm btn-friend-reject" data-invite-id="' + id + '">Reject</button>' +
        '</div></div>';
    }).join('');
  }

  document.getElementById('friend-pending-list')?.addEventListener('click', async (e) => {
    const btn = e.target.closest('.btn-friend-accept, .btn-friend-reject');
    if (!btn) return;
    const inviteId = btn.getAttribute('data-invite-id');
    const accept = btn.classList.contains('btn-friend-accept');
    const token = localStorage.getItem('sevenk_jwt');
    const status = document.getElementById('friend-add-status');
    if (!token || !inviteId) return;
    try {
      const res = await fetch('/api/friends/respond', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + token },
        body: JSON.stringify({ inviteId, accept })
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        if (status) status.textContent = data.error || 'Could not respond';
        return;
      }
      if (Array.isArray(data.friends)) DB.currentUser.friends = data.friends;
      if (status) status.textContent = data.message || (accept ? 'Friend added!' : 'Invitation declined');
      if (typeof showAppDialog === 'function') {
        showAppDialog({ title: accept ? 'Friends connected' : 'Invitation declined', message: data.message || '', type: accept ? 'success' : 'info' });
      }
      await refreshFriendsFromServer();
    } catch (err) {
      if (status) status.textContent = 'Network error – try again';
    }
  });

  document.getElementById('btn-add-friend')?.setAttribute('data-bound','1');
  document.getElementById('btn-add-friend')?.addEventListener('click', async () => {
    const status = document.getElementById('friend-add-status');
    const code = (document.getElementById('friend-code-input')?.value || '').trim().toUpperCase();
    if (!DB.currentUser || DB.currentUser.role !== 'kid') {
      if (status) status.textContent = 'Sign in as a kid to add friends.';
      return;
    }
    ensureFriends(DB.currentUser);
    if (!code) { if (status) status.textContent = 'Enter a friend code.'; return; }
    if (String(DB.currentUser.uniqueCode || '').toUpperCase() === code) {
      if (status) status.textContent = 'That is your own code.';
      return;
    }
    const token = localStorage.getItem('sevenk_jwt');
    if (!token) {
      if (status) status.textContent = 'Please sign in again.';
      return;
    }
    if (status) status.textContent = 'Sending invitation…';
    try {
      const res = await fetch('/api/friends/invite', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + token },
        body: JSON.stringify({ code })
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        if (status) status.textContent = data.error || 'Could not send invitation';
        return;
      }
      if (Array.isArray(data.friends)) DB.currentUser.friends = data.friends;
      document.getElementById('friend-code-input').value = '';
      if (status) status.textContent = data.message || 'Invitation sent!';
      if (typeof showAppDialog === 'function') {
        showAppDialog({
          title: data.alreadyFriends ? 'Already friends' : 'Invitation sent',
          message: data.message || 'Your friend will see Accept / Reject on their profile.',
          type: data.alreadyFriends ? 'info' : 'success'
        });
      }
      renderFriendsDropdown();
      await refreshFriendsFromServer();
    } catch (err) {
      if (status) status.textContent = 'Network error – check connection and try again.';
    }
  });

    document.getElementById('btn-remove-friend')?.addEventListener('click', async () => {
    const sel = document.getElementById('my-friends-dropdown');
    const id = sel?.value;
    const status = document.getElementById('friend-invite-status');
    if (!id) { if (status) status.textContent = 'Select a friend first.'; return; }
    const token = localStorage.getItem('sevenk_jwt');
    if (!token) { if (status) status.textContent = 'Please sign in again.'; return; }
    try {
      const res = await fetch('/api/friends/remove', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + token },
        body: JSON.stringify({ friendId: id })
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        if (status) status.textContent = data.error || 'Could not remove';
        return;
      }
      if (Array.isArray(data.friends)) DB.currentUser.friends = data.friends;
      if (status) status.textContent = 'Friend removed.';
      renderFriendsDropdown();
    } catch (e) {
      if (status) status.textContent = 'Network error.';
    }
  });

  document.getElementById('btn-invite-friend-quiz')?.addEventListener('click', () => {
    const sel = document.getElementById('my-friends-dropdown');
    const status = document.getElementById('friend-invite-status');
    if (!sel?.value) { if (status) status.textContent = 'Select a friend first.'; return; }
    const f = (DB.currentUser.friends || []).find(x => x.id === sel.value);
    if (!f) return;
    // Store invite for quiz arena join flow
    DB.currentUser.friendInvites = DB.currentUser.friendInvites || [];
    DB.currentUser.friendInvites.unshift({
      id: 'inv' + Date.now(),
      type: 'quiz',
      toId: f.id,
      toName: f.name,
      fromId: DB.currentUser.id,
      fromName: DB.currentUser.fullName || DB.currentUser.username,
      createdAt: new Date().toISOString()
    });
    // Mirror to friend
    const fu = (DB.users || []).find(u => u.id === f.id);
    if (fu) {
      ensureFriends(fu);
      fu.friendInvites = fu.friendInvites || [];
      fu.friendInvites.unshift({
        id: 'inv' + Date.now(),
        type: 'quiz',
        toId: f.id,
        fromId: DB.currentUser.id,
        fromName: DB.currentUser.fullName || DB.currentUser.username,
        message: (DB.currentUser.fullName || 'A friend') + ' invited you to a Quiz competition!',
        createdAt: new Date().toISOString()
      });
    }
    if (typeof saveData === 'function') saveData(DB);
    if (status) status.textContent = 'Quiz invite sent to ' + (f.name || 'friend') + '. Open Quiz Arena to play together.';
    alert('Invite sent to ' + (f.name || 'friend') + ' for Quiz Arena.');
  });

  document.getElementById('btn-invite-friend-game')?.addEventListener('click', () => {
    const sel = document.getElementById('my-friends-dropdown');
    const status = document.getElementById('friend-invite-status');
    if (!sel?.value) { if (status) status.textContent = 'Select a friend first.'; return; }
    const f = (DB.currentUser.friends || []).find(x => x.id === sel.value);
    if (!f) return;
    const game = prompt('Which game? (chess, memory, scrabble, pattern, triangle)', 'chess') || 'chess';
    const fu = (DB.users || []).find(u => u.id === f.id);
    if (fu) {
      ensureFriends(fu);
      fu.friendInvites = fu.friendInvites || [];
      fu.friendInvites.unshift({
        id: 'inv' + Date.now(),
        type: 'game',
        game: String(game).toLowerCase(),
        fromId: DB.currentUser.id,
        fromName: DB.currentUser.fullName || DB.currentUser.username,
        message: (DB.currentUser.fullName || 'A friend') + ' invited you to play ' + game + '!',
        createdAt: new Date().toISOString()
      });
    }
    if (typeof saveData === 'function') saveData(DB);
    if (status) status.textContent = 'Game invite (' + game + ') sent to ' + (f.name || 'friend') + '.';
    alert('Invite sent to ' + (f.name || 'friend') + ' for ' + game + '.');
  });

  let partyPhotoData = null;
  document.getElementById('party-photo-input')?.addEventListener('change', (e) => {
    const file = e.target.files && e.target.files[0];
    const prev = document.getElementById('party-photo-preview');
    if (!file) { partyPhotoData = null; if (prev) prev.classList.add('hidden'); return; }
    const reader = new FileReader();
    reader.onload = () => {
      partyPhotoData = reader.result;
      if (prev) { prev.src = partyPhotoData; prev.classList.remove('hidden'); }
    };
    reader.readAsDataURL(file);
  });

  document.getElementById('btn-post-party')?.addEventListener('click', () => {
    const status = document.getElementById('party-status');
    const note = (document.getElementById('party-note')?.value || '').trim();
    if (!DB.currentUser || DB.currentUser.role !== 'kid') {
      if (status) status.textContent = 'Sign in as a kid.';
      return;
    }
    if (!note && !partyPhotoData) {
      if (status) status.textContent = 'Add a note or photo.';
      return;
    }
    ensureFriends(DB.currentUser);
    DB.currentUser.partyPosts = DB.currentUser.partyPosts || [];
    DB.currentUser.partyPosts.unshift({
      id: 'party' + Date.now(),
      note,
      photoDataUrl: partyPhotoData,
      createdAt: new Date().toISOString()
    });
    if (DB.currentUser.partyPosts.length > 20) DB.currentUser.partyPosts.length = 20;
    if (typeof saveData === 'function') saveData(DB);
    if (status) status.textContent = 'Party posted! Friends can see it on their feed.';
    document.getElementById('party-note').value = '';
    partyPhotoData = null;
    const prev = document.getElementById('party-photo-preview');
    if (prev) prev.classList.add('hidden');
    renderPartyFeed();
  });

  // Event delegation backup so Add friend always works even if node recreated
  if (!document._friendInviteDelegated) {
    document._friendInviteDelegated = true;
    document.addEventListener('click', async (ev) => {
      const btn = ev.target && ev.target.closest && ev.target.closest('#btn-add-friend');
      if (!btn) return;
      // If direct listener already handled, skip double fire via flag
      if (btn._handling) return;
      btn._handling = true;
      setTimeout(() => { btn._handling = false; }, 800);
      // Direct listener on the button is preferred; this is only a safety net when that binding was missed
      if (btn.getAttribute('data-bound') === '1') return;
      const status = document.getElementById('friend-add-status');
      const code = (document.getElementById('friend-code-input')?.value || '').trim().toUpperCase();
      if (!DB.currentUser || DB.currentUser.role !== 'kid') {
        if (status) status.textContent = 'Sign in as a kid to add friends.';
        return;
      }
      if (!code) { if (status) status.textContent = 'Enter a friend code.'; return; }
      const token = localStorage.getItem('sevenk_jwt');
      if (!token) { if (status) status.textContent = 'Please sign in again.'; return; }
      if (status) status.textContent = 'Sending invitation…';
      try {
        const res = await fetch('/api/friends/invite', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + token },
          body: JSON.stringify({ code })
        });
        const data = await res.json().catch(() => ({}));
        if (!res.ok) {
          if (status) status.textContent = data.error || 'Could not send invitation';
          return;
        }
        if (Array.isArray(data.friends)) DB.currentUser.friends = data.friends;
        const inp = document.getElementById('friend-code-input');
        if (inp) inp.value = '';
        if (status) status.textContent = data.message || 'Invitation sent!';
        if (typeof showAppDialog === 'function') {
          showAppDialog({
            title: data.alreadyFriends ? 'Already friends' : 'Invitation sent',
            message: data.message || 'Your friend will see Accept / Reject on their profile.',
            type: data.alreadyFriends ? 'info' : 'success'
          });
        }
        if (typeof renderFriendsDropdown === 'function') renderFriendsDropdown();
        if (typeof refreshFriendsFromServer === 'function') await refreshFriendsFromServer();
      } catch (err) {
        if (status) status.textContent = 'Network error – check connection and try again.';
      }
    });
  }

  // Hook profile render
  const _rkp = typeof renderKidProfile === 'function' ? renderKidProfile : null;
  if (_rkp) {
    window.renderKidProfile = function() {
      _rkp.apply(this, arguments);
      renderFriendsDropdown();
      renderPartyFeed();
      renderPendingInvites();
      refreshFriendsFromServer();
    };
  }
  // Periodic friends refresh while kid is signed in
  setInterval(() => {
    if (DB.currentUser && DB.currentUser.role === 'kid' && localStorage.getItem('sevenk_jwt')) {
      refreshFriendsFromServer();
    }
  }, 15000);
  // Initial refresh
  if (DB.currentUser && DB.currentUser.role === 'kid') setTimeout(refreshFriendsFromServer, 800);

  // Also refresh when profile panel shown
  document.querySelectorAll('.dash-tab[data-panel="profile"]').forEach(tab => {
    tab.addEventListener('click', () => setTimeout(() => { renderFriendsDropdown(); renderPartyFeed(); }, 100));
  });
  setTimeout(() => { renderFriendsDropdown(); renderPartyFeed(); }, 800);
})();

// =====================================================
// MATH BOARD — library mathematics book slideshow
// =====================================================
(function mathLibrarySlides() {
  let slides = [];
  let idx = 0;

  function collectMathSlides() {
    const books = (DB.books || []).filter(b => {
      const sub = String(b.subject || b.category || '').toLowerCase();
      return /math|mathematics|numeracy|arithmetic/.test(sub);
    });
    const out = [];
    books.forEach(b => {
      const title = b.title || 'Maths book';
      const images = b.images || b.picturePages || [];
      if (Array.isArray(images) && images.length) {
        images.forEach((img, i) => {
          const src = typeof img === 'string' ? img : (img.url || img.src || '');
          if (src) out.push({ title, text: (img.caption || img.text || ('Page ' + (i+1))), src });
        });
      }
      // paragraphs as text slides
      const content = b.content || b.text || '';
      if (content) {
        const paras = String(content).split(/\n\s*\n/).map(s => s.trim()).filter(Boolean).slice(0, 12);
        paras.forEach((p, i) => out.push({ title, text: p.slice(0, 400), src: '' }));
      }
      if (!images.length && !content) {
        out.push({ title, text: 'Open this Maths book in the Library for full content.', src: b.cover || '' });
      }
    });
    if (!out.length) {
      out.push({ title: 'Maths practice', text: 'No Mathematics books in the library yet. Ask a parent or admin to add one, or write a problem on the board.', src: '' });
      out.push({ title: 'Try this', text: '12 + 5 = ?', src: '' });
      out.push({ title: 'Try this', text: '3 × 7 = ?', src: '' });
      out.push({ title: 'Try this', text: '20 − 8 = ?', src: '' });
    }
    return out;
  }

  function showSlide() {
    if (!slides.length) slides = collectMathSlides();
    const s = slides[idx] || slides[0];
    const title = document.getElementById('math-slide-book-title');
    const text = document.getElementById('math-slide-text');
    const img = document.getElementById('math-slide-img');
    const pos = document.getElementById('math-slide-pos');
    if (title) title.textContent = s.title || 'Maths';
    if (text) text.textContent = s.text || '';
    if (img) {
      if (s.src) { img.src = s.src; img.style.display = 'block'; }
      else { img.removeAttribute('src'); img.style.display = 'none'; }
    }
    if (pos) pos.textContent = (idx + 1) + ' / ' + slides.length;
  }

  document.getElementById('btn-math-slide-prev')?.addEventListener('click', () => {
    if (!slides.length) slides = collectMathSlides();
    idx = (idx - 1 + slides.length) % slides.length;
    showSlide();
  });
  document.getElementById('btn-math-slide-next')?.addEventListener('click', () => {
    if (!slides.length) slides = collectMathSlides();
    idx = (idx + 1) % slides.length;
    showSlide();
  });
  document.getElementById('btn-math-slide-reload')?.addEventListener('click', () => {
    slides = collectMathSlides();
    idx = 0;
    showSlide();
  });
  document.querySelectorAll('.dash-tab[data-panel="math-board"]').forEach(tab => {
    tab.addEventListener('click', () => setTimeout(() => { slides = collectMathSlides(); idx = 0; showSlide(); }, 80));
  });
  setTimeout(() => { slides = collectMathSlides(); showSlide(); }, 1000);
})();

// =====================================================
// EMERGENCY: voice announcement + badge notification
// =====================================================
(function emergencyVoiceAndBadge() {
  function speakEmergency(kidName) {
    try {
      if (!window.speechSynthesis) return;
      window.speechSynthesis.cancel();
      const name = kidName || 'your child';
      const u = new SpeechSynthesisUtterance(
        'Emergency alert. ' + name + ' needs urgent attention. Please open the 7k Kid app now.'
      );
      u.rate = 0.95;
      u.pitch = 1.05;
      u.volume = 1;
      // Prefer English voice if available
      const voices = window.speechSynthesis.getVoices() || [];
      const en = voices.find(v => /en[-_]?/i.test(v.lang));
      if (en) u.voice = en;
      window.speechSynthesis.speak(u);
      // Repeat once after short delay for urgency
      setTimeout(() => {
        try {
          const u2 = new SpeechSynthesisUtterance(name + ' needs urgent attention.');
          if (en) u2.voice = en;
          window.speechSynthesis.speak(u2);
        } catch (_) {}
      }, 3500);
    } catch (_) {}
  }

  function setAppBadge(n) {
    try {
      if (navigator.setAppBadge) navigator.setAppBadge(Math.max(0, n|0));
      else if (navigator.setClientBadge) navigator.setClientBadge(Math.max(0, n|0));
    } catch (_) {}
    // Favicon red dot fallback
    try {
      const link = document.querySelector("link[rel*='icon']") || document.createElement('link');
      link.rel = 'icon';
      if (n > 0) {
        const canvas = document.createElement('canvas');
        canvas.width = 64; canvas.height = 64;
        const ctx = canvas.getContext('2d');
        ctx.fillStyle = '#DC2626';
        ctx.beginPath(); ctx.arc(48, 16, 14, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#fff'; ctx.font = 'bold 20px sans-serif';
        ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
        ctx.fillText(String(Math.min(9, n)), 48, 17);
        link.href = canvas.toDataURL('image/png');
      }
      if (!link.parentNode) document.head.appendChild(link);
    } catch (_) {}
    // Title flash
    try {
      if (n > 0 && !document.title.startsWith('🆘')) {
        document.title = '🆘 Emergency — ' + document.title.replace(/^🆘 Emergency — /, '');
      } else if (n <= 0) {
        document.title = document.title.replace(/^🆘 Emergency — /, '');
      }
    } catch (_) {}
  }

  function clearBadge() {
    try { if (navigator.clearAppBadge) navigator.clearAppBadge(); } catch (_) {}
    setAppBadge(0);
  }

  // Patch showParentAlarm if present
  const _orig = window.showParentAlarm;
  // Hook into emergency system after load
  function enhanceEmergency() {
    // Wrap existing alarm display by observing modal
    const modal = document.getElementById('emergency-alarm-modal');
    if (!modal) return;
    const obs = new MutationObserver(() => {
      if (!modal.classList.contains('hidden')) {
        const title = document.getElementById('emergency-alarm-title')?.textContent || '';
        const body = document.getElementById('emergency-alarm-body')?.textContent || '';
        const nameMatch = (title + ' ' + body).match(/([A-Za-z][A-Za-z\s'-]{1,40})\s+needs/i);
        const kidName = nameMatch ? nameMatch[1].trim() : 'Your child';
        speakEmergency(kidName);
        setAppBadge(1);
      }
    });
    obs.observe(modal, { attributes: true, attributeFilter: ['class'] });

    document.getElementById('btn-emergency-ack')?.addEventListener('click', () => {
      try { window.speechSynthesis && window.speechSynthesis.cancel(); } catch (_) {}
      clearBadge();
    });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', enhanceEmergency);
  else setTimeout(enhanceEmergency, 300);

  // Expose for manual test
  window._7kSpeakEmergency = speakEmergency;
  window._7kSetEmergencyBadge = setAppBadge;
})();


// =====================================================
// Centralised mature feedback dialogs (replaces alert/confirm)
// =====================================================
(function appFeedbackDialogs() {
  const ICONS = {
    info: '💬',
    success: '✅',
    error: '⚠️',
    warn: '⚡',
    confirm: '❓',
    premium: '🌟'
  };

  function el(id) { return document.getElementById(id); }

  function setType(type) {
    const modal = el('modal-app-feedback');
    if (!modal) return;
    modal.classList.remove('is-info', 'is-success', 'is-error', 'is-warn', 'is-confirm', 'is-premium');
    modal.classList.add('is-' + (type || 'info'));
  }

  /**
   * showAppDialog({ title, message, type, okText, cancelText, showCancel })
   * returns Promise resolving to true (OK) or false (Cancel)
   */
  function showAppDialog(opts) {
    opts = opts || {};
    const type = opts.type || 'info';
    const modal = el('modal-app-feedback');
    const title = el('app-feedback-title');
    const message = el('app-feedback-message');
    const icon = el('app-feedback-icon');
    const btnOk = el('btn-app-feedback-ok');
    const btnCancel = el('btn-app-feedback-cancel');

    if (!modal || !message) {
      // Fallback if DOM not ready
      if (opts.showCancel) return Promise.resolve(window.confirm(String(opts.message || opts.title || '')));
      window.alert(String(opts.message || opts.title || ''));
      return Promise.resolve(true);
    }

    setType(type);
    if (title) title.textContent = opts.title || (type === 'error' ? 'Something went wrong' : type === 'success' ? 'Success' : type === 'confirm' ? 'Please confirm' : 'Notice');
    message.textContent = opts.message || '';
    if (icon) icon.textContent = opts.icon || ICONS[type] || ICONS.info;
    if (btnOk) btnOk.textContent = opts.okText || 'OK';
    if (btnCancel) {
      btnCancel.textContent = opts.cancelText || 'Cancel';
      btnCancel.classList.toggle('hidden', !opts.showCancel);
    }

    modal.classList.remove('hidden');

    return new Promise((resolve) => {
      function close(val) {
        modal.classList.add('hidden');
        btnOk && btnOk.removeEventListener('click', onOk);
        btnCancel && btnCancel.removeEventListener('click', onCancel);
        modal.removeEventListener('click', onBackdrop);
        document.removeEventListener('keydown', onKey);
        resolve(val);
      }
      function onOk() { close(true); }
      function onCancel() { close(false); }
      function onBackdrop(e) {
        if (e.target === modal && !opts.showCancel) close(true);
        else if (e.target === modal && opts.showCancel) close(false);
      }
      function onKey(e) {
        if (e.key === 'Escape') close(!opts.showCancel);
        if (e.key === 'Enter') close(true);
      }
      btnOk && btnOk.addEventListener('click', onOk);
      btnCancel && btnCancel.addEventListener('click', onCancel);
      modal.addEventListener('click', onBackdrop);
      document.addEventListener('keydown', onKey);
      setTimeout(() => { try { btnOk && btnOk.focus(); } catch (_) {} }, 50);
    });
  }

  window.showAppDialog = showAppDialog;

  // Infer dialog type from message text
  function inferType(msg) {
    const s = String(msg || '').toLowerCase();
    if (/congratulat|success|granted|saved|posted|connected|approved|premium subscription/.test(s)) return 'success';
    if (/fail|error|invalid|denied|unable|could not|not found|required|must /.test(s)) return 'error';
    if (/wait|pending|another device|approval/.test(s)) return 'warn';
    if (/premium/.test(s)) return 'premium';
    return 'info';
  }

  function inferTitle(type, msg) {
    if (type === 'success' && /premium/i.test(String(msg||''))) return 'Premium unlocked';
    if (type === 'success') return 'Success';
    if (type === 'error') return 'Please check';
    if (type === 'warn') return 'Please wait';
    if (type === 'premium') return 'Premium';
    return 'Notice';
  }

  // Replace native alert / confirm with mature panels (keep original as fallback)
  const _nativeAlert = window.alert.bind(window);
  const _nativeConfirm = window.confirm.bind(window);

  window.alert = function(message) {
    const msg = message == null ? '' : String(message);
    const type = inferType(msg);
    // If dialog system not in DOM yet, native
    if (!document.getElementById('modal-app-feedback')) {
      return _nativeAlert(msg);
    }
    // Fire and forget (async) but do not block legacy code paths incorrectly
    showAppDialog({
      title: inferTitle(type, msg),
      message: msg,
      type: type === 'premium' ? 'success' : type,
      icon: type === 'success' || /congratulat|premium/i.test(msg) ? '🌟' : undefined,
      okText: 'OK'
    });
  };

  window.confirm = function(message) {
    const msg = message == null ? '' : String(message);
    if (!document.getElementById('modal-app-feedback')) {
      return _nativeConfirm(msg);
    }
    // Synchronous confirm is required by many call sites — use a blocking flag via de-async is not possible.
    // Provide async-friendly path: window.confirmAsync, and for sync calls use native only when needed.
    // Prefer polished async confirm for new code; for legacy sync confirm keep native briefly
    // BUT user asked for all feedback to look mature — use a busy-wait is bad.
    // Solution: override to open dialog and return true only via confirmAsync.
    // For true sync compatibility, keep native confirm for critical paths that need boolean immediately.
    return _nativeConfirm(msg);
  };

  window.confirmAsync = function(message, opts) {
    opts = opts || {};
    return showAppDialog({
      title: opts.title || 'Please confirm',
      message: message == null ? '' : String(message),
      type: 'confirm',
      showCancel: true,
      okText: opts.okText || 'Yes',
      cancelText: opts.cancelText || 'No'
    });
  };

  // Premium congrats helper (used after login)
  window.showPremiumCongrats = function(message) {
    return showAppDialog({
      title: 'Congratulations!',
      message: message || 'You have premium subscription.',
      type: 'success',
      icon: '🌟',
      okText: 'Great!'
    });
  };

  // Patch login path that used alert(server.premiumCongrats)
  // Soft-patch: when alert is called with premium text, already styled via inferType

  // Upgrade key confirm() call sites that can be async (emergency, etc.) is optional
  // Provide polished confirm for emergency send if present
  document.addEventListener('click', async function(ev) {
    // no-op interceptor; kept for future
  }, true);

  console.log('[7k] Mature feedback dialogs ready');
})();



// =====================================================
// Spelling practice UPGRADE: 30-word banks, 10/trial, no-repeat
// Bronze → Silver → Gold → Diamond | 80% to advance
// Level 4 (Diamond) success → 1 month premium
// =====================================================
(function spellingPractice() {
  const WORDS_PER_LEVEL = 10;       // words dealt per trial
  const BANK_SIZE_TARGET = 30;      // expected bank size per level
  const PASS_PCT = 80;
  const LEVELS = [
    { id: 1, name: 'Bronze',  emoji: '🥉', color: '#cd7f32', grade: 'KS1' },
    { id: 2, name: 'Silver',  emoji: '🥈', color: '#a8a9ad', grade: 'KS2' },
    { id: 3, name: 'Gold',    emoji: '🥇', color: '#d4af37', grade: 'KS3' },
    { id: 4, name: 'Diamond', emoji: '💎', color: '#7dd3fc', grade: 'KS4' }
  ];

  let bank = [];              // full list loaded for current grade/level
  let trialQueue = [];        // up to 10 words for this trial (no repeats from used set)
  let trialIndex = 0;
  let current = null;
  let attempts = 0;
  let score = 0;              // correct this trial
  let rounds = 0;             // words completed this trial
  let levelIndex = 0;
  let levelHistory = [];
  let levelComplete = false;
  let premiumAwarded = false;
  let sessionActive = false;   // true while Start→End spelling session is running
  let pendingSpellTimer = null; // auto-advance timeout (cleared on End)

  // usedWordsByLevel: { KS1: ['cat','dog',...], ... } — persists across retries of same level
  const STORAGE_KEY = '7k_spelling_progress_v2';

  function defaultProgress() {
    return {
      levelIndex: 0,
      levelHistory: [],
      premiumAwarded: false,
      usedWordsByLevel: { KS1: [], KS2: [], KS3: [], KS4: [] },
      // Best trial % reached on each level (1–4). Drives capsule fill.
      bestPctByLevel: { 1: 0, 2: 0, 3: 0, 4: 0 },
      at: null
    };
  }

  let progress = defaultProgress();

  function loadProgress() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return;
      const p = JSON.parse(raw);
      if (!p || typeof p !== 'object') return;
      progress.levelIndex = Math.max(0, Math.min(3, Number(p.levelIndex) || 0));
      progress.levelHistory = Array.isArray(p.levelHistory) ? p.levelHistory : [];
      progress.premiumAwarded = !!p.premiumAwarded;
      const uw = p.usedWordsByLevel || {};
      progress.usedWordsByLevel = {
        KS1: Array.isArray(uw.KS1) ? uw.KS1.map(String) : [],
        KS2: Array.isArray(uw.KS2) ? uw.KS2.map(String) : [],
        KS3: Array.isArray(uw.KS3) ? uw.KS3.map(String) : [],
        KS4: Array.isArray(uw.KS4) ? uw.KS4.map(String) : []
      };
      const bp = p.bestPctByLevel || {};
      progress.bestPctByLevel = {
        1: Math.max(0, Math.min(100, Number(bp[1]) || Number(bp['1']) || 0)),
        2: Math.max(0, Math.min(100, Number(bp[2]) || Number(bp['2']) || 0)),
        3: Math.max(0, Math.min(100, Number(bp[3]) || Number(bp['3']) || 0)),
        4: Math.max(0, Math.min(100, Number(bp[4]) || Number(bp['4']) || 0))
      };
      // Back-fill best % from history if missing
      (progress.levelHistory || []).forEach(function (h) {
        const id = Number(h.level) || 0;
        const hp = Math.max(0, Math.min(100, Number(h.pct) || 0));
        if (id >= 1 && id <= 4 && hp > (progress.bestPctByLevel[id] || 0)) {
          progress.bestPctByLevel[id] = hp;
        }
      });
      levelIndex = progress.levelIndex;
      levelHistory = progress.levelHistory;
      premiumAwarded = progress.premiumAwarded;
    } catch (_) {}
  }

  function saveProgress() {
    try {
      progress.levelIndex = levelIndex;
      progress.levelHistory = levelHistory;
      progress.premiumAwarded = premiumAwarded;
      progress.at = new Date().toISOString();
      localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
    } catch (_) {}
  }

  function currentLevel() {
    return LEVELS[levelIndex] || LEVELS[0];
  }

  function currentGradeKey() {
    return currentLevel().grade;
  }

  function usedSetForGrade(grade) {
    const list = progress.usedWordsByLevel[grade] || [];
    return new Set(list.map(function (w) { return String(w).toLowerCase(); }));
  }

  function markWordUsed(grade, word) {
    const key = String(word || '').toLowerCase();
    if (!key) return;
    if (!progress.usedWordsByLevel[grade]) progress.usedWordsByLevel[grade] = [];
    const arr = progress.usedWordsByLevel[grade];
    if (!arr.map(function (w) { return String(w).toLowerCase(); }).includes(key)) {
      arr.push(key);
    }
    // If entire bank exhausted, reset so a later retry can use the full 30 again
    // (only after all 30 have been seen)
  }

  function maybeResetUsedIfExhausted(grade, bankWords) {
    const used = usedSetForGrade(grade);
    const all = (bankWords || []).map(function (w) { return String(w.word || '').toLowerCase(); });
    if (!all.length) return;
    const remaining = all.filter(function (w) { return !used.has(w); });
    if (remaining.length === 0) {
      // Full cycle complete — allow a fresh cycle of 30
      progress.usedWordsByLevel[grade] = [];
    }
  }

  function shuffle(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      const t = a[i]; a[i] = a[j]; a[j] = t;
    }
    return a;
  }

  /** Build a trial of up to 10 words from bank, excluding already-used words for this level. */
  function buildTrialQueue() {
    const grade = currentGradeKey();
    maybeResetUsedIfExhausted(grade, bank);
    const used = usedSetForGrade(grade);
    const available = bank.filter(function (w) {
      return !used.has(String(w.word || '').toLowerCase());
    });
    // Prefer unused; if fewer than 10 left, take all remaining unused
    const pool = available.length ? available : bank.slice();
    const shuffled = shuffle(pool);
    trialQueue = shuffled.slice(0, WORDS_PER_LEVEL);
    trialIndex = 0;
    return trialQueue.length;
  }

  function speak(text, opts) {
    opts = opts || {};
    return new Promise(function (resolve) {
      try {
        if (!('speechSynthesis' in window)) { resolve(); return; }
        window.speechSynthesis.cancel();
        const u = new SpeechSynthesisUtterance(String(text));
        u.rate = opts.rate || 0.9;
        u.pitch = opts.pitch || 1.1;
        const voices = window.speechSynthesis.getVoices() || [];
        const v = voices.find(function (x) { return /child|kids|samantha|google us english|female/i.test(x.name); }) || voices[0];
        if (v) u.voice = v;
        u.onend = function () { resolve(); };
        u.onerror = function () { resolve(); };
        try { window.speechSynthesis.speak(u); } catch (e2) { resolve(); }
      } catch (_) { resolve(); }
    });
  }

  function spellOutLetters(word) {
    return String(word || '').toUpperCase().split('').join(', ');
  }

  function pct() {
    if (!rounds) return 0;
    return Math.round((score / rounds) * 100);
  }

  async function loadWords() {
    const gradeSel = document.getElementById('spelling-grade');
    const lvl = currentLevel();
    if (gradeSel && !gradeSel.dataset.ksFixed) {
      gradeSel.innerHTML = [
        ['KS1', 'Key Stage 1 · Bronze (Ages 5–7)'],
        ['KS2', 'Key Stage 2 · Silver (Ages 8–11)'],
        ['KS3', 'Key Stage 3 · Gold (Ages 12–14)'],
        ['KS4', 'Key Stage 4 · Diamond (Ages 15–16)']
      ].map(function (pair) {
        return '<option value="' + pair[0] + '"' + (pair[0] === lvl.grade ? ' selected' : '') + '>' + pair[1] + '</option>';
      }).join('');
      gradeSel.dataset.ksFixed = '1';
    }
    if (gradeSel && !gradeSel.dataset.userPicked) {
      gradeSel.value = lvl.grade;
    }
    const grade = (gradeSel && gradeSel.value) || lvl.grade;
    const status = document.getElementById('spelling-status');
    const token = localStorage.getItem('sevenk_jwt');
    try {
      const res = await fetch('/api/spelling/words?grade=' + encodeURIComponent(grade), {
        headers: token ? { Authorization: 'Bearer ' + token } : {},
        cache: 'no-store'
      });
      const data = await res.json().catch(function () { return {}; });
      bank = Array.isArray(data.words) ? data.words : [];
      // Deduplicate by word
      const seen = new Set();
      bank = bank.filter(function (w) {
        const k = String(w.word || '').toLowerCase();
        if (!k || seen.has(k)) return false;
        seen.add(k);
        return true;
      });
      const used = usedSetForGrade(grade);
      const remaining = bank.filter(function (w) { return !used.has(String(w.word || '').toLowerCase()); }).length;
      if (status) {
        status.textContent = bank.length
          ? (bank.length + ' words in bank · ' + remaining + ' not yet used this level · ' + lvl.emoji + ' ' + lvl.name)
          : ('No words for ' + grade + ' yet. Ask admin to upload the 30-per-level list.');
      }
    } catch (e) {
      if (status) status.textContent = 'Could not load spelling words.';
      bank = [];
    }
    trialQueue = [];
    trialIndex = 0;
    updateScoreUI();
    updateLevelUI();
    updateBankUI();
  }

  function updateBankUI() {
    const el = document.getElementById('spelling-bank-info');
    if (!el) return;
    const grade = currentGradeKey();
    const used = usedSetForGrade(grade);
    const remaining = bank.filter(function (w) { return !used.has(String(w.word || '').toLowerCase()); }).length;
    el.textContent = 'Bank: ' + bank.length + ' words · Unused this level: ' + remaining + ' · Trial size: ' + WORDS_PER_LEVEL;
  }


  function clearSpellTimers() {
    if (pendingSpellTimer) {
      try { clearTimeout(pendingSpellTimer); } catch (_) {}
      pendingSpellTimer = null;
    }
    try { if (window.speechSynthesis) window.speechSynthesis.cancel(); } catch (_) {}
  }

  function setSessionButtons() {
    const startBtn = document.getElementById('btn-spelling-start');
    const endBtn = document.getElementById('btn-spelling-end');
    if (startBtn) startBtn.disabled = !!sessionActive;
    if (endBtn) endBtn.disabled = !sessionActive;
  }

  async function startSpellingSession() {
    // Allow re-start if previous session hung
    if (sessionActive && !current && !rounds) {
      sessionActive = false;
    }
    if (sessionActive) {
      try {
        const st = document.getElementById('spelling-status');
        if (st) st.textContent = 'Session already running — press End, then Start again.';
      } catch (_) {}
      return;
    }
    try { buildOsk(); } catch (_) {}
    clearSpellTimers();
    hideDashboard();
    sessionActive = true;
    levelComplete = false;
    setSessionButtons();
    const status = document.getElementById('spelling-status');
    if (status) status.textContent = 'Starting spelling…';
    // Fresh trial for this session
    score = 0;
    rounds = 0;
    attempts = 0;
    current = null;
    trialQueue = [];
    trialIndex = 0;
    updateScoreUI();
    updateLevelUI();
    try {
      if (!bank.length) await loadWords();
      else updateBankUI();
    } catch (_) {}
    buildTrialQueue();
    if (!trialQueue.length) {
      if (status) status.textContent = 'No words loaded. Try Load words first.';
      sessionActive = false;
      setSessionButtons();
      return;
    }
    // Solo / same-device first. Only use live Wi‑Fi duo if session is actively playing.
    var duo = window._7kDuoSession;
    var duoLive = duo && duo.activityType === 'spelling' &&
      (duo.status === 'playing' || duo.status === 'countdown') &&
      Array.isArray(duo.playerIds) && duo.playerIds.length >= 2;
    if (duo && !duoLive) {
      // Stale competition left over from a failed invite — clear it so Start works
      try { window._7kDuoSession = null; } catch (_) {}
      duoLive = false;
    }
    if (duoLive) {
      if (status) status.textContent = 'Playing with friend (Wi‑Fi). Your turn will be announced.';
      try {
        if (typeof window._7kDuoSpellingSync === 'function') await window._7kDuoSpellingSync();
      } catch (e) { console.warn(e); }
      // If sync fails to produce a word, fall back to solo so Start never hangs
      if (!current) {
        if (status) status.textContent = 'Friend link not ready — continuing solo.';
        try { window._7kDuoSession = null; } catch (_) {}
        await nextWord();
      }
      return;
    }
    if (status) status.textContent = 'Session started. Listen and spell!';
    await nextWord();
  }

  function endSpellingSession() {
    if (!sessionActive && !rounds) {
      setSessionButtons();
      return;
    }
    clearSpellTimers();
    sessionActive = false;
    setSessionButtons();
    const status = document.getElementById('spelling-status');
    // Record whatever score was reached in this session
    if (rounds > 0) {
      if (status) status.textContent = 'Session ended. Recording score: ' + score + ' / ' + rounds + ' (' + pct() + '%).';
      try { finishLevel(); } catch (_) {}
      try { speak('Spelling stopped. Your score is ' + score + ' out of ' + rounds + '.'); } catch (_) {}
    } else {
      if (status) status.textContent = 'Session ended. No words were completed yet.';
      current = null;
      levelComplete = false;
      updateScoreUI();
      updateLevelUI();
    }
  }


  function showCorrectSpelling(word) {
    const el = document.getElementById('spelling-correct-reveal');
    if (!el) return;
    const w = String(word || '').toUpperCase();
    el.innerHTML = w + '<small>Remember this spelling</small>';
    el.classList.remove('hidden');
  }
  function hideCorrectSpelling() {
    const el = document.getElementById('spelling-correct-reveal');
    if (!el) return;
    el.classList.add('hidden');
    el.innerHTML = '';
  }

  async function nextWord() {
    // Live Wi‑Fi duo only — stale/pending sessions must not block solo
    var duo = window._7kDuoSession;
    var duoLive = duo && duo.activityType === 'spelling' && duo.id &&
      (duo.status === 'playing' || duo.status === 'countdown') &&
      Array.isArray(duo.playerIds) && duo.playerIds.length >= 2;
    if (duo && !duoLive) {
      try { window._7kDuoSession = null; } catch (_) {}
    }
    if (duoLive) {
      try {
        if (typeof window._7kDuoSpellingSync === 'function') await window._7kDuoSpellingSync();
      } catch (e) { console.warn('duo next', e); }
      return;
    }
    if (!sessionActive) {
      const status = document.getElementById('spelling-status');
      if (status) status.textContent = 'Press ▶ Start to begin spelling.';
      return;
    }
    if (levelComplete) {
      showLevelDashboard();
      return;
    }
    if (rounds >= WORDS_PER_LEVEL) {
      sessionActive = false;
      setSessionButtons();
      finishLevel();
      return;
    }
    // Start or continue trial queue
    if (!trialQueue.length || trialIndex >= trialQueue.length) {
      if (rounds > 0 && rounds < WORDS_PER_LEVEL) {
        // mid-trial queue exhausted unexpectedly — rebuild remaining slots
        buildTrialQueue();
      } else if (rounds === 0) {
        buildTrialQueue();
      }
    }
    if (!trialQueue.length) {
      const status = document.getElementById('spelling-status');
      if (status) status.textContent = 'No words available for this level.';
      return;
    }
    if (trialIndex >= trialQueue.length) {
      // Should not happen mid-trial; finish if we somehow ran out
      if (rounds > 0) { finishLevel(); return; }
      buildTrialQueue();
    }
    current = trialQueue[trialIndex] || null;
    trialIndex++;
    attempts = 0;
    const input = document.getElementById('spelling-input');
    const meaning = document.getElementById('spelling-meaning');
    const status = document.getElementById('spelling-status');
    if (input) input.value = '';
    try { hideCorrectSpelling(); } catch (_) {}
    if (!current) {
      if (status) status.textContent = 'No words for this age/grade yet.';
      if (meaning) meaning.textContent = '';
      return;
    }
    // Mark as used for this level so retries skip it
    markWordUsed(currentGradeKey(), current.word);
    saveProgress();
    if (meaning) meaning.textContent = '';
    rounds++;
    if (status) {
      status.textContent = 'Listen carefully, then type the spelling. Word ' + rounds + ' of ' + WORDS_PER_LEVEL;
    }
    try { updateScoreUI(); updateBankUI(); } catch (_) {}
    await speak('Spell the word: ' + current.word);
    if (current.meaning) {
      await speak('It means: ' + current.meaning);
      if (meaning) meaning.textContent = 'Meaning: ' + current.meaning;
    }
  }

  function updateScoreUI() {
    const scoreEl = document.getElementById('spelling-score');
    const duo = window._7kDuoSession && window._7kDuoSession.activityType === 'spelling';
    if (!scoreEl) return;
    if (duo) {
      const s = window._7kDuoSession;
      const meId = String(DB.currentUser && DB.currentUser.id || '');
      const otherId = (s.playerIds || []).map(String).find(function (id) { return id !== meId; }) || '';
      const myScore = (s.scores && s.scores[meId]) || 0;
      const theirScore = (s.scores && s.scores[otherId]) || 0;
      const theirName = (String(s.hostId) === meId ? s.guestName : s.hostName) || 'Friend';
      const turnName = String(s.turnPlayerId) === meId ? 'Your turn' : (theirName + "'s turn");
      scoreEl.innerHTML = 'P1 You: <strong>' + myScore + '</strong> · P2 ' +
        String(theirName).replace(/</g, '') + ': <strong>' + theirScore + '</strong> · ' + turnName;
      return;
    }
    const p = pct();
    const lvl = currentLevel();
    scoreEl.innerHTML =
      '<span style="display:inline-flex;align-items:center;gap:0.4rem;flex-wrap:wrap">' +
      '<span class="spell-level-badge" style="background:' + lvl.color + '22;border:1px solid ' + lvl.color + ';color:#0f172a;padding:0.15rem 0.55rem;border-radius:999px;font-size:0.85rem">' +
      lvl.emoji + ' ' + lvl.name + '</span>' +
      '<strong>Score: ' + score + ' / ' + rounds + '</strong>' +
      ' <span style="color:' + (p >= PASS_PCT ? '#159b65' : '#b45309') + '">(' + p + '%)</span>' +
      ' <span class="hint">· Word ' + Math.min(rounds, WORDS_PER_LEVEL) + '/' + WORDS_PER_LEVEL + '</span>' +
      '</span>';
    try { updateLevelUI(); } catch (_) {}
  }

  function levelFillPct(L, i) {
    // Completed levels are full; locked are empty; active uses best of stored best + live trial %
    if (i < levelIndex) return 100;
    if (i > levelIndex) return 0;
    const stored = (progress.bestPctByLevel && progress.bestPctByLevel[L.id]) || 0;
    const live = (rounds > 0) ? pct() : 0;
    return Math.max(0, Math.min(100, Math.max(Number(stored) || 0, live)));
  }

  function updateLevelUI() {
    const bar = document.getElementById('spelling-level-bar');
    if (!bar) return;
    bar.innerHTML = LEVELS.map(function (L, i) {
      const done = i < levelIndex;
      const active = i === levelIndex;
      const locked = i > levelIndex;
      const fill = Math.round(Number(levelFillPct(L, i)) || 0);
      let pctBit = '';
      if (locked) pctBit = '<span class="spell-lvl-pct">🔒</span>';
      else if (done || fill >= PASS_PCT) pctBit = '<span class="spell-lvl-pct">100% ✓</span>';
      else pctBit = '<span class="spell-lvl-pct">' + fill + '%</span>';
      return (
        '<span class="spell-lvl-chip' +
          (active ? ' active' : '') +
          (done || fill >= PASS_PCT ? ' done' : '') +
          (locked ? ' locked' : '') +
          '" style="--c:' + L.color + '" title="' + L.name + ' filled to ' + fill + '%">' +
          '<span class="spell-lvl-fill" style="width:' + fill + '%;background:linear-gradient(180deg,rgba(255,255,255,0.35),transparent 42%),' + L.color + '" aria-hidden="true"></span>' +
          '<span class="spell-lvl-label">' + L.emoji + ' ' + L.name + ' ' + pctBit + '</span>' +
        '</span>'
      );
    }).join('');
  }

  function finishLevel() {
    sessionActive = false;
    setSessionButtons();
    clearSpellTimers();
    levelComplete = true;
    const p = pct();
    const lvl = currentLevel();
    levelHistory.push({
      level: lvl.id,
      name: lvl.name,
      correct: score,
      total: rounds,
      pct: p,
      at: new Date().toISOString()
    });
    // Remember best % on this level so the capsule stays filled
    if (!progress.bestPctByLevel) progress.bestPctByLevel = { 1: 0, 2: 0, 3: 0, 4: 0 };
    const prevBest = Number(progress.bestPctByLevel[lvl.id]) || 0;
    if (p > prevBest) progress.bestPctByLevel[lvl.id] = p;
    if (p >= PASS_PCT) progress.bestPctByLevel[lvl.id] = 100;
    saveProgress();
    updateScoreUI();
    updateLevelUI();
    showLevelDashboard();
    if (p >= PASS_PCT) {
      const nextName = (LEVELS[levelIndex + 1] && LEVELS[levelIndex + 1].name) || null;
      const msg = nextName
        ? ('Congratulations! You scored ' + p + ' percent on ' + lvl.name + '. You have been moved to the next level, ' + nextName + '.')
        : ('Congratulations! You scored ' + p + ' percent and completed ' + lvl.name + ' level.');
      try { speak(msg); } catch (_) {}
    }
  }

  function showLevelDashboard() {
    const dash = document.getElementById('spelling-dashboard');
    const playArea = document.getElementById('spelling-play-area');
    if (playArea) playArea.classList.add('hidden');
    if (!dash) return;
    dash.classList.remove('hidden');
    const p = pct();
    const lvl = currentLevel();
    const passed = p >= PASS_PCT;
    const isDiamondWin = passed && lvl.id === 4;
    const grade = currentGradeKey();
    const usedN = (progress.usedWordsByLevel[grade] || []).length;
    const remainN = Math.max(0, bank.length - usedN);

    const title = passed
      ? (isDiamondWin ? '💎 Diamond complete — you win 1 month Premium!' : 'Level complete — ' + lvl.emoji + ' ' + lvl.name + '!')
      : 'Level finished — keep practising to reach ' + PASS_PCT + '%';

    const hist = levelHistory.slice();

    // Refresh capsules with saved best % (no graph)
    try { updateLevelUI(); } catch (_) {}

    dash.innerHTML =
      '<div class="spell-dash-card">' +
      '<h3 style="margin:0 0 0.35rem">' + title + '</h3>' +
      '<p style="margin:0 0 0.35rem;font-size:1.15rem;font-weight:800">Score: <strong>' + score + ' of ' + rounds + '</strong> (' + p + '%)</p>' +
      '<p class="hint" style="margin:0 0 0.75rem">Level: ' + lvl.emoji + ' ' + lvl.name + ' · Words used in bank: <strong>' + usedN + '</strong> · still unused: <strong>' + remainN + '</strong></p>' +
      '<div class="spell-dash-actions" style="margin-top:0.85rem;display:flex;gap:0.5rem;flex-wrap:wrap">' +
      (passed && lvl.id < 4
        ? '<button type="button" class="btn btn-success" id="btn-spelling-next-level">Continue to next level →</button>'
        : '') +
      (passed && isDiamondWin
        ? '<button type="button" class="btn btn-primary" id="btn-spelling-claim-premium">Claim 1-month Premium 🌟</button>'
        : '') +
      (!passed
        ? '<button type="button" class="btn btn-primary" id="btn-spelling-retry-level">Try ' + lvl.name + ' again (new words)</button>'
        : '<button type="button" class="btn btn-secondary" id="btn-spelling-retry-level">Practise ' + lvl.name + ' again (new words)</button>') +
      '<button type="button" class="btn btn-secondary" id="btn-spelling-back-play">Back to practice</button>' +
      '</div>' +
      '<div class="spell-hist" style="margin-top:0.85rem">' +
      hist.map(function (h) {
        return '<div class="spell-hist-row"><span>' + ((LEVELS[h.level - 1] || {}).emoji || '') + ' ' + h.name +
          '</span><span><strong>' + h.pct + '%</strong> (' + h.correct + '/' + h.total + ')</span></div>';
      }).join('') +
      '</div></div>';

    // graph removed — progress shown on level capsules

    document.getElementById('btn-spelling-next-level')?.addEventListener('click', function () {
      if (levelIndex < 3) {
        const prev = currentLevel();
        if (!progress.bestPctByLevel) progress.bestPctByLevel = { 1: 0, 2: 0, 3: 0, 4: 0 };
        progress.bestPctByLevel[prev.id] = 100;
        levelIndex++;
        resetTrialState();
        saveProgress();
        hideDashboard();
        updateLevelUI();
        const gradeSel = document.getElementById('spelling-grade');
        if (gradeSel) {
          gradeSel.dataset.userPicked = '';
          gradeSel.value = currentLevel().grade;
        }
        const nxt = currentLevel();
        try { speak('Welcome to ' + nxt.name + ' level. Keep spelling!'); } catch (_) {}
        loadWords().then(function () { nextWord(); });
      }
    });
    document.getElementById('btn-spelling-retry-level')?.addEventListener('click', function () {
      // Retry same level: used words stay marked, so new 10 are drawn from remaining
      resetTrialState();
      hideDashboard();
      buildTrialQueue();
      nextWord();
    });
    document.getElementById('btn-spelling-back-play')?.addEventListener('click', function () {
      hideDashboard();
    });
    document.getElementById('btn-spelling-claim-premium')?.addEventListener('click', function () {
      awardPremium();
    });

    if (isDiamondWin && !premiumAwarded) {
      setTimeout(function () { awardPremium(); }, 400);
    }
  }

  function hideDashboard() {
    const dash = document.getElementById('spelling-dashboard');
    const playArea = document.getElementById('spelling-play-area');
    if (dash) dash.classList.add('hidden');
    if (playArea) playArea.classList.remove('hidden');
  }

  function resetTrialState() {
    score = 0;
    rounds = 0;
    attempts = 0;
    current = null;
    levelComplete = false;
    trialQueue = [];
    trialIndex = 0;
    updateScoreUI();
    updateLevelUI();
    updateBankUI();
  }

  function drawProgressChart(hist) {
    const canvas = document.getElementById('spelling-progress-chart');
    if (!canvas || !canvas.getContext) return;
    const ctx = canvas.getContext('2d');
    const W = canvas.width;
    const H = canvas.height;
    const pad = { l: 44, r: 16, t: 24, b: 36 };
    ctx.clearRect(0, 0, W, H);
    ctx.strokeStyle = '#e2e8f0';
    ctx.lineWidth = 1;
    for (let y = 0; y <= 100; y += 20) {
      const yy = pad.t + (100 - y) / 100 * (H - pad.t - pad.b);
      ctx.beginPath();
      ctx.moveTo(pad.l, yy);
      ctx.lineTo(W - pad.r, yy);
      ctx.stroke();
      ctx.fillStyle = '#64748b';
      ctx.font = '11px system-ui,sans-serif';
      ctx.fillText(y + '%', 6, yy + 4);
    }
    const passY = pad.t + (100 - PASS_PCT) / 100 * (H - pad.t - pad.b);
    ctx.strokeStyle = '#159b65';
    ctx.setLineDash([6, 4]);
    ctx.beginPath();
    ctx.moveTo(pad.l, passY);
    ctx.lineTo(W - pad.r, passY);
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.fillStyle = '#159b65';
    ctx.font = '11px system-ui,sans-serif';
    ctx.fillText(PASS_PCT + '% pass', W - pad.r - 54, passY - 6);
    if (!hist.length) return;
    const n = hist.length;
    const points = hist.map(function (h, i) {
      const x = pad.l + (n === 1 ? (W - pad.l - pad.r) / 2 : i * (W - pad.l - pad.r) / (n - 1));
      const y = pad.t + (100 - (h.pct || 0)) / 100 * (H - pad.t - pad.b);
      return { x: x, y: y, h: h };
    });
    for (let i = 1; i < points.length; i++) {
      const c = (LEVELS[(hist[i].level || 1) - 1] || {}).color || '#1769d2';
      ctx.strokeStyle = c;
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(points[i - 1].x, points[i - 1].y);
      ctx.lineTo(points[i].x, points[i].y);
      ctx.stroke();
    }
    points.forEach(function (pt, i) {
      const c = (LEVELS[(hist[i].level || 1) - 1] || {}).color || '#1769d2';
      ctx.fillStyle = c;
      ctx.beginPath();
      ctx.arc(pt.x, pt.y, 6, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#0f172a';
      ctx.font = 'bold 12px system-ui,sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText(pt.h.pct + '%', pt.x, pt.y - 12);
      ctx.fillStyle = '#475569';
      ctx.font = '11px system-ui,sans-serif';
      ctx.fillText(pt.h.name || ('L' + pt.h.level), pt.x, H - 12);
      ctx.textAlign = 'left';
    });
  }

  async function awardPremium() {
    if (premiumAwarded) {
      if (typeof showAppDialog === 'function') {
        showAppDialog({ title: 'Already claimed', message: 'Your 1-month Premium reward was already applied.', type: 'info' });
      }
      return;
    }
    const token = localStorage.getItem('sevenk_jwt');
    let ok = false;
    let msg = '';
    try {
      if (token) {
        const res = await fetch('/api/spelling/reward-premium', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + token },
          body: JSON.stringify({ reason: 'diamond_spelling_level', days: 30 })
        });
        const data = await res.json().catch(function () { return {}; });
        if (res.ok) {
          ok = true;
          msg = data.message || '1-month Premium activated!';
        } else {
          msg = data.error || '';
        }
      }
    } catch (_) {}
    if (!ok) {
      try {
        if (typeof DB !== 'undefined' && DB && DB.currentUser) {
          const until = new Date();
          until.setDate(until.getDate() + 30);
          DB.currentUser.premiumUntil = until.toISOString();
          DB.currentUser.premium = true;
          DB.currentUser.spellingDiamondReward = true;
          if (typeof saveData === 'function') saveData(DB);
        }
        ok = true;
        msg = msg || '1-month Premium unlocked for completing Diamond level!';
      } catch (_) {}
    }
    premiumAwarded = true;
    saveProgress();
    if (typeof showPremiumCongrats === 'function') {
      showPremiumCongrats(msg || 'Congratulations! You earned 1 month of Premium by mastering Diamond spelling.');
    } else if (typeof showAppDialog === 'function') {
      showAppDialog({ title: 'Premium unlocked', message: msg || '1-month Premium granted!', type: 'success', icon: '🌟' });
    } else {
      alert(msg || 'Premium unlocked!');
    }
  }


  function setDuoTurnUI(isMyTurn) {
    try {
      const submit = document.getElementById('btn-spelling-submit');
      const input = document.getElementById('spelling-input');
      const osk = document.getElementById('spelling-osk');
      if (submit) submit.disabled = !isMyTurn;
      if (input) {
        input.readOnly = true;
        input.placeholder = isMyTurn ? 'Use the keyboard below to spell.' : "Friend's turn — please wait…";
      }
      if (osk) osk.style.pointerEvents = isMyTurn ? '' : 'none';
      if (osk) osk.style.opacity = isMyTurn ? '1' : '0.45';
    } catch (_) {}
  }

  function showOpponentMoveBoard(move, scores, turnMine) {
    let el = document.getElementById('spelling-duo-board');
    if (!el) {
      el = document.createElement('div');
      el.id = 'spelling-duo-board';
      el.style.cssText = 'margin:0.6rem 0;padding:0.85rem 1rem;border-radius:14px;background:linear-gradient(180deg,#eff6ff,#dbeafe);border:2px solid #3b82f6;box-shadow:0 4px 0 #1d4ed8';
      const host = document.getElementById('spelling-play-area') || document.getElementById('books-view-spelling');
      const status = document.getElementById('spelling-status');
      if (status && status.parentNode) status.parentNode.insertBefore(el, status);
      else if (host) host.insertBefore(el, host.firstChild);
    }
    const meId = String(DB.currentUser && DB.currentUser.id || '');
    let scoreLine = '';
    if (scores) {
      const ids = Object.keys(scores);
      scoreLine = ids.map(function (id) {
        const label = String(id) === meId ? 'You' : 'Friend';
        return label + ': <strong>' + (scores[id] || 0) + '</strong>';
      }).join(' · ');
    }
    let moveLine = '<p class="hint" style="margin:0">Waiting for the first move…</p>';
    if (move) {
      const who = String(move.by) === meId ? 'You' : (move.name || 'Friend');
      const result = move.correct
        ? '<span style="color:#15803d;font-weight:800">✓ correct</span>'
        : '<span style="color:#b91c1c;font-weight:800">✗ missed</span> (word was <strong>' + String(move.word || '').toUpperCase() + '</strong>)';
      moveLine = '<p style="margin:0 0 0.35rem;font-size:1.05rem"><strong>' + String(who).replace(/</g,'') +
        '</strong> typed: <strong style="letter-spacing:0.08em">' + String(move.typed || '').toUpperCase().replace(/</g,'') +
        '</strong> — ' + result + '</p>';
    }
    el.innerHTML =
      '<div style="font-weight:800;margin-bottom:0.35rem">👥 Live competition board</div>' +
      moveLine +
      (scoreLine ? '<p style="margin:0.35rem 0 0">Scores — ' + scoreLine + '</p>' : '') +
      '<p style="margin:0.4rem 0 0;font-weight:700;color:' + (turnMine ? '#15803d' : '#b45309') + '">' +
      (turnMine ? '▶ Your turn — spell now' : '⏳ Friend\'s turn — watch this board') + '</p>';
    el.classList.remove('hidden');
  }
  window._7kShowOpponentMoveBoard = showOpponentMoveBoard;
  window._7kSetDuoTurnUI = setDuoTurnUI;

  async function submitSpelling() {
    var duo = window._7kDuoSession;
    var duoLive = duo && duo.activityType === 'spelling' && duo.id &&
      (duo.status === 'playing') && Array.isArray(duo.playerIds) && duo.playerIds.length >= 2;
    if (duo && !duoLive) { try { window._7kDuoSession = null; } catch (_) {} duoLive = false; }
    if (!sessionActive && !duoLive) {
      const st = document.getElementById('spelling-status');
      if (st) st.textContent = 'Press ▶ Start to begin spelling.';
      return;
    }
    const input = document.getElementById('spelling-input');
    const status = document.getElementById('spelling-status');
    if (duoLive) {
      const token = localStorage.getItem('sevenk_jwt');
      const typed = String(input && input.value || '').trim().toLowerCase().replace(/\s+/g, '');
      if (!typed) { if (status) status.textContent = 'Type the spelling first.'; return; }
      if (status) status.textContent = 'Checking…';
      try {
        const res = await fetch('/api/activity-session/spelling-turn', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + token },
          body: JSON.stringify({ sessionId: window._7kDuoSession.id, typed: typed })
        });
        const data = await res.json().catch(function () { return {}; });
        if (!res.ok) {
          if (status) status.textContent = data.error || 'Could not submit';
          return;
        }
        if (data.session) window._7kDuoSession = data.session;
        window._7kLastSpellKey = null;
        window._7kLastSpellPollSig = null;
        function lettersOf(w) {
          return String(w || '').toUpperCase().split('').join(', ');
        }
        const move = (data.session && data.session.lastMove) || {
          by: String(DB.currentUser && DB.currentUser.id || ''),
          name: 'You',
          word: data.revealed || '',
          typed: typed,
          correct: !!data.correct
        };
        try {
          showOpponentMoveBoard(move, data.scores || (data.session && data.session.scores), false);
          setDuoTurnUI(false); // lock until friend finishes
        } catch (_) {}
        if (data.correct) {
          score = (score || 0) + 1;
          if (status) status.textContent = "That's correct! Great job." + (data.finished ? '' : " Now wait — friend's turn.");
          try { await speak("That's correct! Great job. Waiting for your friend."); } catch (_) {}
        } else {
          const rev = data.revealed || '';
          if (status) status.textContent = "That's wrong." + (rev ? (' Correct: ' + String(rev).toUpperCase()) : '') + (data.finished ? '' : " Friend's turn — please wait.");
          try {
            await speak("That's wrong.");
            if (rev) {
              await speak('The correct spelling is ' + lettersOf(rev));
              await speak(rev);
            }
            if (!data.finished) await speak("Now wait for your friend's turn.");
          } catch (_) {}
        }
        if (input) input.value = '';
        try { updateScoreUI(); } catch (_) {}
        if (data.finished || (data.session && data.session.status === 'done')) {
          try { setDuoTurnUI(true); } catch (_) {}
          if (typeof window._7kAnnounceSpellingWinner === 'function') {
            window._7kAnnounceSpellingWinner(data.session || window._7kDuoSession, data);
          }
          return;
        }
        // Poll for friend's move — do NOT start another local word
        setTimeout(function () { if (typeof window._7kDuoSpellingSync === 'function') window._7kDuoSpellingSync(); }, 900);
      } catch (e) {
        if (status) status.textContent = 'Network error';
      }
      return;
    }
    if (!current) {
      if (status) status.textContent = 'Press Next word first.';
      return;
    }
    if (levelComplete) {
      showLevelDashboard();
      return;
    }
    const typed = String(input && input.value || '').trim().toLowerCase().replace(/\s+/g, '');
    const answer = String(current.word || '').toLowerCase().replace(/\s+/g, '');
    if (!typed) {
      if (status) status.textContent = 'Type the spelling first.';
      return;
    }
    if (typed === answer) {
      score = (Number(score) || 0) + 1;
      if (status) status.textContent = "That's correct! Great job. Score: " + score + ' / ' + rounds + ' (' + pct() + '%)';
      updateScoreUI();
      try { await speak("That's correct! Great job."); } catch (_) {}
      if (typeof DB !== 'undefined' && DB.currentUser && DB.currentUser.role === 'kid') {
        DB.currentUser.spellingScore = (Number(DB.currentUser.spellingScore) || 0) + 1;
        try { if (typeof saveData === 'function') saveData(DB); } catch (_) {}
      }
      if (rounds >= WORDS_PER_LEVEL) {
        clearSpellTimers(); pendingSpellTimer = setTimeout(function () { pendingSpellTimer = null; sessionActive = false; setSessionButtons(); finishLevel(); }, 700);
      } else {
        clearSpellTimers(); pendingSpellTimer = setTimeout(function () { pendingSpellTimer = null; nextWord(); }, 900);
      }
      return;
    }
    attempts = (Number(attempts) || 0) + 1;
    if (attempts === 1) {
      // First miss: no answer, no letter reveal — let the kid try again
      if (status) status.textContent = "That's wrong. Try again — listen carefully, then type once more.";
      updateScoreUI();
      try {
        await speak("That's wrong. Try again.");
        await speak('Listen again: ' + current.word);
        if (current.meaning) await speak('It means: ' + current.meaning);
      } catch (_) {}
      return;
    }
    const correctWord = String(current.word || '');
    if (status) status.textContent = "That's wrong. Look at the correct spelling above the keyboard and remember it.";
    try { showCorrectSpelling(correctWord); } catch (_) {}
    updateScoreUI();
    try {
      await speak("That's wrong. The correct spelling is " + spellOutLetters(correctWord));
      await speak(correctWord);
      await speak('Look at the word and remember how it is spelled.');
    } catch (_) {}
    // Stay longer so the child can memorise the word (about 5.5s after speech starts)
    if (rounds >= WORDS_PER_LEVEL) {
      clearSpellTimers(); pendingSpellTimer = setTimeout(function () {
        pendingSpellTimer = null;
        try { hideCorrectSpelling(); } catch (_) {}
        sessionActive = false;
        setSessionButtons();
        finishLevel();
      }, 5500);
    } else {
      clearSpellTimers(); pendingSpellTimer = setTimeout(function () {
        pendingSpellTimer = null;
        try { hideCorrectSpelling(); } catch (_) {}
        nextWord();
      }, 5500);
    }
  }

  loadProgress();

  // Never keep a stale Wi‑Fi competition across reloads — solo must always work
  try {
    if (window._7kDuoSession && window._7kDuoSession.activityType === 'spelling' &&
        window._7kDuoSession.status !== 'playing') {
      window._7kDuoSession = null;
    }
  } catch (_) {}

  document.getElementById('btn-spelling-start')?.addEventListener('click', function () { startSpellingSession(); });
  document.getElementById('btn-spelling-end')?.addEventListener('click', function () { endSpellingSession(); });
  document.getElementById('btn-spelling-load')?.addEventListener('click', loadWords);
  setSessionButtons();
  document.getElementById('spelling-grade')?.addEventListener('change', function () {
    const gradeSel = document.getElementById('spelling-grade');
    if (gradeSel) gradeSel.dataset.userPicked = '1';
    // Align level index to selected grade if user picks manually
    const g = gradeSel && gradeSel.value;
    const idx = LEVELS.findIndex(function (L) { return L.grade === g; });
    if (idx >= 0) levelIndex = idx;
    resetTrialState();
    loadWords();
  });
  document.getElementById('btn-spelling-next')?.addEventListener('click', nextWord);
  document.getElementById('btn-spelling-hear')?.addEventListener('click', async function () {
    if (!current) { await nextWord(); return; }
    await speak('The word is: ' + current.word);
    if (current.meaning) await speak('It means: ' + current.meaning);
  });
  document.getElementById('btn-spelling-submit')?.addEventListener('click', submitSpelling);
  document.getElementById('spelling-input')?.addEventListener('keydown', function (e) {
    if (e.key === 'Enter') { e.preventDefault(); submitSpelling(); }
  });
  document.getElementById('btn-spelling-reset-progress')?.addEventListener('click', function () {
    if (!confirm('Reset spelling level progress and used-word memory?')) return;
    progress = defaultProgress();
    levelIndex = 0;
    levelHistory = [];
    premiumAwarded = false;
    clearSpellTimers();
    sessionActive = false;
    resetTrialState();
    saveProgress();
    hideDashboard();
    updateLevelUI();
    setSessionButtons();
    loadWords();
  });

  document.getElementById('btn-admin-spelling-upload')?.addEventListener('click', async function () {
    const status = document.getElementById('admin-spelling-status');
    const textEl = document.getElementById('admin-spelling-text');
    const fileEl = document.getElementById('admin-spelling-file');
    const mode = document.getElementById('admin-spelling-mode') && document.getElementById('admin-spelling-mode').value || 'replace';
    const token = localStorage.getItem('sevenk_jwt');
    if (!token) { if (status) status.textContent = 'Admin login required'; return; }
    let content = (textEl && textEl.value || '').trim();
    if (!content && fileEl && fileEl.files && fileEl.files[0]) {
      content = await fileEl.files[0].text();
    }
    if (!content) {
      if (status) status.textContent = 'Paste text or choose a .txt file. Format: grade|word|meaning';
      return;
    }
    if (status) status.textContent = 'Uploading…';
    try {
      const res = await fetch('/api/admin/spelling/upload', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + token },
        body: JSON.stringify({ text: content, mode: mode })
      });
      const data = await res.json().catch(function () { return {}; });
      if (!res.ok) {
        if (status) status.textContent = data.error || 'Upload failed';
        return;
      }
      if (status) status.textContent = data.message || ('Loaded ' + data.count + ' words');
      if (typeof showAppDialog === 'function') {
        showAppDialog({ title: 'Spelling list updated', message: data.message || '', type: 'success' });
      }
    } catch (e) {
      if (status) status.textContent = 'Network error';
    }
  });

  document.querySelectorAll('.books-subtab').forEach(function (btn) {
    btn.addEventListener('click', function () {
      if (btn.getAttribute('data-books-view') === 'spelling') {
        setTimeout(function () {
          loadWords();
          updateLevelUI();
        }, 50);
      }
    });
  });

  window._7kSpellingUpdateScoreUI = updateScoreUI;
  window._7kSpellingShowDashboard = showLevelDashboard;
})();


// =====================================================
// Wheel sound on/off + Activity invites + Spelling KS fix
// =====================================================
(function wheelSoundToggle() {
  const KEY = '7k_wheel_sound_on';
  function isOn() {
    const v = localStorage.getItem(KEY);
    return v === null ? true : v === '1';
  }
  function setOn(on) {
    localStorage.setItem(KEY, on ? '1' : '0');
    window._7kWheelSoundOn = !!on;
    const btn = document.getElementById('btn-wheel-sound-toggle');
    if (btn) {
      btn.textContent = on ? '🔊 Wheel sound: On' : '🔇 Wheel sound: Off';
      btn.setAttribute('aria-pressed', on ? 'true' : 'false');
    }
  }
  window._7kWheelSoundOn = isOn();
  document.addEventListener('click', function (ev) {
    const btn = ev.target && ev.target.closest && ev.target.closest('#btn-wheel-sound-toggle');
    if (!btn) return;
    setOn(!window._7kWheelSoundOn);
  });
  setTimeout(function () { setOn(isOn()); }, 300);
})();

(function activityInviteSync() {
  const OPENERS = {
    quiz: function () { document.querySelector('.dash-tab[data-panel="arena"]')?.click(); },
    spelling: function () {
      document.querySelector('.dash-tab[data-panel="books"]')?.click();
      setTimeout(function () { document.querySelector('.books-subtab[data-books-view="spelling"]')?.click(); }, 150);
    },
    scrabble: function () {
      document.querySelector('.dash-tab[data-panel="puzzle"]')?.click();
      setTimeout(function () { document.getElementById('btn-open-scrabble')?.click(); }, 150);
    },
    chess: function () {
      document.querySelector('.dash-tab[data-panel="puzzle"]')?.click();
      setTimeout(function () { document.getElementById('btn-open-chess')?.click(); }, 150);
    },
    memory: function () {
      document.querySelector('.dash-tab[data-panel="puzzle"]')?.click();
      setTimeout(function () { document.getElementById('btn-open-memory')?.click(); }, 150);
    },
    triangle: function () {
      document.querySelector('.dash-tab[data-panel="puzzle"]')?.click();
      setTimeout(function () { document.getElementById('btn-open-triangle')?.click(); }, 150);
    },
    classic: function () {
      document.querySelector('.dash-tab[data-panel="puzzle"]')?.click();
      setTimeout(function () { document.getElementById('btn-show-classic-puzzle')?.click(); }, 150);
    },
    game: function () { document.querySelector('.dash-tab[data-panel="puzzle"]')?.click(); },
    pattern: function () { document.querySelector('.dash-tab[data-panel="puzzle"]')?.click(); }
  };

  function fillFriendSelects() {
    const friends = (DB.currentUser && Array.isArray(DB.currentUser.friends)) ? DB.currentUser.friends : [];
    document.querySelectorAll('.friend-invite-select').forEach(function (sel) {
      const cur = sel.value;
      if (!friends.length) {
        sel.innerHTML = '<option value="">— No friends yet —</option>';
        return;
      }
      sel.innerHTML = '<option value="">— Choose friend —</option>' + friends.map(function (f) {
        return '<option value="' + String(f.id).replace(/"/g, '') + '">' +
          String(f.name || f.username || 'Friend').replace(/</g, '&lt;') +
          (f.code ? ' · ' + String(f.code).replace(/</g, '&lt;') : '') +
          '</option>';
      }).join('');
      if (cur) sel.value = cur;
    });
  }
  window._7kFillFriendSelects = fillFriendSelects;

  document.addEventListener('click', async function (ev) {
    const btn = ev.target && ev.target.closest && ev.target.closest('.btn-send-activity-invite');
    if (!btn) return;
    let activity = btn.getAttribute('data-activity') || 'game';
    if (activity === 'game') {
      const typeSel = document.getElementById('game-invite-type');
      if (typeSel && typeSel.value) activity = typeSel.value;
    }
    const box = btn.closest('.friend-play-invite') || btn.parentElement;
    const sel = box && box.querySelector('.friend-invite-select');
    const status = box && box.querySelector('.activity-invite-status');
    const friendId = sel && sel.value;
    const kidCode = (box && box.querySelector('.invite-kid-code') && String(box.querySelector('.invite-kid-code').value || '').trim()) || '';
    const token = localStorage.getItem('sevenk_jwt');
    if (!DB.currentUser || DB.currentUser.role !== 'kid') {
      if (status) status.textContent = 'Sign in as a kid first.';
      return;
    }
    if (!friendId && !kidCode) {
      if (status) status.textContent = 'Choose a friend or enter their kid unique code.';
      return;
    }
    if (!token) { if (status) status.textContent = 'Please sign in again.'; return; }
    if (status) status.textContent = 'Sending invite…';
    try {
      const res = await fetch('/api/activity-invite', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + token },
        body: JSON.stringify({
          toFriendId: friendId || undefined,
          toKidCode: kidCode || undefined,
          activityType: activity
        })
      });
      const data = await res.json().catch(function () { return {}; });
      if (!res.ok) { if (status) status.textContent = data.error || 'Could not send invite'; return; }
      if (status) status.textContent = (data.message || 'Invite sent!') + ' Waiting up to 30s…';
      try { if (typeof window._7kWatchInviteSession === 'function') window._7kWatchInviteSession(); } catch (_) {}
      if (typeof showAppDialog === 'function') {
        showAppDialog({ title: 'Invite sent', message: (data.message || 'They will see Accept / Reject.') + ' If they do not accept within 30 seconds, you continue in solo mode.', type: 'success' });
      }
      // 30s fallback to solo for inviter if no session starts
      try {
        const invActivity = activity;
        const invId = data.invite && data.invite.id;
        if (window._7kInviteSoloTimer) clearTimeout(window._7kInviteSoloTimer);
        window._7kInviteSoloTimer = setTimeout(async function () {
          try {
            // If we already have an active/countdown duo session, do nothing
            if (window._7kDuoSession && window._7kDuoSession.status && window._7kDuoSession.status !== 'done') return;
            if (status) status.textContent = 'No accept in 30s — starting solo.';
            if (typeof showAppDialog === 'function') {
              showAppDialog({ title: 'Playing solo', message: 'Your invite was not accepted in time. Continuing alone.', type: 'info' });
            }
            if (invActivity === 'spelling') {
              document.querySelector('.dash-tab[data-panel="books"]')?.click();
              setTimeout(function () {
                document.querySelector('.books-subtab[data-books-view="spelling"]')?.click();
                setTimeout(function () { document.getElementById('btn-spelling-start')?.click(); }, 200);
              }, 150);
            } else if (invActivity === 'chess') {
              document.querySelector('.dash-tab[data-panel="puzzle"]')?.click();
              setTimeout(function () {
                document.getElementById('btn-open-chess')?.click();
                const mode = document.getElementById('chess-mode');
                if (mode) { mode.value = 'cpu'; mode.dispatchEvent(new Event('change')); }
              }, 150);
            } else if (invActivity === 'scrabble') {
              document.querySelector('.dash-tab[data-panel="puzzle"]')?.click();
              setTimeout(function () {
                document.getElementById('btn-open-scrabble')?.click();
                const mode = document.getElementById('scrabble-mode');
                if (mode) { mode.value = 'cpu'; mode.dispatchEvent(new Event('change')); }
              }, 150);
            }
          } catch (_) {}
        }, 30000);
      } catch (_) {}
    } catch (e) {
      if (status) status.textContent = 'Network error — try again.';
    }
  });

  function showIncoming(inv) {
    if (document.getElementById('activity-invite-dialog-' + inv.id)) return;
    const dlg = document.createElement('div');
    dlg.id = 'activity-invite-dialog-' + inv.id;
    dlg.className = 'modal';
    dlg.style.cssText = 'z-index:10070;display:flex;';
    const label = inv.activityLabel || inv.activityType || 'activity';
    const from = inv.fromName || 'A friend';
    dlg.innerHTML =
      '<div class="modal-content" style="max-width:420px;text-align:center;padding:1.25rem;border-radius:16px;background:#fff">' +
      '<div style="font-size:2.2rem">🎮</div>' +
      '<h3 style="margin:0.4rem 0">Game invite</h3>' +
      '<p><strong>' + String(from).replace(/</g, '&lt;') + '</strong> invited you to join <strong>' +
      String(label).replace(/</g, '&lt;') + '</strong>.</p>' +
      '<div style="display:flex;gap:0.5rem;justify-content:center;margin-top:1rem">' +
      '<button type="button" class="btn btn-success btn-act-accept">Accept</button>' +
      '<button type="button" class="btn btn-secondary btn-act-reject">Reject</button></div></div>';
    document.body.appendChild(dlg);
    async function finish(accept) {
      const token = localStorage.getItem('sevenk_jwt');
      try {
        if (token) {
          const res = await fetch('/api/activity-invite/respond', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + token },
            body: JSON.stringify({ inviteId: inv.id, accept: accept })
          });
          const data = await res.json().catch(function () { return {}; });
          dlg.remove();
          if (accept && res.ok) {
            if (data.session && typeof window._7kStartDuoFromAccept === 'function') {
              window._7kStartDuoFromAccept(data.session);
            } else {
              const opener = OPENERS[inv.activityType] || OPENERS.game;
              try { opener(); } catch (_) {}
            }
            if (typeof showAppDialog === 'function') {
              showAppDialog({ title: 'Joined!', message: data.message || 'Starting in 30 seconds…', type: 'success' });
            }
          }
        } else dlg.remove();
      } catch (_) { dlg.remove(); }
    }
    dlg.querySelector('.btn-act-accept')?.addEventListener('click', function () { finish(true); });
    dlg.querySelector('.btn-act-reject')?.addEventListener('click', function () { finish(false); });
  }

  async function pollInvites() {
    if (!DB.currentUser || DB.currentUser.role !== 'kid') return;
    const token = localStorage.getItem('sevenk_jwt');
    if (!token) return;
    try {
      const res = await fetch('/api/activity-invites', {
        headers: { Authorization: 'Bearer ' + token },
        cache: 'no-store'
      });
      if (!res.ok) return;
      const data = await res.json();
      (data.incoming || []).forEach(showIncoming);
    } catch (_) {}
  }

  setInterval(function () {
    if (DB.currentUser && DB.currentUser.role === 'kid') {
      fillFriendSelects();
      pollInvites();
    }
  }, 10000);
  setTimeout(function () { fillFriendSelects(); pollInvites(); }, 1200);
  document.querySelectorAll('.dash-tab').forEach(function (tab) {
    tab.addEventListener('click', function () { setTimeout(fillFriendSelects, 100); });
  });
})();

(function adminSpellingLists() {
  async function renderAdminSpellingLists() {
    const host = document.getElementById('admin-spelling-list');
    if (!host) return;
    const token = localStorage.getItem('sevenk_jwt');
    if (!token) { host.innerHTML = '<p class="hint">Admin login required</p>'; return; }
    try {
      const res = await fetch('/api/admin/spelling/stats', {
        headers: { Authorization: 'Bearer ' + token },
        cache: 'no-store'
      });
      const data = await res.json().catch(function () { return {}; });
      if (!res.ok) { host.innerHTML = '<p class="hint">' + (data.error || 'Could not load') + '</p>'; return; }
      const by = data.byGrade || {};
      const keys = Object.keys(by).sort();
      if (!keys.length) {
        host.innerHTML = '<p class="hint">No spelling words yet (seed loads KS1–KS4 on server start).</p>';
        return;
      }
      host.innerHTML = keys.map(function (g) {
        const words = by[g] || [];
        const items = words.slice(0, 300).map(function (w) {
          return '<li><strong>' + String(w.word || '').replace(/</g, '&lt;') + '</strong>' +
            (w.meaning ? ' — <span class="hint">' + String(w.meaning).replace(/</g, '&lt;') + '</span>' : '') +
            '</li>';
        }).join('');
        return '<details style="margin:0.45rem 0;border:1px solid #e2e8f0;border-radius:10px;padding:0.45rem 0.65rem;background:#fff">' +
          '<summary style="cursor:pointer;font-weight:700;display:flex;justify-content:space-between">' +
          '<span>📚 ' + String(g).replace(/</g, '&lt;') + '</span>' +
          '<span class="hint">' + words.length + ' word(s)</span></summary>' +
          '<ul style="margin:0.5rem 0 0.25rem;padding-left:1.1rem;max-height:220px;overflow:auto">' + items + '</ul></details>';
      }).join('');
    } catch (e) {
      host.innerHTML = '<p class="hint">Network error</p>';
    }
  }
  document.getElementById('btn-admin-spelling-refresh')?.addEventListener('click', renderAdminSpellingLists);
  document.querySelectorAll('.dash-tab[data-panel="admin-spelling"]').forEach(function (tab) {
    tab.addEventListener('click', function () { setTimeout(renderAdminSpellingLists, 80); });
  });
  document.getElementById('btn-admin-spelling-upload')?.addEventListener('click', function () {
    setTimeout(renderAdminSpellingLists, 1000);
  });
})();



// =====================================================
// Duo activity sessions: countdown + both join + turns
// =====================================================

  window._7kLeaveCompetition = async function () {
    const sess = window._7kDuoSession;
    if (!sess || !sess.id) {
      alert('No live competition');
      return;
    }
    if (!confirm('Leave this competition? The match will end and a winner will be declared from the current score.')) return;
    const token = localStorage.getItem('sevenk_jwt');
    try {
      const res = await fetch('/api/activity-session/leave', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + token },
        body: JSON.stringify({ sessionId: sess.id })
      });
      const data = await res.json().catch(function () { return {}; });
      if (data.session) window._7kDuoSession = data.session;
      if (sess.activityType === 'spelling' && typeof window._7kAnnounceSpellingWinner === 'function') {
        window._7kAnnounceSpellingWinner(data.session || sess, data);
      } else {
        const w = (data.session && data.session.winnerName) || 'Opponent';
        if (typeof showAppDialog === 'function') {
          showAppDialog({ title: 'Match ended', message: (data.session && data.session.forfeit ? 'You left. ' : '') + w + ' wins based on the last score.', type: 'info' });
        } else {
          alert('Match ended. Winner: ' + w);
        }
      }
      window._7kDuoSession = null;
    } catch (e) {
      alert('Could not leave — check connection to host');
    }
  };

(function duoActivitySessions() {
  let countdownTimer = null;
  let pollTimer = null;
  let lastSessionId = null;
  let countdownShownFor = null;

  const OPENERS = {
    quiz: function () {
      document.querySelector('.dash-tab[data-panel="arena"]')?.click();
    },
    spelling: function () {
      document.querySelector('.dash-tab[data-panel="books"]')?.click();
      setTimeout(function () {
        document.querySelector('.books-subtab[data-books-view="spelling"]')?.click();
        document.getElementById('btn-spelling-load')?.click();
      }, 180);
    },
    scrabble: function () {
      document.querySelector('.dash-tab[data-panel="puzzle"]')?.click();
      setTimeout(function () {
        document.getElementById('btn-open-scrabble')?.click();
        const mode = document.getElementById('scrabble-mode');
        if (mode) { mode.value = 'friend'; mode.dispatchEvent(new Event('change')); }
      }, 180);
    },
    chess: function () {
      document.querySelector('.dash-tab[data-panel="puzzle"]')?.click();
      setTimeout(function () {
        document.getElementById('btn-open-chess')?.click();
        const mode = document.getElementById('chess-mode');
        if (mode) { mode.value = 'friend'; mode.dispatchEvent(new Event('change')); }
      }, 180);
    },
    memory: function () {
      document.querySelector('.dash-tab[data-panel="puzzle"]')?.click();
      setTimeout(function () { document.getElementById('btn-open-memory')?.click(); }, 180);
    },
    triangle: function () {
      document.querySelector('.dash-tab[data-panel="puzzle"]')?.click();
      setTimeout(function () { document.getElementById('btn-open-triangle')?.click(); }, 180);
    },
    classic: function () {
      document.querySelector('.dash-tab[data-panel="puzzle"]')?.click();
      setTimeout(function () { document.getElementById('btn-show-classic-puzzle')?.click(); }, 180);
    },
    game: function () { document.querySelector('.dash-tab[data-panel="puzzle"]')?.click(); },
    pattern: function () { document.querySelector('.dash-tab[data-panel="puzzle"]')?.click(); }
  };

  function openActivity(type) {
    const fn = OPENERS[type] || OPENERS.game;
    try { fn(); } catch (_) {}
    if (type === 'scrabble' && window._7kDuoSession && typeof window._7kStartScrabbleFromDuo === 'function') {
      setTimeout(function () { window._7kStartScrabbleFromDuo(window._7kDuoSession); }, 500);
    }
  }

  function showCountdownOverlay(session) {
    if (!session || !session.id) return;
    // Normalize startsAt to a number (JSON / clock skew safe)
    let startsAt = Number(session.startsAt);
    if (!Number.isFinite(startsAt) || startsAt <= 0) {
      startsAt = Date.now() + 10000;
      session.startsAt = startsAt;
    }
    // Already finished countdown — do not show again
    if (Date.now() >= startsAt || session.status === 'active' || session.status === 'playing') {
      const old = document.getElementById('duo-countdown-overlay');
      if (old) old.remove();
      if (countdownTimer) { clearInterval(countdownTimer); countdownTimer = null; }
      beginDuoPlay(session);
      return;
    }
    // One overlay per session
    if (countdownShownFor === session.id && document.getElementById('duo-countdown-overlay')) {
      return;
    }
    countdownShownFor = session.id;
    let ov = document.getElementById('duo-countdown-overlay');
    if (!ov) {
      ov = document.createElement('div');
      ov.id = 'duo-countdown-overlay';
      ov.style.cssText = 'position:fixed;inset:0;z-index:10080;background:rgba(15,23,42,0.72);display:flex;align-items:center;justify-content:center;padding:1rem';
      document.body.appendChild(ov);
    }
    const label = session.activityLabel || session.activityType || 'activity';
    const friend = (String(session.hostId) === String(DB.currentUser && DB.currentUser.id)
      ? session.guestName : session.hostName) || 'Friend';
    function paint(sec) {
      ov.innerHTML =
        '<div style="background:#fff;border-radius:20px;padding:1.5rem 1.75rem;max-width:420px;text-align:center;box-shadow:0 20px 50px rgba(0,0,0,.25)">' +
        '<div style="font-size:2.4rem">🎮</div>' +
        '<h2 style="margin:0.35rem 0 0.25rem;font-weight:800">Get ready!</h2>' +
        '<p style="margin:0 0 0.75rem;color:#475569">Playing <strong>' + String(label).replace(/</g,'') +
        '</strong> with <strong>' + String(friend).replace(/</g,'') + '</strong></p>' +
        '<div style="font-size:3.2rem;font-weight:900;color:#4f46e5;line-height:1">' + sec + '</div>' +
        '<p class="hint" style="margin-top:0.6rem">Starting in ' + sec + ' second' + (sec === 1 ? '' : 's') + '… Both devices share this countdown.</p>' +
        '<button type="button" id="duo-countdown-end" style="margin-top:1rem;padding:8px 16px;border:none;border-radius:12px;background:#ef4444;color:#fff;font-weight:700;cursor:pointer">⏹ Cancel match</button>' +
        '</div>';
      const endBtn = document.getElementById('duo-countdown-end');
      if (endBtn && !endBtn.dataset.bound) {
        endBtn.dataset.bound = '1';
        endBtn.addEventListener('click', async function () {
          try {
            const token = localStorage.getItem('sevenk_jwt');
            if (session && session.id && token && typeof window._7kLeaveCompetition === 'function') {
              await window._7kLeaveCompetition();
            } else if (session && session.id && token) {
              await fetch('/api/activity-session/leave', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + token },
                body: JSON.stringify({ sessionId: session.id })
              });
            }
          } catch (_) {}
          if (countdownTimer) { clearInterval(countdownTimer); countdownTimer = null; }
          if (ov) ov.remove();
          window._7kDuoSession = null;
          countdownShownFor = null;
        });
      }
    }
    if (countdownTimer) { clearInterval(countdownTimer); countdownTimer = null; }
    function finishCountdown() {
      if (countdownTimer) { clearInterval(countdownTimer); countdownTimer = null; }
      if (ov && ov.parentNode) ov.remove();
      session.status = 'active';
      session.startsAt = Date.now() - 1;
      window._7kDuoSession = session;
      // Tell server match is live (best-effort)
      try {
        const token = localStorage.getItem('sevenk_jwt');
        if (token && session.id) {
          fetch('/api/activity-session/board', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + token },
            body: JSON.stringify({ sessionId: session.id, status: 'active', boardState: session.boardState || null })
          }).catch(function () {});
        }
      } catch (_) {}
      beginDuoPlay(session);
    }
    function tick() {
      const left = Math.max(0, Math.ceil((startsAt - Date.now()) / 1000));
      if (!Number.isFinite(left)) {
        finishCountdown();
        return;
      }
      paint(left);
      if (left <= 0) finishCountdown();
    }
    tick();
    countdownTimer = setInterval(tick, 250);
  }

  function beginDuoPlay(session) {
    if (!session || !session.id) return;
    if (window._7kDuoPlayStartedFor === session.id) return;
    window._7kDuoPlayStartedFor = session.id;
    window._7kDuoSession = Object.assign({}, session, { status: 'active' });
    try {
      const ov = document.getElementById('duo-countdown-overlay');
      if (ov) ov.remove();
    } catch (_) {}
    try {
      if (typeof openActivity === 'function') openActivity(session.activityType);
    } catch (e) { console.warn('openActivity', e); }
    if (session.activityType === 'spelling') {
      setTimeout(function () {
        try {
          if (typeof duoSpellingSync === 'function') duoSpellingSync();
          else if (typeof window._7kDuoSpellingSync === 'function') window._7kDuoSpellingSync();
        } catch (_) {}
      }, 500);
    }
    if (session.activityType === 'chess' || session.activityType === 'game') {
      setTimeout(function () {
        try {
          const mode = document.getElementById('chess-mode');
          if (mode) { mode.value = 'friend'; mode.dispatchEvent(new Event('change')); }
        } catch (_) {}
      }, 600);
    }
    if (session.activityType === 'scrabble') {
      setTimeout(function () {
        try {
          const mode = document.getElementById('scrabble-mode');
          if (mode) { mode.value = 'friend'; mode.dispatchEvent(new Event('change')); }
        } catch (_) {}
      }, 600);
    }
  }


  async function duoSpellingSync() {
    const s = window._7kDuoSession;
    if (!s || s.activityType !== 'spelling' || !s.id) return;
    const token = localStorage.getItem('sevenk_jwt');
    if (!token) return;
    const status = document.getElementById('spelling-status');
    const meaning = document.getElementById('spelling-meaning');
    const meId = String(DB.currentUser && DB.currentUser.id || '');
    try {
      // refresh session
      const r0 = await fetch('/api/activity-session', {
        headers: { Authorization: 'Bearer ' + token },
        cache: 'no-store'
      });
      const d0 = await r0.json().catch(function () { return {}; });
      if (d0.session) window._7kDuoSession = d0.session;
      const sess = window._7kDuoSession;
      if (!sess) return;
      if (sess.status === 'done') {
        if (typeof window._7kAnnounceSpellingWinner === 'function') {
          window._7kAnnounceSpellingWinner(sess, {});
        }
        return;
      }
      if (typeof updateScoreUI === 'function') { /* may be scoped */ }
      const scoreEl = document.getElementById('spelling-score');
      if (scoreEl && sess.scores) {
        const otherId = (sess.playerIds || []).map(String).find(id => id !== meId) || '';
        const myScore = sess.scores[meId] || 0;
        const theirScore = sess.scores[otherId] || 0;
        const theirName = (String(sess.hostId) === meId ? sess.guestName : sess.hostName) || 'Friend';
        const turn = String(sess.turnPlayerId) === meId ? 'Your turn' : (theirName + "'s turn");
        const r = sess.rounds || 0;
        scoreEl.innerHTML = 'You: <strong>' + myScore + '</strong> · ' +
          String(theirName).replace(/</g,'') + ': <strong>' + theirScore + '</strong> · ' + turn +
          ' · Word ' + Math.min(r, 10) + '/10';
      }
      if (String(sess.turnPlayerId) !== meId) {
        if (status) status.textContent = "Friend's turn — waiting…";
        return;
      }
      const res = await fetch('/api/activity-session/spelling-next', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + token },
        body: JSON.stringify({ sessionId: sess.id })
      });
      const data = await res.json().catch(function () { return {}; });
      if (!res.ok) {
        if (status) status.textContent = data.error || 'Could not load word';
        return;
      }
      if (data.session) window._7kDuoSession = data.session;
      if (!data.yourTurn) {
        if (status) status.textContent = "Friend's turn — waiting…";
        return;
      }
      if (meaning) meaning.textContent = data.meaning ? ('Meaning: ' + data.meaning) : '';
      if (status) status.textContent = 'Your turn — listen, then type the spelling.';
      const input = document.getElementById('spelling-input');
      if (input) input.value = '';
      // Speak ONCE per turn/word (prevents poll-loop repeats)
      try {
        const turnKey = String(sess.id) + '|' + String(sess.turnPlayerId) + '|' + String(data.word || '').toLowerCase() + '|' + String(sess.rounds || 0);
        if (window._7kLastSpellKey === turnKey) {
          /* already spoken this turn */
        } else {
          window._7kLastSpellKey = turnKey;
          if ('speechSynthesis' in window) {
            window.speechSynthesis.cancel();
            const u = new SpeechSynthesisUtterance('Spell the word: ' + data.word);
            u.rate = 0.9;
            window.speechSynthesis.speak(u);
            if (data.meaning) {
              setTimeout(function () {
                if (window._7kLastSpellKey !== turnKey) return;
                const u2 = new SpeechSynthesisUtterance('It means: ' + data.meaning);
                u2.rate = 0.9;
                window.speechSynthesis.speak(u2);
              }, 1400);
            }
          }
          try { window.dispatchEvent(new CustomEvent('7k-spelling-word', { detail: { word: data.word, meaning: data.meaning, duo: true, key: turnKey } })); } catch (_) {}
        }
      } catch (_) {}
    } catch (_) {}
  }

  // Announce winner after 10-word duo spelling competition (invite)
  window._7kAnnounceSpellingWinner = async function (sess, data) {
    if (!sess) return;
    if (window._7kSpellWinnerAnnouncedFor === sess.id) return;
    window._7kSpellWinnerAnnouncedFor = sess.id;
    const meId = String(DB.currentUser && DB.currentUser.id || '');
    const ids = (sess.playerIds || []).map(String);
    const scores = sess.scores || (data && data.scores) || {};
    const myScore = Number(scores[meId] || 0);
    const otherId = ids.find(function (id) { return id !== meId; }) || '';
    const theirScore = Number(scores[otherId] || 0);
    const theirName = (String(sess.hostId) === meId ? sess.guestName : sess.hostName) || 'Friend';
    const isDraw = data && data.isDraw != null ? !!data.isDraw : (myScore === theirScore);
    const winnerId = data && data.winnerId != null ? data.winnerId : (isDraw ? null : (myScore > theirScore ? meId : otherId));
    const status = document.getElementById('spelling-status');
    const scoreEl = document.getElementById('spelling-score');
    let title = 'Spelling match finished';
    let message = '';
    let speakMsg = '';
    if (isDraw) {
      title = "It's a draw!";
      message = 'Final score — You: ' + myScore + ' · ' + theirName + ': ' + theirScore + '. Great effort both of you!';
      speakMsg = "The spelling competition is over. It's a draw! You scored " + myScore + " and " + theirName + " scored " + theirScore + ". Thank you for playing together.";
    } else if (String(winnerId) === meId) {
      title = 'You win!';
      message = 'Final score — You: ' + myScore + ' · ' + theirName + ': ' + theirScore + '. Well done!';
      speakMsg = 'The spelling competition is over. You are the winner! You scored ' + myScore + ' and ' + theirName + ' scored ' + theirScore + '. Thank you for playing. Great job!';
    } else {
      title = theirName + ' wins';
      message = 'Final score — You: ' + myScore + ' · ' + theirName + ': ' + theirScore + '. Good try — play again soon!';
      speakMsg = 'The spelling competition is over. ' + theirName + ' is the winner. You scored ' + myScore + ' and ' + theirName + ' scored ' + theirScore + '. Thank you for playing. Keep practising!';
    }
    if (status) status.textContent = title + ' — ' + message;
    if (scoreEl) {
      scoreEl.innerHTML = '<strong>' + title + '</strong> · You: ' + myScore + ' · ' + String(theirName).replace(/</g,'') + ': ' + theirScore;
    }
    try {
      if ('speechSynthesis' in window) {
        window.speechSynthesis.cancel();
        const u = new SpeechSynthesisUtterance(speakMsg);
        u.rate = 0.92;
        window.speechSynthesis.speak(u);
      }
    } catch (_) {}
    if (typeof showAppDialog === 'function') {
      showAppDialog({
        title: title,
        message: message + ' Thank you for the invite match!',
        type: isDraw || String(winnerId) === meId ? 'success' : 'info',
        icon: isDraw ? '🤝' : (String(winnerId) === meId ? '🏆' : '👏'),
        okText: 'Thanks!'
      });
    } else {
      alert(title + '\\n' + message + '\\nThank you for playing!');
    }
    // Clear active duo session so polling stops treating it as live
    try {
      if (window._7kDuoSession && window._7kDuoSession.id === sess.id) {
        window._7kDuoSession = Object.assign({}, sess, { status: 'done' });
      }
    } catch (_) {}
  };

  window._7kDuoSpellingSync = duoSpellingSync;

  async function pollSession() {
    if (!DB.currentUser || DB.currentUser.role !== 'kid') return;
    const token = localStorage.getItem('sevenk_jwt');
    if (!token) return;
    if (window._7kPollSessionBusy) return;
    window._7kPollSessionBusy = true;
    try {
      const res = await fetch('/api/activity-session', {
        headers: { Authorization: 'Bearer ' + token },
        cache: 'no-store'
      });
      if (!res.ok) return;
      const data = await res.json();
      const session = data.session;
      if (!session) return;
      if (window._7kInviteSoloTimer) { try { clearTimeout(window._7kInviteSoloTimer); } catch(_){} window._7kInviteSoloTimer = null; }
      window._7kDuoSession = session;
      if (session.status === 'countdown') {
        showCountdownOverlay(session);
      } else if (session.status === 'done') {
        const ov = document.getElementById('duo-countdown-overlay');
        if (ov) ov.remove();
        if (session.activityType === 'spelling' && typeof window._7kAnnounceSpellingWinner === 'function') {
          window._7kAnnounceSpellingWinner(session, {});
        }
      } else if (session.status === 'playing' || session.status === 'active') {
        // Countdown finished — both devices enter the shared match
        const ov = document.getElementById('duo-countdown-overlay');
        if (ov) ov.remove();
        if (countdownTimer) { try { clearInterval(countdownTimer); } catch(_){} countdownTimer = null; }
        if (lastSessionId !== session.id || window._7kDuoPlayStartedFor !== session.id) {
          lastSessionId = session.id;
          beginDuoPlay(session);
        } else if (session.activityType === 'spelling') {
          const turnSig = String(session.turnPlayerId || '') + '|' + String(session.rounds || 0) + '|' + String(session.status || '');
          if (window._7kLastSpellPollSig !== turnSig) {
            window._7kLastSpellPollSig = turnSig;
            try { duoSpellingSync(); } catch (_) {}
          }
        }
      }
    } catch (_) {}
    finally { window._7kPollSessionBusy = false; }
  }

  // Faster poll when invites/sessions active
  setInterval(pollSession, 1500);
  setTimeout(pollSession, 1500);

  // Patch accept handler via event: when respond returns session, show countdown
  window._7kStartDuoFromAccept = function (session) {
    if (!session) return;
    if (window._7kInviteSoloTimer) { try { clearTimeout(window._7kInviteSoloTimer); } catch(_){} window._7kInviteSoloTimer = null; }
    window._7kDuoSession = session;
    window._7kDuoPlayStartedFor = null; // allow begin after countdown
    if (session.status === 'countdown' || (session.startsAt && Date.now() < Number(session.startsAt))) {
      showCountdownOverlay(session);
    } else {
      beginDuoPlay(session);
    }
  };
})();


/* =====================================================
   CLICK SAFETY NET – re-bind critical controls if early bind failed
   ===================================================== */
(function sevenkClickSafetyNet() {
  function on(id, evt, fn) {
    var el = document.getElementById(id);
    if (!el || el.dataset.sevenkBound === '1') return;
    el.dataset.sevenkBound = '1';
    el.addEventListener(evt, fn);
  }
  try {
    // Logout already bound early; ensure again
    ['btn-kid-logout', 'btn-parent-logout', 'btn-admin-logout'].forEach(function (id) {
      on(id, 'click', async function () {
        try {
          var token = localStorage.getItem('sevenk_jwt');
          if (token) {
            await fetch((window.API_BASE || '') + '/api/auth/logout', {
              method: 'POST',
              headers: { Authorization: 'Bearer ' + token, 'Content-Type': 'application/json' }
            }).catch(function () {});
          }
        } catch (_) {}
        try { localStorage.removeItem('sevenk_jwt'); } catch (_) {}
        if (typeof DB !== 'undefined') DB.currentUser = null;
        if (window.SEVENK_ENTRY) window.location.replace('/login.html');
        else if (typeof showScreen === 'function') showScreen('screen-landing');
        else window.location.href = '/';
      });
    });
    // Report modal
    on('btn-cancel-report', 'click', function () {
      var m = document.getElementById('modal-report');
      if (m) m.classList.add('hidden');
    });
    on('btn-submit-report', 'click', function () {
      if (typeof window.openReportModal === 'function' && typeof currentReportActId !== 'undefined') {
        // trigger existing handler by clicking logic if present
      }
      var btn = document.getElementById('btn-submit-report');
      // fall through – primary handler may already be bound with ?.
    });
  } catch (e) {
    console.warn('[7k safety net]', e);
  }
  // Expose onclick helpers again at end (after all function decls)
  try {
    if (typeof openReportModal === 'function') window.openReportModal = openReportModal;
    if (typeof approveReport === 'function') window.approveReport = approveReport;
    if (typeof rejectReport === 'function') window.rejectReport = rejectReport;
    if (typeof approveWithdrawal === 'function') window.approveWithdrawal = approveWithdrawal;
    if (typeof rejectWithdrawal === 'function') window.rejectWithdrawal = rejectWithdrawal;
    if (typeof toggleUserActive === 'function') window.toggleUserActive = toggleUserActive;
    if (typeof scoreWriting === 'function') window.scoreWriting = scoreWriting;
    if (typeof resolveFamilyRequest === 'function') window.resolveFamilyRequest = resolveFamilyRequest;
    if (typeof openBook === 'function') window.openBook = openBook;
    if (typeof openQuestion === 'function') window.openQuestion = openQuestion;
    if (typeof deleteBook === 'function') window.deleteBook = deleteBook;
    if (typeof deleteQuestion === 'function') window.deleteQuestion = deleteQuestion;
    if (typeof deleteVideo === 'function') window.deleteVideo = deleteVideo;
  } catch (e2) {
    console.warn('[7k window expose]', e2);
  }
})();


/* === 7K UX UPGRADE: last-panel, spelling OSK, reader format === */
(function sevenkUxUpgrade() {
  const PANEL_KEY = 'sevenk_last_panel';

  function roleKey() {
    try {
      const u = (window.DB && DB.currentUser) || JSON.parse(localStorage.getItem('sevenk_user_hint') || 'null');
      return (u && u.role) ? String(u.role) : 'kid';
    } catch (_) { return 'kid'; }
  }

  function savePanel(panel) {
    if (!panel) return;
    try {
      const all = JSON.parse(localStorage.getItem(PANEL_KEY) || '{}');
      all[roleKey()] = panel;
      localStorage.setItem(PANEL_KEY, JSON.stringify(all));
    } catch (_) {}
  }

  function loadPanel() {
    try {
      const all = JSON.parse(localStorage.getItem(PANEL_KEY) || '{}');
      return all[roleKey()] || 'activities';
    } catch (_) { return 'activities'; }
  }

  function activatePanel(panelName) {
    const name = panelName || 'activities';
    const tab = document.querySelector('.dashboard .dash-tab[data-panel="' + name + '"]')
      || document.querySelector('#screen-kid .dash-tab[data-panel="' + name + '"]')
      || document.querySelector('#screen-parent .dash-tab[data-panel="' + name + '"]')
      || document.querySelector('#screen-admin .dash-tab[data-panel="' + name + '"]');
    if (tab) {
      tab.click();
      return true;
    }
    // Fallback: Activities / first active dashboard panel
    const act = document.querySelector('.dash-tab[data-panel="activities"]');
    if (act) act.click();
    return false;
  }

  // Persist panel on tab click
  document.addEventListener('click', function (ev) {
    const tab = ev.target && ev.target.closest && ev.target.closest('.dash-tab[data-panel]');
    if (!tab) return;
    savePanel(tab.getAttribute('data-panel'));
  }, true);

  // Restore after dashboards render
  function restoreSoon() {
    setTimeout(function () {
      const want = loadPanel() || 'activities';
      activatePanel(want);
    }, 120);
    setTimeout(function () {
      const want = loadPanel() || 'activities';
      activatePanel(want);
    }, 600);
  }

  // Hook showScreen if available
  const _ss = window.showScreen;
  if (typeof _ss === 'function') {
    window.showScreen = function (id) {
      _ss(id);
      if (id === 'screen-kid' || id === 'screen-parent' || id === 'screen-admin') restoreSoon();
    };
  }
  // Role entry pages
  if (window.SEVENK_ENTRY === 'kid' || window.SEVENK_ENTRY === 'parent' || window.SEVENK_ENTRY === 'admin') {
    document.addEventListener('DOMContentLoaded', restoreSoon);
    setTimeout(restoreSoon, 800);
  }

  // ---- Spelling: real staggered QWERTY keyboard ----
  function buildOsk() {
    const host = document.getElementById('spelling-osk');
    if (!host || host.dataset.ready) return;
    // Physical keyboard shape: 3 letter rows + space bar row
    const rows = [
      { cls: 'spell-row-1', keys: 'QWERTYUIOP' },
      { cls: 'spell-row-2', keys: 'ASDFGHJKL' },
      { cls: 'spell-row-3', keys: 'ZXCVBNM' }
    ];
    let html = '<div class="spell-keyboard" role="group" aria-label="Spelling keyboard">';
    rows.forEach(function (row) {
      html += '<div class="spell-osk-row ' + row.cls + '">';
      html += row.keys.split('').map(function (L) {
        return '<button type="button" class="spell-key" data-k="' + L + '">' + L + '</button>';
      }).join('');
      html += '</div>';
    });
    html +=
      '<div class="spell-osk-row spell-row-space">' +
      '<button type="button" class="spell-key spell-key-wide" id="btn-spell-osk-back" data-act="back">⌫</button>' +
      '<button type="button" class="spell-key spell-key-space" id="btn-spell-osk-space" data-act="space">Space</button>' +
      '<button type="button" class="spell-key spell-key-wide" id="btn-spell-osk-clear" data-act="clear">Clear</button>' +
      '</div></div>';
    host.innerHTML = html;
    host.dataset.ready = '1';
    host.addEventListener('click', function (e) {
      const b = e.target.closest('.spell-key');
      if (!b) return;
      const input = document.getElementById('spelling-input');
      if (!input) return;
      const act = b.getAttribute('data-act');
      if (act === 'space') {
        input.value = (input.value || '') + ' ';
      } else if (act === 'back') {
        input.value = String(input.value || '').slice(0, -1);
      } else if (act === 'clear') {
        input.value = '';
      } else {
        input.value = (input.value || '') + String(b.getAttribute('data-k') || '').toLowerCase();
      }
      input.dispatchEvent(new Event('input', { bubbles: true }));
    });
  }
  document.getElementById('btn-spell-osk-space')?.addEventListener('click', function () {
    const input = document.getElementById('spelling-input');
    if (input) input.value += ' ';
  });
  document.getElementById('btn-spell-osk-back')?.addEventListener('click', function () {
    const input = document.getElementById('spelling-input');
    if (input) input.value = String(input.value || '').slice(0, -1);
  });
  document.getElementById('btn-spell-osk-clear')?.addEventListener('click', function () {
    const input = document.getElementById('spelling-input');
    if (input) input.value = '';
  });
  // Prefer on-screen keyboard; do not hard-blur (that broke Start/focus on some devices)
  const spellInput = document.getElementById('spelling-input');
  if (spellInput) {
    spellInput.setAttribute('readonly', 'readonly');
    spellInput.setAttribute('inputmode', 'none');
    spellInput.setAttribute('autocomplete', 'off');
  }
  // Start is handled by startSpellingSession (wired above). Keep OSK ready.
  document.getElementById('btn-spelling-start')?.addEventListener('click', function () {
    try { buildOsk(); } catch (_) {}
  });
  // Build OSK when spelling tab opens
  document.querySelectorAll('.books-subtab').forEach(function (btn) {
    btn.addEventListener('click', function () {
      if (btn.getAttribute('data-books-view') === 'spelling') setTimeout(buildOsk, 30);
    });
  });
  setTimeout(buildOsk, 500);

  // ---- Reader format toolbar ----
  function applyReaderFormat(cmd, value) {
    const root = document.getElementById('books-reader-page')
      || document.getElementById('g-reader-content')
      || document.getElementById('reader-content');
    if (!root) return;
    const sel = window.getSelection();
    if (!sel || sel.rangeCount === 0 || sel.isCollapsed) {
      if (typeof showAppDialog === 'function') {
        showAppDialog({ title: 'Select text', message: 'Highlight a sentence or paragraph first, then tap a format button.', type: 'info' });
      } else {
        alert('Select some text in the reader first.');
      }
      return;
    }
    try {
      if (cmd === 'hilite') {
        // wrap selection in mark
        const range = sel.getRangeAt(0);
        if (!root.contains(range.commonAncestorContainer)) return;
        const mark = document.createElement('mark');
        mark.className = 'reader-hl';
        mark.style.background = value || '#fef08a';
        try {
          range.surroundContents(mark);
        } catch (_) {
          const frag = range.extractContents();
          mark.appendChild(frag);
          range.insertNode(mark);
        }
        sel.removeAllRanges();
      } else if (cmd === 'bold') {
        document.execCommand('bold', false, null);
      } else if (cmd === 'underline') {
        document.execCommand('underline', false, null);
      } else if (cmd === 'clear') {
        document.execCommand('removeFormat', false, null);
        // also unwrap marks in selection
        const range = sel.getRangeAt(0);
        const marks = root.querySelectorAll('mark.reader-hl');
        marks.forEach(function (m) {
          if (range.intersectsNode(m)) {
            const parent = m.parentNode;
            while (m.firstChild) parent.insertBefore(m.firstChild, m);
            parent.removeChild(m);
          }
        });
      }
    } catch (e) {
      console.warn('reader format', e);
    }
  }
  document.getElementById('btn-reader-bold')?.addEventListener('click', function () { applyReaderFormat('bold'); });
  document.getElementById('btn-reader-underline')?.addEventListener('click', function () { applyReaderFormat('underline'); });
  document.getElementById('btn-reader-hl-yellow')?.addEventListener('click', function () { applyReaderFormat('hilite', '#fef08a'); });
  document.getElementById('btn-reader-hl-green')?.addEventListener('click', function () { applyReaderFormat('hilite', '#bbf7d0'); });
  document.getElementById('btn-reader-hl-pink')?.addEventListener('click', function () { applyReaderFormat('hilite', '#fbcfe8'); });
  document.getElementById('btn-reader-hl-blue')?.addEventListener('click', function () { applyReaderFormat('hilite', '#bfdbfe'); });
  document.getElementById('btn-reader-hl-custom')?.addEventListener('click', function () {
    const c = document.getElementById('reader-hl-color')?.value || '#fde047';
    applyReaderFormat('hilite', c);
  });
  document.getElementById('btn-reader-clear-format')?.addEventListener('click', function () { applyReaderFormat('clear'); });

  console.log('7k UX upgrade active: last panel, spelling OSK/Start, reader format, games accordion');
})();


(function parentLiveSyncHook() {
  function refreshParentIfNeeded() {
    try {
      if (!DB.currentUser || DB.currentUser.role !== 'parent') return;
      if (typeof syncFamilyFromServer === 'function') {
        syncFamilyFromServer().then(function () {
          try { if (typeof renderParentDashboard === 'function') renderParentDashboard(); } catch (_) {}
          try { if (typeof renderParentWritings === 'function') renderParentWritings(); } catch (_) {}
          try { if (typeof renderFamilyTree === 'function') renderFamilyTree(); } catch (_) {}
        });
      }
    } catch (_) {}
  }
  window.addEventListener('sevenk-wifi-data', function (ev) {
    const d = ev && ev.detail;
    if (d && (d.type === 'family' || d.type === 'writing' || d.type === 'activity')) refreshParentIfNeeded();
  });
  // Socket family:sync from host
  function bindSock(sock) {
    if (!sock || sock._7kFamilyBound) return;
    sock._7kFamilyBound = true;
    sock.on('family:sync', function () { refreshParentIfNeeded(); });
    sock.on('activity:invite', function () { refreshParentIfNeeded(); });
  }
  setInterval(function () {
    bindSock(window._wifiSocket || window._arenaSocket);
  }, 2000);
})();


document.getElementById('btn-spelling-leave-comp')?.addEventListener('click', function () {
  if (typeof window._7kLeaveCompetition === 'function') window._7kLeaveCompetition();
});
document.getElementById('btn-chess-leave-comp')?.addEventListener('click', function () {
  if (typeof window._7kLeaveCompetition === 'function') window._7kLeaveCompetition();
});
document.getElementById('btn-scrabble-leave-comp')?.addEventListener('click', function () {
  if (typeof window._7kLeaveCompetition === 'function') window._7kLeaveCompetition();
});


(function duoSocketBridge() {
  function onRespond(payload) {
    try {
      if (!payload || !payload.accept || !payload.session) return;
      const me = String((window.DB && DB.currentUser && DB.currentUser.id) || '');
      const s = payload.session;
      const ids = (s.playerIds || []).map(String);
      if (me && (ids.indexOf(me) >= 0 || String(s.hostId) === me || String(s.guestId) === me)) {
        if (typeof window._7kStartDuoFromAccept === 'function') {
          window._7kStartDuoFromAccept(s);
        }
      }
    } catch (e) { console.warn('activity:respond', e); }
  }
  function onSession(payload) {
    try {
      const s = payload && payload.session;
      if (!s) return;
      const me = String((window.DB && DB.currentUser && DB.currentUser.id) || '');
      const ids = (s.playerIds || []).map(String);
      if (!me || (ids.indexOf(me) < 0 && String(s.hostId) !== me && String(s.guestId) !== me)) return;
      window._7kDuoSession = s;
      if (s.status === 'countdown') {
        if (typeof window._7kStartDuoFromAccept === 'function') window._7kStartDuoFromAccept(s);
      } else if (s.status === 'active' || s.status === 'playing') {
        if (typeof window._7kStartDuoFromAccept === 'function') window._7kStartDuoFromAccept(s);
      }
    } catch (e) { console.warn('activity:session', e); }
  }
  function bind(sock) {
    if (!sock || sock._7kDuoBridge) return;
    sock._7kDuoBridge = true;
    sock.on('activity:respond', onRespond);
    sock.on('activity:session', onSession);
  }
  setInterval(function () {
    bind(window._wifiSocket || window._arenaSocket);
  }, 1000);
  // Inviter: poll session faster for 35s after any invite send
  window._7kWatchInviteSession = function () {
    let n = 0;
    const t = setInterval(function () {
      n++;
      try {
        if (typeof pollSession === 'function') pollSession();
      } catch (_) {
        // pollSession may be scoped — hit API directly
        const token = localStorage.getItem('sevenk_jwt');
        if (!token) return;
        fetch('/api/activity-session', { headers: { Authorization: 'Bearer ' + token }, cache: 'no-store' })
          .then(function (r) { return r.json(); })
          .then(function (data) {
            if (data && data.session && typeof window._7kStartDuoFromAccept === 'function') {
              window._7kStartDuoFromAccept(data.session);
            }
          }).catch(function () {});
      }
      if (n >= 40) clearInterval(t);
    }, 800);
  };
})();
