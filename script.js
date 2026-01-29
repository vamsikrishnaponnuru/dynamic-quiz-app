

// UI Elements
const startBtn = document.getElementById("startBtn");
const questionBox = document.getElementById("questionBox");
const questionText = document.getElementById("questionText");
const optionsDiv = document.getElementById("options");
const nextBtn = document.getElementById("nextBtn");
const timerEl = document.getElementById("timer");
const resultBox = document.getElementById("resultBox");
const scoreText = document.getElementById("scoreText");

const categorySelect = document.getElementById("category");
const difficultySelect = document.getElementById("difficulty");

const summaryText = document.getElementById("summaryText");
let pieChart, barChart;
const fsWarning = document.getElementById("fullscreenWarning");
const resumeFsBtn = document.getElementById("resumeFullscreen");
let violationCount = 0;
const MAX_VIOLATIONS = 3;




// Question Bank
const questions = [
    {
  category: "technical",
  difficulty: "easy",
  question: "Which language is used to structure web pages?",
  options: ["CSS", "HTML", "Python", "Java"],
  answer: 1
},
{
  category: "technical",
  difficulty: "easy",
  question: "What does CPU stand for?",
  options: ["Central Process Unit", "Central Processing Unit", "Computer Personal Unit", "Control Program Unit"],
  answer: 1
},
{
  category: "technical",
  difficulty: "easy",
  question: "Which of these is an input device?",
  options: ["Monitor", "Printer", "Keyboard", "Speaker"],
  answer: 2
},
{
  category: "technical",
  difficulty: "easy",
  question: "Which symbol is used for comments in JavaScript?",
  options: ["<!-- -->", "//", "#", "**"],
  answer: 1
},
{
  category: "technical",
  difficulty: "easy",
  question: "Which data type stores true or false?",
  options: ["String", "Number", "Boolean", "Object"],
  answer: 2
},
{
  category: "technical",
  difficulty: "easy",
  question: "Which company developed Java?",
  options: ["Microsoft", "Apple", "Sun Microsystems", "Google"],
  answer: 2
},
{
  category: "technical",
  difficulty: "easy",
  question: "What does RAM stand for?",
  options: ["Read Access Memory", "Random Access Memory", "Run Access Memory", "Real Access Memory"],
  answer: 1
},
{
  category: "technical",
  difficulty: "easy",
  question: "Which of these is a web browser?",
  options: ["Linux", "Windows", "Chrome", "Oracle"],
  answer: 2
},
{
  category: "technical",
  difficulty: "easy",
  question: "Which language runs in the browser?",
  options: ["Java", "C", "Python", "JavaScript"],
  answer: 3
},
{
  category: "technical",
  difficulty: "easy",
  question: "What is used to style HTML pages?",
  options: ["HTML", "CSS", "SQL", "PHP"],
  answer: 1
},
{
  category: "technical",
  difficulty: "medium",
  question: "What does SQL stand for?",
  options: ["Structured Query Language", "Simple Query Logic", "Sequential Query Language", "Standard Query List"],
  answer: 0
},
{
  category: "technical",
  difficulty: "medium",
  question: "Which data structure follows FIFO?",
  options: ["Stack", "Queue", "Tree", "Graph"],
  answer: 1
},
{
  category: "technical",
  difficulty: "medium",
  question: "Which HTTP method is used to fetch data?",
  options: ["POST", "PUT", "GET", "DELETE"],
  answer: 2
},
{
  category: "technical",
  difficulty: "medium",
  question: "Which keyword declares a constant in JavaScript?",
  options: ["var", "let", "const", "static"],
  answer: 2
},
{
  category: "technical",
  difficulty: "medium",
  question: "What is the default port for HTTP?",
  options: ["21", "80", "443", "8080"],
  answer: 1
},
{
  category: "technical",
  difficulty: "medium",
  question: "Which testing ensures new changes don’t break existing features?",
  options: ["Unit", "Smoke", "Regression", "System"],
  answer: 2
},
{
  category: "technical",
  difficulty: "medium",
  question: "Which OS is open-source?",
  options: ["Windows", "macOS", "Linux", "iOS"],
  answer: 2
},
{
  category: "technical",
  difficulty: "medium",
  question: "Which protocol is used for secure web browsing?",
  options: ["HTTP", "FTP", "SMTP", "HTTPS"],
  answer: 3
},
{
  category: "technical",
  difficulty: "medium",
  question: "Which data structure uses LIFO?",
  options: ["Queue", "Stack", "Array", "Linked List"],
  answer: 1
},
{
  category: "technical",
  difficulty: "medium",
  question: "What does API stand for?",
  options: ["Application Program Interface", "Application Programming Interface", "Advanced Program Interaction", "Applied Protocol Interface"],
  answer: 1
},
{
  category: "technical",
  difficulty: "hard",
  question: "What is the time complexity of binary search?",
  options: ["O(n)", "O(log n)", "O(n log n)", "O(1)"],
  answer: 1
},
{
  category: "technical",
  difficulty: "hard",
  question: "Which normal form removes transitive dependency?",
  options: ["1NF", "2NF", "3NF", "BCNF"],
  answer: 2
},
{
  category: "technical",
  difficulty: "hard",
  question: "Which testing is performed without executing code?",
  options: ["Dynamic", "Regression", "Static", "System"],
  answer: 2
},
{
  category: "technical",
  difficulty: "hard",
  question: "Which sorting algorithm has best average-case complexity?",
  options: ["Bubble", "Insertion", "Merge", "Selection"],
  answer: 2
},
{
  category: "technical",
  difficulty: "hard",
  question: "What does ACID stand for in DBMS?",
  options: ["Atomicity, Consistency, Isolation, Durability", "Accuracy, Clarity, Integrity, Durability", "Access, Control, Integrity, Data", "Atomicity, Control, Isolation, Dependency"],
  answer: 0
},
{
  category: "technical",
  difficulty: "hard",
  question: "Which protocol resolves IP to MAC address?",
  options: ["DNS", "ARP", "RARP", "ICMP"],
  answer: 1
},
{
  category: "technical",
  difficulty: "hard",
  question: "Which JVM memory area stores class metadata?",
  options: ["Heap", "Stack", "Method Area", "PC Register"],
  answer: 2
},
{
  category: "technical",
  difficulty: "hard",
  question: "Which concurrency problem occurs when two threads wait indefinitely?",
  options: ["Starvation", "Deadlock", "Race Condition", "Livelock"],
  answer: 1
},
{
  category: "technical",
  difficulty: "hard",
  question: "Which design pattern ensures only one instance exists?",
  options: ["Factory", "Observer", "Singleton", "Decorator"],
  answer: 2
},
{
  category: "technical",
  difficulty: "hard",
  question: "Which HTTP status code means ‘Unauthorized’?",
  options: ["401", "403", "404", "500"],
  answer: 0
},
{
  category: "aptitude",
  difficulty: "easy",
  question: "What is 20% of 150?",
  options: ["20", "25", "30", "35"],
  answer: 2
},
{
  category: "aptitude",
  difficulty: "easy",
  question: "If a pen costs ₹10, how much will 5 pens cost?",
  options: ["₹30", "₹40", "₹50", "₹60"],
  answer: 2
},
{
  category: "aptitude",
  difficulty: "easy",
  question: "What is the simple interest on ₹1000 at 10% per year for 1 year?",
  options: ["₹50", "₹100", "₹150", "₹200"],
  answer: 1
},
{
  category: "aptitude",
  difficulty: "easy",
  question: "What is the average of 10 and 20?",
  options: ["10", "15", "20", "25"],
  answer: 1
},
{
  category: "aptitude",
  difficulty: "easy",
  question: "A train covers 60 km in 2 hours. What is its speed?",
  options: ["20 km/h", "30 km/h", "40 km/h", "50 km/h"],
  answer: 1
},
{
  category: "aptitude",
  difficulty: "easy",
  question: "What is 15% of 200?",
  options: ["20", "25", "30", "35"],
  answer: 2
},
{
  category: "aptitude",
  difficulty: "easy",
  question: "If 12 oranges cost ₹60, what is the cost of 1 orange?",
  options: ["₹3", "₹4", "₹5", "₹6"],
  answer: 2
},
{
  category: "aptitude",
  difficulty: "easy",
  question: "What is the square of 9?",
  options: ["18", "27", "72", "81"],
  answer: 3
},
{
  category: "aptitude",
  difficulty: "easy",
  question: "What is the value of 2³?",
  options: ["6", "8", "9", "16"],
  answer: 1
},
{
  category: "aptitude",
  difficulty: "easy",
  question: "If today is Monday, what day will it be after 3 days?",
  options: ["Tuesday", "Wednesday", "Thursday", "Friday"],
  answer: 2
},
{
  category: "aptitude",
  difficulty: "medium",
  question: "If the ratio of boys to girls in a class is 3:2 and there are 30 students, how many boys are there?",
  options: ["12", "15", "18", "20"],
  answer: 2
},
{
  category: "aptitude",
  difficulty: "medium",
  question: "A man buys an article for ₹800 and sells it for ₹920. What is the profit percentage?",
  options: ["10%", "12%", "15%", "20%"],
  answer: 2
},
{
  category: "aptitude",
  difficulty: "medium",
  question: "If 5 workers take 12 days to complete a job, how many days will 10 workers take?",
  options: ["12", "10", "6", "5"],
  answer: 2
},
{
  category: "aptitude",
  difficulty: "medium",
  question: "What is the compound interest on ₹1000 at 10% per annum for 2 years?",
  options: ["₹200", "₹210", "₹220", "₹230"],
  answer: 1
},
{
  category: "aptitude",
  difficulty: "medium",
  question: "A train 150 m long passes a pole in 15 seconds. What is its speed?",
  options: ["30 km/h", "36 km/h", "40 km/h", "45 km/h"],
  answer: 1
},
{
  category: "aptitude",
  difficulty: "medium",
  question: "The average of 5 numbers is 18. What is their total?",
  options: ["80", "85", "90", "95"],
  answer: 2
},
{
  category: "aptitude",
  difficulty: "medium",
  question: "If x = 5, what is the value of x² + 2x?",
  options: ["25", "30", "35", "40"],
  answer: 2
},
{
  category: "aptitude",
  difficulty: "medium",
  question: "A shopkeeper gives 10% discount on a marked price of ₹500. What is the selling price?",
  options: ["₹450", "₹460", "₹470", "₹480"],
  answer: 0
},
{
  category: "aptitude",
  difficulty: "medium",
  question: "If the perimeter of a square is 40 cm, what is its area?",
  options: ["100", "144", "121", "64"],
  answer: 0
},
{
  category: "aptitude",
  difficulty: "medium",
  question: "Two numbers are in the ratio 4:5 and their sum is 81. What is the smaller number?",
  options: ["36", "40", "45", "48"],
  answer: 0
},
{
  category: "aptitude",
  difficulty: "hard",
  question: "The average age of 8 persons is 20 years. If one person aged 30 leaves, what is the new average age?",
  options: ["18.5", "19", "19.5", "20"],
  answer: 2
},
{
  category: "aptitude",
  difficulty: "hard",
  question: "If A can do a work in 10 days and B in 15 days, in how many days will they complete it together?",
  options: ["5", "6", "7", "8"],
  answer: 1
},
{
  category: "aptitude",
  difficulty: "hard",
  question: "A sum becomes ₹1331 in 3 years at compound interest. What was the original sum at 10%?",
  options: ["₹1000", "₹1100", "₹1200", "₹900"],
  answer: 0
},
{
  category: "aptitude",
  difficulty: "hard",
  question: "The ratio of the present ages of A and B is 5:7. After 6 years, the ratio becomes 3:4. What is A’s present age?",
  options: ["15", "20", "25", "30"],
  answer: 2
},
{
  category: "aptitude",
  difficulty: "hard",
  question: "If the cost price of 15 articles equals the selling price of 12 articles, what is the profit percentage?",
  options: ["20%", "25%", "30%", "35%"],
  answer: 1
},
{
  category: "aptitude",
  difficulty: "hard",
  question: "A boat travels 24 km upstream in 6 hours and 24 km downstream in 4 hours. What is the speed of the stream?",
  options: ["1 km/h", "2 km/h", "3 km/h", "4 km/h"],
  answer: 1
},
{
  category: "aptitude",
  difficulty: "hard",
  question: "The difference between simple and compound interest on ₹2000 for 2 years at 10% is?",
  options: ["₹20", "₹40", "₹60", "₹80"],
  answer: 0
},
{
  category: "aptitude",
  difficulty: "hard",
  question: "A sum of money doubles itself in 5 years at simple interest. What is the rate of interest?",
  options: ["10%", "15%", "20%", "25%"],
  answer: 2
},
{
  category: "aptitude",
  difficulty: "hard",
  question: "If the price of an item increases by 25%, by what percentage must consumption be reduced to keep expenditure constant?",
  options: ["20%", "25%", "30%", "40%"],
  answer: 0
},
{
  category: "aptitude",
  difficulty: "hard",
  question: "The average of first 10 natural numbers is?",
  options: ["5", "5.5", "6", "6.5"],
  answer: 1
},
{
  category: "english",
  difficulty: "easy",
  question: "Choose the correct synonym of 'Happy'",
  options: ["Sad", "Angry", "Joyful", "Tired"],
  answer: 2
},
{
  category: "english",
  difficulty: "easy",
  question: "Choose the correct antonym of 'Big'",
  options: ["Large", "Huge", "Small", "Wide"],
  answer: 2
},
{
  category: "english",
  difficulty: "easy",
  question: "Which word is a noun?",
  options: ["Run", "Beautiful", "Happiness", "Quickly"],
  answer: 2
},
{
  category: "english",
  difficulty: "easy",
  question: "Fill in the blank: She ___ to school every day.",
  options: ["go", "goes", "going", "gone"],
  answer: 1
},
{
  category: "english",
  difficulty: "easy",
  question: "Choose the correctly spelled word",
  options: ["Recieve", "Receive", "Receeve", "Receve"],
  answer: 1
},
{
  category: "english",
  difficulty: "easy",
  question: "Identify the adjective",
  options: ["Quickly", "Run", "Blue", "Speak"],
  answer: 2
},
{
  category: "english",
  difficulty: "easy",
  question: "Choose the plural form of 'Child'",
  options: ["Childs", "Childes", "Children", "Childrens"],
  answer: 2
},
{
  category: "english",
  difficulty: "easy",
  question: "Which sentence is correct?",
  options: [
    "He are my friend",
    "He is my friend",
    "He am my friend",
    "He be my friend"
  ],
  answer: 1
},
{
  category: "english",
  difficulty: "easy",
  question: "Choose the correct article: ___ apple a day keeps the doctor away.",
  options: ["A", "An", "The", "No article"],
  answer: 1
},
{
  category: "english",
  difficulty: "easy",
  question: "What is the opposite of 'Early'?",
  options: ["Soon", "Late", "Fast", "Quick"],
  answer: 1
},
{
  category: "english",
  difficulty: "medium",
  question: "Identify the correct sentence",
  options: [
    "She don't like tea",
    "She doesn't like tea",
    "She didn't likes tea",
    "She don't likes tea"
  ],
  answer: 1
},
{
  category: "english",
  difficulty: "medium",
  question: "Choose the correct passive voice: 'He wrote a letter'",
  options: [
    "A letter is written by him",
    "A letter was written by him",
    "A letter has written by him",
    "A letter had wrote by him"
  ],
  answer: 1
},
{
  category: "english",
  difficulty: "medium",
  question: "Choose the correct meaning of 'Benevolent'",
  options: ["Kind", "Cruel", "Lazy", "Angry"],
  answer: 0
},
{
  category: "english",
  difficulty: "medium",
  question: "Choose the correct preposition: She is good ___ mathematics.",
  options: ["in", "on", "at", "with"],
  answer: 2
},
{
  category: "english",
  difficulty: "medium",
  question: "Identify the adverb in the sentence: She spoke softly.",
  options: ["She", "Spoke", "Softly", "Sentence"],
  answer: 2
},
{
  category: "english",
  difficulty: "medium",
  question: "Choose the correct indirect speech: He said, 'I am tired.'",
  options: [
    "He said that he is tired",
    "He said that he was tired",
    "He says that he was tired",
    "He said that I was tired"
  ],
  answer: 1
},
{
  category: "english",
  difficulty: "medium",
  question: "Choose the correct word: He is ___ than his brother.",
  options: ["tall", "taller", "tallest", "more tall"],
  answer: 1
},
{
  category: "english",
  difficulty: "medium",
  question: "Choose the correct spelling",
  options: ["Occured", "Occurred", "Ocurred", "Occurrd"],
  answer: 1
},
{
  category: "english",
  difficulty: "medium",
  question: "Identify the tense: She has completed the work.",
  options: [
    "Simple Past",
    "Present Continuous",
    "Present Perfect",
    "Past Perfect"
  ],
  answer: 2
},
{
  category: "english",
  difficulty: "medium",
  question: "Choose the correct conjunction: I was tired ___ I kept working.",
  options: ["because", "but", "so", "and"],
  answer: 1
},
{
  category: "english",
  difficulty: "hard",
  question: "Choose the sentence with correct subject-verb agreement",
  options: [
    "The list of items are on the table",
    "The list of items is on the table",
    "The list of item are on the table",
    "The list of item is on table"
  ],
  answer: 1
},
{
  category: "english",
  difficulty: "hard",
  question: "Choose the correct meaning of 'Ubiquitous'",
  options: ["Rare", "Everywhere", "Dangerous", "Temporary"],
  answer: 1
},
{
  category: "english",
  difficulty: "hard",
  question: "Identify the figure of speech: 'The wind whispered'",
  options: ["Simile", "Metaphor", "Personification", "Hyperbole"],
  answer: 2
},
{
  category: "english",
  difficulty: "hard",
  question: "Choose the correct sentence",
  options: [
    "Hardly had he arrived when the meeting started",
    "Hardly he had arrived when the meeting started",
    "Hardly had arrived he when the meeting started",
    "Hardly had he arrive when the meeting started"
  ],
  answer: 0
},
{
  category: "english",
  difficulty: "hard",
  question: "Choose the word closest in meaning to 'Obsolete'",
  options: ["Modern", "Outdated", "Useful", "Effective"],
  answer: 1
},
{
  category: "english",
  difficulty: "hard",
  question: "Identify the error: 'Neither of the answers are correct'",
  options: [
    "Neither",
    "of the",
    "answers are",
    "correct"
  ],
  answer: 2
},
{
  category: "english",
  difficulty: "hard",
  question: "Choose the correct form: No sooner ___ the bell rung than students left.",
  options: ["has", "had", "have", "was"],
  answer: 1
},
{
  category: "english",
  difficulty: "hard",
  question: "Choose the correct word: He is adept ___ solving problems.",
  options: ["in", "at", "on", "with"],
  answer: 1
},
{
  category: "english",
  difficulty: "hard",
  question: "Identify the type of clause: 'I know where he lives'",
  options: [
    "Noun clause",
    "Adjective clause",
    "Adverb clause",
    "Independent clause"
  ],
  answer: 0
},
{
  category: "english",
  difficulty: "hard",
  question: "Choose the correct sentence",
  options: [
    "Scarcely had she finished when the phone rang",
    "Scarcely she had finished when the phone rang",
    "Scarcely had finished she when the phone rang",
    "Scarcely had she finish when the phone rang"
  ],
  answer: 0
},
{
  category: "logical",
  difficulty: "easy",
  question: "Which number comes next: 2, 4, 6, 8, ?",
  options: ["9", "10", "12", "14"],
  answer: 1
},
{
  category: "logical",
  difficulty: "easy",
  question: "Find the odd one out",
  options: ["Apple", "Banana", "Carrot", "Mango"],
  answer: 2
},
{
  category: "logical",
  difficulty: "easy",
  question: "If CAT is coded as DBU, how is DOG coded?",
  options: ["EPH", "EOG", "DPH", "EPI"],
  answer: 0
},
{
  category: "logical",
  difficulty: "easy",
  question: "Which shape has 4 sides?",
  options: ["Triangle", "Circle", "Square", "Pentagon"],
  answer: 2
},
{
  category: "logical",
  difficulty: "easy",
  question: "Which day comes after Friday?",
  options: ["Thursday", "Saturday", "Sunday", "Monday"],
  answer: 1
},
{
  category: "logical",
  difficulty: "easy",
  question: "If 5 + 5 = 10, what is 10 + 10?",
  options: ["10", "15", "20", "25"],
  answer: 2
},
{
  category: "logical",
  difficulty: "easy",
  question: "Which word does not belong?",
  options: ["Red", "Blue", "Green", "Happy"],
  answer: 3
},
{
  category: "logical",
  difficulty: "easy",
  question: "How many hours are there in a day?",
  options: ["12", "18", "24", "36"],
  answer: 2
},
{
  category: "logical",
  difficulty: "easy",
  question: "Which comes first alphabetically?",
  options: ["Banana", "Apple", "Mango", "Orange"],
  answer: 1
},
{
  category: "logical",
  difficulty: "easy",
  question: "What comes next: A, B, C, ?",
  options: ["D", "E", "F", "G"],
  answer: 0
},
{
  category: "logical",
  difficulty: "medium",
  question: "Find the missing number: 3, 6, 9, ?, 15",
  options: ["10", "11", "12", "13"],
  answer: 2
},
{
  category: "logical",
  difficulty: "medium",
  question: "If all pens are books and all books are tables, then all pens are tables. This is an example of?",
  options: ["Induction", "Deduction", "Syllogism", "Analogy"],
  answer: 2
},
{
  category: "logical",
  difficulty: "medium",
  question: "Find the odd one out",
  options: ["Cube", "Sphere", "Circle", "Cylinder"],
  answer: 2
},
{
  category: "logical",
  difficulty: "medium",
  question: "If SOUTH is coded as 19-15-21-20-8, how is NORTH coded?",
  options: ["14-15-18-20-8", "14-15-18-20-7", "13-15-18-20-8", "14-15-18-19-8"],
  answer: 0
},
{
  category: "logical",
  difficulty: "medium",
  question: "Which number replaces ?: 1, 4, 9, 16, ?",
  options: ["20", "25", "30", "36"],
  answer: 1
},
{
  category: "logical",
  difficulty: "medium",
  question: "Statement: All dogs are animals. Conclusion: All animals are dogs.",
  options: ["True", "False", "Uncertain", "Both"],
  answer: 1
},
{
  category: "logical",
  difficulty: "medium",
  question: "Find the next term: AZ, BY, CX, ?",
  options: ["DW", "DX", "EW", "DY"],
  answer: 0
},
{
  category: "logical",
  difficulty: "medium",
  question: "If Monday is coded as 1, Tuesday as 2, what is Friday?",
  options: ["3", "4", "5", "6"],
  answer: 2
},
{
  category: "logical",
  difficulty: "medium",
  question: "Which word can be formed using letters of 'LISTEN'?",
  options: ["Silent", "Tinsel", "Enlist", "All of these"],
  answer: 3
},
{
  category: "logical",
  difficulty: "medium",
  question: "If A > B and B > C, which is smallest?",
  options: ["A", "B", "C", "Cannot determine"],
  answer: 2
},
{
  category: "logical",
  difficulty: "hard",
  question: "If in a certain code, MONKEY is written as XDJMNL, how is TIGER written?",
  options: ["SHFDQ", "SHFDS", "QHDFR", "UJGFS"],
  answer: 0
},
{
  category: "logical",
  difficulty: "hard",
  question: "Find the missing letter: A, D, I, P, ?",
  options: ["X", "Y", "Z", "W"],
  answer: 0
},
{
  category: "logical",
  difficulty: "hard",
  question: "Five persons A, B, C, D, E sit in a row. A is left of B but right of C. D is right of B. Who sits in the middle?",
  options: ["A", "B", "C", "D"],
  answer: 0
},
{
  category: "logical",
  difficulty: "hard",
  question: "If the mirror of CLOCK is shown, how will it appear?",
  options: ["KCOLC", "CKLOC", "KCLOC", "CLOKC"],
  answer: 2
},
{
  category: "logical",
  difficulty: "hard",
  question: "Which number does not belong: 2, 3, 5, 7, 11, 14",
  options: ["3", "7", "11", "14"],
  answer: 3
},
{
  category: "logical",
  difficulty: "hard",
  question: "If 1 = 3, 2 = 6, 3 = 11, then 4 = ?",
  options: ["15", "18", "20", "24"],
  answer: 0
},
{
  category: "logical",
  difficulty: "hard",
  question: "Find the odd pair",
  options: ["(3,9)", "(4,16)", "(5,25)", "(6,30)"],
  answer: 3
},
{
  category: "logical",
  difficulty: "hard",
  question: "If today is Wednesday, what day will it be after 61 days?",
  options: ["Friday", "Saturday", "Sunday", "Monday"],
  answer: 1
},
{
  category: "logical",
  difficulty: "hard",
  question: "Which diagram represents the relationship: Doctors, Surgeons, Men?",
  options: ["All separate", "Surgeons inside Doctors, Doctors inside Men", "Men inside Doctors", "Doctors inside Surgeons"],
  answer: 1
},
{
  category: "logical",
  difficulty: "hard",
  question: "Which number completes the series: 1, 2, 6, 24, ?",
  options: ["60", "120", "240", "720"],
  answer: 1
},
{
  category: "general",
  difficulty: "easy",
  question: "What is the capital of India?",
  options: ["Mumbai", "Delhi", "Chennai", "Kolkata"],
  answer: 1
},
{
  category: "general",
  difficulty: "easy",
  question: "How many continents are there?",
  options: ["5", "6", "7", "8"],
  answer: 2
},
{
  category: "general",
  difficulty: "easy",
  question: "Which planet is closest to the Sun?",
  options: ["Earth", "Venus", "Mercury", "Mars"],
  answer: 2
},
{
  category: "general",
  difficulty: "easy",
  question: "Which animal is known as the Ship of the Desert?",
  options: ["Horse", "Camel", "Elephant", "Donkey"],
  answer: 1
},
{
  category: "general",
  difficulty: "easy",
  question: "Which festival is known as the Festival of Lights?",
  options: ["Holi", "Diwali", "Eid", "Christmas"],
  answer: 1
},
{
  category: "general",
  difficulty: "easy",
  question: "What is the national flower of India?",
  options: ["Rose", "Lotus", "Lily", "Sunflower"],
  answer: 1
},
{
  category: "general",
  difficulty: "easy",
  question: "Which ocean is the largest?",
  options: ["Indian", "Atlantic", "Pacific", "Arctic"],
  answer: 2
},
{
  category: "general",
  difficulty: "easy",
  question: "Who is known as the Father of the Nation in India?",
  options: ["Jawaharlal Nehru", "Subhash Chandra Bose", "Mahatma Gandhi", "B. R. Ambedkar"],
  answer: 2
},
{
  category: "general",
  difficulty: "easy",
  question: "Which gas do plants absorb from the atmosphere?",
  options: ["Oxygen", "Carbon Dioxide", "Nitrogen", "Hydrogen"],
  answer: 1
},
{
  category: "general",
  difficulty: "easy",
  question: "How many days are there in a leap year?",
  options: ["365", "366", "364", "367"],
  answer: 1
},
{
  category: "general",
  difficulty: "medium",
  question: "Who invented the telephone?",
  options: ["Thomas Edison", "Alexander Graham Bell", "Nikola Tesla", "James Watt"],
  answer: 1
},
{
  category: "general",
  difficulty: "medium",
  question: "Which country gifted the Statue of Liberty to the USA?",
  options: ["Germany", "France", "Italy", "Spain"],
  answer: 1
},
{
  category: "general",
  difficulty: "medium",
  question: "Which vitamin is produced when the human body is exposed to sunlight?",
  options: ["Vitamin A", "Vitamin B", "Vitamin C", "Vitamin D"],
  answer: 3
},
{
  category: "general",
  difficulty: "medium",
  question: "Which Indian river is the longest?",
  options: ["Yamuna", "Ganga", "Godavari", "Krishna"],
  answer: 2
},
{
  category: "general",
  difficulty: "medium",
  question: "Who wrote 'Romeo and Juliet'?",
  options: ["Charles Dickens", "William Shakespeare", "Jane Austen", "Mark Twain"],
  answer: 1
},
{
  category: "general",
  difficulty: "medium",
  question: "Which country has the largest population?",
  options: ["USA", "China", "India", "Russia"],
  answer: 2
},
{
  category: "general",
  difficulty: "medium",
  question: "Which instrument measures earthquakes?",
  options: ["Barometer", "Thermometer", "Seismograph", "Hygrometer"],
  answer: 2
},
{
  category: "general",
  difficulty: "medium",
  question: "Which metal is liquid at room temperature?",
  options: ["Iron", "Mercury", "Aluminium", "Zinc"],
  answer: 1
},
{
  category: "general",
  difficulty: "medium",
  question: "Who was the first man to walk on the Moon?",
  options: ["Buzz Aldrin", "Yuri Gagarin", "Neil Armstrong", "Michael Collins"],
  answer: 2
},
{
  category: "general",
  difficulty: "medium",
  question: "Which continent is known as the Dark Continent?",
  options: ["Asia", "Africa", "Europe", "Australia"],
  answer: 1
},
{
  category: "general",
  difficulty: "hard",
  question: "Which treaty ended World War I?",
  options: ["Treaty of Paris", "Treaty of Versailles", "Treaty of Vienna", "Treaty of London"],
  answer: 1
},
{
  category: "general",
  difficulty: "hard",
  question: "What is the SI unit of electric resistance?",
  options: ["Volt", "Ampere", "Ohm", "Watt"],
  answer: 2
},
{
  category: "general",
  difficulty: "hard",
  question: "Who discovered penicillin?",
  options: ["Marie Curie", "Alexander Fleming", "Louis Pasteur", "Gregor Mendel"],
  answer: 1
},
{
  category: "general",
  difficulty: "hard",
  question: "Which Indian state has the longest coastline?",
  options: ["Tamil Nadu", "Andhra Pradesh", "Kerala", "Gujarat"],
  answer: 3
},
{
  category: "general",
  difficulty: "hard",
  question: "Which blood group is known as the universal donor?",
  options: ["A", "B", "AB", "O"],
  answer: 3
},
{
  category: "general",
  difficulty: "hard",
  question: "Who wrote the book 'Arthashastra'?",
  options: ["Kalidasa", "Chanakya", "Valmiki", "Tulsidas"],
  answer: 1
},
{
  category: "general",
  difficulty: "hard",
  question: "Which country has the most number of time zones?",
  options: ["USA", "Russia", "France", "China"],
  answer: 2
},
{
  category: "general",
  difficulty: "hard",
  question: "What is the hardest natural substance?",
  options: ["Gold", "Iron", "Diamond", "Platinum"],
  answer: 2
},
{
  category: "general",
  difficulty: "hard",
  question: "Which Indian freedom fighter founded the Ghadar Party?",
  options: ["Bhagat Singh", "Lala Lajpat Rai", "Sukhdev", "Lala Hardayal"],
  answer: 3
},
{
  category: "general",
  difficulty: "hard",
  question: "Which gas is used in welding?",
  options: ["Nitrogen", "Oxygen", "Acetylene", "Hydrogen"],
  answer: 2
},
{
  category: "current",
  difficulty: "easy",
  question: "Who is the Prime Minister of India (2024)?",
  options: ["Rahul Gandhi", "Narendra Modi", "Amit Shah", "Arvind Kejriwal"],
  answer: 1
},
{
  category: "current",
  difficulty: "easy",
  question: "Which country hosted the G20 Summit in 2023?",
  options: ["USA", "India", "Japan", "Germany"],
  answer: 1
},
{
  category: "current",
  difficulty: "easy",
  question: "Which space agency launched Chandrayaan-3?",
  options: ["NASA", "ESA", "ISRO", "CNSA"],
  answer: 2
},
{
  category: "current",
  difficulty: "easy",
  question: "Which sport is associated with the IPL?",
  options: ["Football", "Cricket", "Hockey", "Badminton"],
  answer: 1
},
{
  category: "current",
  difficulty: "easy",
  question: "Which Indian city hosted the 2023 Cricket World Cup final?",
  options: ["Mumbai", "Delhi", "Ahmedabad", "Chennai"],
  answer: 2
},
{
  category: "current",
  difficulty: "easy",
  question: "Which Indian mission successfully landed near the Moon’s south pole?",
  options: ["Chandrayaan-1", "Chandrayaan-2", "Chandrayaan-3", "Mangalyaan"],
  answer: 2
},
{
  category: "current",
  difficulty: "easy",
  question: "Which country won the ICC Cricket World Cup 2023?",
  options: ["India", "Australia", "England", "New Zealand"],
  answer: 1
},
{
  category: "current",
  difficulty: "easy",
  question: "What does UPI stand for?",
  options: ["Unified Payment Interface", "Universal Payment India", "United Payment Index", "User Payment Interface"],
  answer: 0
},
{
  category: "current",
  difficulty: "easy",
  question: "Which Indian state launched the 'One Nation One Ration Card' scheme?",
  options: ["Kerala", "Tamil Nadu", "Central Government", "Punjab"],
  answer: 2
},
{
  category: "current",
  difficulty: "easy",
  question: "Which company launched ChatGPT?",
  options: ["Google", "Microsoft", "OpenAI", "Meta"],
  answer: 2
},
{
  category: "current",
  difficulty: "medium",
  question: "India became the world’s ___ largest economy in 2023.",
  options: ["3rd", "4th", "5th", "6th"],
  answer: 2
},
{
  category: "current",
  difficulty: "medium",
  question: "Which country joined BRICS in 2024?",
  options: ["Saudi Arabia", "Argentina", "Italy", "Spain"],
  answer: 0
},
{
  category: "current",
  difficulty: "medium",
  question: "Which Indian state launched the 'Gruha Jyothi' scheme?",
  options: ["Telangana", "Karnataka", "Kerala", "Tamil Nadu"],
  answer: 1
},
{
  category: "current",
  difficulty: "medium",
  question: "Which Indian city became the first 100% solar-powered city?",
  options: ["Indore", "Diu", "Surat", "Bhopal"],
  answer: 1
},
{
  category: "current",
  difficulty: "medium",
  question: "Who is the current Chief Justice of India (2024)?",
  options: ["D. Y. Chandrachud", "N. V. Ramana", "Ranjan Gogoi", "U. U. Lalit"],
  answer: 0
},
{
  category: "current",
  difficulty: "medium",
  question: "Which country launched the 'Artemis' Moon mission?",
  options: ["China", "Russia", "USA", "India"],
  answer: 2
},
{
  category: "current",
  difficulty: "medium",
  question: "What is India’s digital currency called?",
  options: ["Crypto INR", "e-INR", "Digital Rupee", "Both B and C"],
  answer: 3
},
{
  category: "current",
  difficulty: "medium",
  question: "Which organization publishes the World Happiness Report?",
  options: ["WHO", "UN", "IMF", "World Bank"],
  answer: 1
},
{
  category: "current",
  difficulty: "medium",
  question: "Which Indian company became the first to cross $200B market cap?",
  options: ["Infosys", "Reliance", "TCS", "HDFC"],
  answer: 2
},
{
  category: "current",
  difficulty: "medium",
  question: "Which Indian athlete won gold at the 2023 World Athletics Championships?",
  options: ["Neeraj Chopra", "Bajrang Punia", "P. V. Sindhu", "Mirabai Chanu"],
  answer: 0
},
{
  category: "current",
  difficulty: "hard",
  question: "Which country officially adopted Bitcoin as legal tender?",
  options: ["Venezuela", "El Salvador", "Argentina", "Brazil"],
  answer: 1
},
{
  category: "current",
  difficulty: "hard",
  question: "India’s first semiconductor manufacturing unit was announced in which state?",
  options: ["Gujarat", "Tamil Nadu", "Karnataka", "Odisha"],
  answer: 0
},
{
  category: "current",
  difficulty: "hard",
  question: "Which Indian city hosted the G20 Leaders’ Summit main event?",
  options: ["Mumbai", "New Delhi", "Bengaluru", "Hyderabad"],
  answer: 1
},
{
  category: "current",
  difficulty: "hard",
  question: "Which global index measures press freedom?",
  options: ["Human Freedom Index", "Democracy Index", "World Press Freedom Index", "Global Rights Index"],
  answer: 2
},
{
  category: "current",
  difficulty: "hard",
  question: "India signed a Free Trade Agreement with which country in 2022?",
  options: ["USA", "Australia", "Japan", "France"],
  answer: 1
},
{
  category: "current",
  difficulty: "hard",
  question: "Which Indian missile is an intercontinental ballistic missile?",
  options: ["Agni-V", "Prithvi", "BrahMos", "Akash"],
  answer: 0
},
{
  category: "current",
  difficulty: "hard",
  question: "Which organization regulates international civil aviation?",
  options: ["IATA", "ICAO", "FAA", "UNESCO"],
  answer: 1
},
{
  category: "current",
  difficulty: "hard",
  question: "Which Indian act introduced the Goods and Services Tax?",
  options: ["Finance Act", "GST Act 2017", "Tax Reform Act", "Constitutional Amendment"],
  answer: 3
},
{
  category: "current",
  difficulty: "hard",
  question: "Which country chaired the G20 before India?",
  options: ["Indonesia", "Italy", "Japan", "Brazil"],
  answer: 0
},
{
  category: "current",
  difficulty: "hard",
  question: "Which Indian bank launched the 'Digital Rupee' pilot?",
  options: ["SBI", "RBI", "ICICI", "HDFC"],
  answer: 1
},
{
  category: "fun",
  difficulty: "easy",
  question: "Which animal is known as the King of the Jungle?",
  options: ["Tiger", "Elephant", "Lion", "Bear"],
  answer: 2
},
{
  category: "fun",
  difficulty: "easy",
  question: "What color do you get by mixing red and blue?",
  options: ["Green", "Purple", "Orange", "Brown"],
  answer: 1
},
{
  category: "fun",
  difficulty: "easy",
  question: "How many legs does a spider have?",
  options: ["6", "8", "10", "12"],
  answer: 1
},
{
  category: "fun",
  difficulty: "easy",
  question: "Which cartoon character lives in a pineapple under the sea?",
  options: ["Mickey Mouse", "SpongeBob", "Tom", "Doraemon"],
  answer: 1
},
{
  category: "fun",
  difficulty: "easy",
  question: "Which fruit is yellow and curved?",
  options: ["Apple", "Banana", "Orange", "Grapes"],
  answer: 1
},
{
  category: "fun",
  difficulty: "easy",
  question: "How many days are there in a week?",
  options: ["5", "6", "7", "8"],
  answer: 2
},
{
  category: "fun",
  difficulty: "easy",
  question: "Which animal is famous for its black and white stripes?",
  options: ["Tiger", "Zebra", "Horse", "Cow"],
  answer: 1
},
{
  category: "fun",
  difficulty: "easy",
  question: "Which shape has no sides?",
  options: ["Triangle", "Square", "Circle", "Rectangle"],
  answer: 2
},
{
  category: "fun",
  difficulty: "easy",
  question: "Which holiday is celebrated on December 25?",
  options: ["Diwali", "Eid", "Christmas", "Holi"],
  answer: 2
},
{
  category: "fun",
  difficulty: "easy",
  question: "What do bees produce?",
  options: ["Milk", "Honey", "Butter", "Oil"],
  answer: 1
},
{
  category: "fun",
  difficulty: "medium",
  question: "Which planet is famous for its rings?",
  options: ["Mars", "Venus", "Saturn", "Jupiter"],
  answer: 2
},
{
  category: "fun",
  difficulty: "medium",
  question: "Which language has the most native speakers?",
  options: ["English", "Spanish", "Hindi", "Mandarin"],
  answer: 3
},
{
  category: "fun",
  difficulty: "medium",
  question: "Which movie features the character 'Jack Sparrow'?",
  options: ["Titanic", "Pirates of the Caribbean", "Avengers", "Harry Potter"],
  answer: 1
},
{
  category: "fun",
  difficulty: "medium",
  question: "What is the tallest animal in the world?",
  options: ["Elephant", "Giraffe", "Horse", "Camel"],
  answer: 1
},
{
  category: "fun",
  difficulty: "medium",
  question: "Which country invented pizza?",
  options: ["France", "USA", "Italy", "Spain"],
  answer: 2
},
{
  category: "fun",
  difficulty: "medium",
  question: "Which organ pumps blood in the human body?",
  options: ["Brain", "Lungs", "Heart", "Kidney"],
  answer: 2
},
{
  category: "fun",
  difficulty: "medium",
  question: "Which musical instrument has keys, pedals, and strings?",
  options: ["Guitar", "Piano", "Violin", "Drums"],
  answer: 1
},
{
  category: "fun",
  difficulty: "medium",
  question: "Which country gifted the Statue of Liberty to the USA?",
  options: ["Germany", "France", "UK", "Italy"],
  answer: 1
},
{
  category: "fun",
  difficulty: "medium",
  question: "Which animal can sleep standing up?",
  options: ["Dog", "Cow", "Horse", "Cat"],
  answer: 2
},
{
  category: "fun",
  difficulty: "medium",
  question: "Which month has exactly 28 days?",
  options: ["February", "All months", "June", "April"],
  answer: 1
},
{
  category: "fun",
  difficulty: "hard",
  question: "What is the only mammal capable of true flight?",
  options: ["Flying Squirrel", "Bat", "Owl", "Eagle"],
  answer: 1
},
{
  category: "fun",
  difficulty: "hard",
  question: "Which game popularized the term 'Battle Royale'?",
  options: ["PUBG", "Fortnite", "Apex Legends", "Minecraft"],
  answer: 0
},
{
  category: "fun",
  difficulty: "hard",
  question: "Which fictional language was created for Game of Thrones?",
  options: ["Elvish", "Dothraki", "Klingon", "Valyrian"],
  answer: 1
},
{
  category: "fun",
  difficulty: "hard",
  question: "What is the fear of heights called?",
  options: ["Claustrophobia", "Arachnophobia", "Acrophobia", "Hydrophobia"],
  answer: 2
},
{
  category: "fun",
  difficulty: "hard",
  question: "Which planet has the longest day?",
  options: ["Earth", "Mars", "Venus", "Mercury"],
  answer: 2
},
{
  category: "fun",
  difficulty: "hard",
  question: "Which board game features properties like Park Place?",
  options: ["Scrabble", "Chess", "Monopoly", "Clue"],
  answer: 2
},
{
  category: "fun",
  difficulty: "hard",
  question: "Which country consumes the most chocolate per capita?",
  options: ["USA", "Germany", "Switzerland", "Belgium"],
  answer: 2
},
{
  category: "fun",
  difficulty: "hard",
  question: "What is the longest river in the world?",
  options: ["Amazon", "Nile", "Yangtze", "Mississippi"],
  answer: 1
},
{
  category: "fun",
  difficulty: "hard",
  question: "Which movie won Best Picture at the 2020 Oscars?",
  options: ["1917", "Joker", "Parasite", "Ford v Ferrari"],
  answer: 2
},
{
  category: "fun",
  difficulty: "hard",
  question: "Which element has the chemical symbol 'Au'?",
  options: ["Silver", "Gold", "Copper", "Iron"],
  answer: 1
}


];



// State Variables
let filteredQuestions = [];
let currentQuestionIndex = 0;
let userAnswers = [];

//---------------------------------------------------------------------------//
let timer;
let timeLeft = 0;

// Time limits based on difficulty
const timeLimits = {
    easy: 20,
    medium: 15,
    hard: 10
};

//---------------------------------------------------------------------------//
startBtn.addEventListener("click", () => {
    enterFullScreen();

    const selectedCategory = categorySelect.value;
    const selectedDifficulty = difficultySelect.value;

    if (!selectedCategory || !selectedDifficulty) {
        alert("Please select category and difficulty");
        return;
    }

    filteredQuestions = questions
        .filter(q =>
            q.category === selectedCategory &&
            q.difficulty === selectedDifficulty)
        .slice(0, 10); // limit to 10 questions per quiz


    if (filteredQuestions.length === 0) {
        alert("No questions available for this selection");
        return;
    }

    currentQuestionIndex = 0;
    userAnswers = [];

    questionBox.style.display = "block";
    resultBox.style.display = "none";

    loadQuestion();
});

//-----------------------------------------------------------//

function loadQuestion() {
    const currentQuestion = filteredQuestions[currentQuestionIndex];

    questionText.textContent = currentQuestion.question;
    optionsDiv.innerHTML = "";

    currentQuestion.options.forEach((option, index) => {
        const label = document.createElement("label");
        const radio = document.createElement("input");

        radio.type = "radio";
        radio.name = "option";
        radio.value = index;

        label.appendChild(radio);
        label.appendChild(document.createTextNode(option));

        optionsDiv.appendChild(label);
    });

    nextBtn.textContent =
        currentQuestionIndex === filteredQuestions.length - 1
            ? "Submit"
            : "Next";
    startTimer();
}

//--------------------------------------------------------//
function startTimer() {
    clearInterval(timer);

    const difficulty = difficultySelect.value;
    timeLeft = timeLimits[difficulty] || 15;

    timerEl.textContent = `Time Left: ${timeLeft}s`;
    timerEl.style.color = "#198754"; // green

    timer = setInterval(() => {
        timeLeft--;

        timerEl.textContent = `Time Left: ${timeLeft}s`;

        // Color transitions
        if (timeLeft <= 5) {
            timerEl.style.color = "#dc3545"; // red
        } else if (timeLeft <= 10) {
            timerEl.style.color = "#ffc107"; // yellow
        }

        // Auto-submit on timeout
        if (timeLeft <= 0) {
            clearInterval(timer);
            autoSubmit();
        }
    }, 1000);
}

function enterFullScreen() {
    const elem = document.documentElement;

    if (elem.requestFullscreen) {
        elem.requestFullscreen();
    } else if (elem.webkitRequestFullscreen) { // Safari
        elem.webkitRequestFullscreen();
    } else if (elem.msRequestFullscreen) { // IE11
        elem.msRequestFullscreen();
    }
}
function handleViolation(reason) {
    violationCount++;
    clearInterval(timer);

    if (violationCount >= MAX_VIOLATIONS) {
        alert("❌ Multiple violations detected. Quiz will be submitted.");
        forceSubmitQuiz();
        return;
    }

    fsWarning.style.display = "flex";
    document.getElementById("violationText").innerHTML = `
        ⚠️ ${reason}<br>
        Violations: ${violationCount} / ${MAX_VIOLATIONS}
    `;
}

function forceSubmitQuiz() {
    clearInterval(timer);
    exitFullScreen();

    // Fill unanswered questions with -1
    while (userAnswers.length < filteredQuestions.length) {
        userAnswers.push(-1);
    }

    fsWarning.style.display = "none";
    showResult();
}


function exitFullScreen() {
    if (document.exitFullscreen) {
        document.exitFullscreen();
    } else if (document.webkitExitFullscreen) {
        document.webkitExitFullscreen();
    } else if (document.msExitFullscreen) {
        document.msExitFullscreen();
    }
}



function autoSubmit() {
    // If user did not select any option, push -1
    const selectedOption = document.querySelector('input[name="option"]:checked');

    if (selectedOption) {
        userAnswers.push(parseInt(selectedOption.value));
    } else {
        userAnswers.push(-1); // unanswered
    }

    currentQuestionIndex++;

    if (currentQuestionIndex < filteredQuestions.length) {
        loadQuestion();
    } else {
        showResult();
    }
}

//--------------------------------------------------------//

nextBtn.addEventListener("click", () => {
    clearInterval(timer);

    const selectedOption = document.querySelector('input[name="option"]:checked');

    if (!selectedOption) {
        alert("Please select an answer");
        startTimer(); // restart timer if blocked
        return;
    }

    userAnswers.push(parseInt(selectedOption.value));
    currentQuestionIndex++;

    if (currentQuestionIndex < filteredQuestions.length) {
        loadQuestion();
    } else {
        showResult();
    }
});



//-------------------------------------------------------------------//

function showResult() {
    clearInterval(timer);
    exitFullScreen();

    questionBox.style.display = "none";
    resultBox.style.display = "block";

    let correct = 0;
    let wrong = 0;
    let unanswered = 0;

    filteredQuestions.forEach((q, index) => {
        if (userAnswers[index] === -1) {
            unanswered++;
        } else if (q.answer === userAnswers[index]) {
            correct++;
        } else {
            wrong++;
        }
    });

    const total = filteredQuestions.length;
    const percentage = Math.round((correct / total) * 100);

    summaryText.innerHTML = `
        <strong>Total Questions:</strong> ${total}<br>
        <strong>Correct:</strong> ${correct}<br>
        <strong>Wrong:</strong> ${wrong}<br>
        <strong>Unanswered:</strong> ${unanswered}<br>
        <strong>Score:</strong> ${percentage}%
    `;

    renderPieChart(correct, wrong, unanswered);
    renderBarChart();
    
}

function renderPieChart(correct, wrong, unanswered) {
    const ctx = document.getElementById("resultPie");

    if (pieChart) pieChart.destroy();

    pieChart = new Chart(ctx, {
        type: "pie",
        data: {
            labels: ["Correct", "Wrong", "Unanswered"],
            datasets: [{
                data: [correct, wrong, unanswered],
                backgroundColor: ["#198754", "#dc3545", "#ffc107"]
            }]
        },
        options: {
            plugins: {
                legend: {
                    position: "bottom"
                }
            }
        }
    });
}

function renderBarChart() {
    const ctx = document.getElementById("resultBar");

    if (barChart) barChart.destroy();

    const labels = filteredQuestions.map((_, i) => `Q${i + 1}`);
    const data = userAnswers.map((ans, i) => {
        if (ans === -1) return 0;
        return ans === filteredQuestions[i].answer ? 1 : -1;
    });

    barChart = new Chart(ctx, {
        type: "bar",
        data: {
            labels: labels,
            datasets: [{
                label: "Performance (1 = Correct, -1 = Wrong, 0 = Unanswered)",
                data: data,
                backgroundColor: data.map(v =>
                    v === 1 ? "#198754" : v === -1 ? "#dc3545" : "#ffc107"
                )
            }]
        },
        options: {
            scales: {
                y: {
                    ticks: {
                        stepSize: 1,
                        callback: value => {
                            if (value === 1) return "Correct";
                            if (value === 0) return "Unanswered";
                            if (value === -1) return "Wrong";
                            return value;
                        }
                    },
                    min: -1,
                    max: 1
                }
            },
            plugins: {
                legend: { display: false }
            }
        }
    });
}


function restartQuiz() {
    exitFullScreen();
    
    // Stop timer
    clearInterval(timer);
    violationCount = 0;

    // Reset state
    currentQuestionIndex = 0;
    userAnswers = [];
    filteredQuestions = [];

    // Reset dropdowns
    categorySelect.value = "";
    difficultySelect.value = "";

    // Hide sections
    questionBox.style.display = "none";
    resultBox.style.display = "none";

    // Reset timer UI
    timerEl.textContent = "Time Left: 20s";
    timerEl.style.color = "#198754";

    // Destroy charts (important)
    if (pieChart) pieChart.destroy();
    if (barChart) barChart.destroy();
}

// document.addEventListener("fullscreenchange", () => {
//     if (!document.fullscreenElement && questionBox.style.display === "block") {
//         alert("⚠️ You exited full-screen. Please stay in exam mode.");
//         enterFullScreen();
//     }
// });

document.addEventListener("fullscreenchange", () => {
    if (!document.fullscreenElement && questionBox.style.display === "block") {
        handleViolation("Fullscreen exited");
    }
});


document.addEventListener("visibilitychange", () => {
    if (document.hidden && questionBox.style.display === "block") {
        handleViolation("Tab switch detected");
    }
});


resumeFsBtn.addEventListener("click", () => {
    fsWarning.style.display = "none";
    enterFullScreen();
    startTimer(); // resume timer safely
});



restartBtn.addEventListener("click", restartQuiz);

//-----------------------------------------------------------------//

