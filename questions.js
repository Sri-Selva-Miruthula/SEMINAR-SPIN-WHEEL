const luckySpinEvents = [
    { type: "DOUBLE_POINTS", title: "Double Points", desc: "Your next correct answer will earn you double points!" },
    { type: "CHOOSE_CATEGORY", title: "Choose Category", desc: "You get to choose any category for your question!" },
    { type: "SKIP_QUESTION", title: "Skip Question", desc: "You can skip the current question without penalty!" },
    { type: "INSTANT_BONUS", title: "Instant Bonus 30", desc: "Congratulations! You instantly get 30 points!" }
];

const categories = [
    { name: "Predict Output", color: "#FF6B6B" },
    { name: "Debug Challenge", color: "#4ECDC4" },
    { name: "Logic Puzzle", color: "#45B7D1" },
    { name: "Rapid Fire", color: "#96CEB4" },
    { name: "Coding Challenge", color: "#FFEEAD" },
    { name: "Bonus Round", color: "#D4A5A5" },
    { name: "Lucky Spin", color: "#9B59B6" },
    { name: "Risk Round", color: "#34495E" }
];

const questionsDB = [
    // Predict Output
    {
        category: "Predict Output",
        title: "What is the output of this code?",
        code: `int[] arr = {1, 2, 3};\nSystem.out.println(arr[0]);`,
        options: ["1", "2", "3", "0"],
        correctIndex: 0,
        explanation: "In Java, array indexes start at 0. So, arr[0] refers to the first element, which is 1.",
        difficulty: "Easy"
    },
    {
        category: "Predict Output",
        title: "What is printed here?",
        code: `int[] arr = new int[5];\nSystem.out.println(arr.length);`,
        options: ["4", "5", "6", "0"],
        correctIndex: 1,
        explanation: "The .length property of an array returns the total number of elements it can hold, which is 5 here.",
        difficulty: "Easy"
    },
    {
        category: "Predict Output",
        title: "What will this print?",
        code: `int[] arr = {10, 20, 30};\nSystem.out.println(arr[2]);`,
        options: ["10", "20", "30", "Error"],
        correctIndex: 2,
        explanation: "Index 0 is 10, Index 1 is 20, and Index 2 is 30.",
        difficulty: "Easy"
    },
    
    // Debug Challenge
    {
        category: "Debug Challenge",
        title: "Find the syntax error in this array declaration.",
        code: `int[] arr = (1, 2, 3);`,
        options: ["Missing semicolon", "Use curly braces {} instead of parentheses ()", "int[] should be int", "No error"],
        correctIndex: 1,
        explanation: "In Java, you must use curly braces {} to initialize an array with values.",
        correctedCode: `int[] arr = {1, 2, 3};`,
        difficulty: "Easy"
    },
    {
        category: "Debug Challenge",
        title: "Why does this code crash when running?",
        code: `int[] arr = {10, 20};\nSystem.out.println(arr[2]);`,
        options: ["arr[2] is null", "Index 2 does not exist (OutOfBounds)", "Syntax error", "It works fine"],
        correctIndex: 1,
        explanation: "The array has a length of 2 (indexes 0 and 1). Trying to access index 2 causes an ArrayIndexOutOfBoundsException.",
        correctedCode: `int[] arr = {10, 20};\nSystem.out.println(arr[1]); // Safely access index 1`,
        difficulty: "Easy"
    },
    
    // Logic Puzzle
    {
        category: "Logic Puzzle",
        title: "What is the value of arr[1] after this code executes?",
        code: `int[] arr = {5, 10, 15};\narr[1] = arr[0] + arr[2];`,
        options: ["10", "15", "20", "5"],
        correctIndex: 2,
        explanation: "arr[0] is 5 and arr[2] is 15. Adding them together gives 20, which is then stored in arr[1].",
        difficulty: "Medium"
    },
    
    // Rapid Fire
    {
        category: "Rapid Fire",
        title: "What is the index of the first element in a Java array?",
        code: ``,
        options: ["1", "-1", "0", "Depends on size"],
        correctIndex: 2,
        explanation: "Java arrays are zero-indexed, meaning the first element is always at index 0.",
        difficulty: "Easy"
    },
    {
        category: "Rapid Fire",
        title: "How do you correctly declare an integer array in Java?",
        code: ``,
        options: ["int array[];", "int[] array;", "Both A and B", "array int[] = new;"],
        correctIndex: 2,
        explanation: "In Java, both 'int array[]' and 'int[] array' are valid syntax, though 'int[] array' is standard.",
        difficulty: "Easy"
    },
    
    // Coding Challenge
    {
        category: "Coding Challenge",
        title: "Assign the value 10 to the first element.",
        code: `// You have an array named 'arr'.\n// Write code to assign 10 to the very first element.`,
        options: ["Ready to reveal solution", "I don't know", "Skip", "Show Hint"],
        correctIndex: 0,
        explanation: "You access the first element using index 0 and use the assignment operator '='.",
        correctedCode: `arr[0] = 10;`,
        difficulty: "Medium"
    },
    
    // Bonus Round
    {
        category: "Bonus Round",
        title: "Which loop is designed to easily iterate through all elements of an array without using an index counter?",
        code: ``,
        options: ["for loop", "while loop", "do-while loop", "for-each (enhanced for) loop"],
        correctIndex: 3,
        explanation: "The enhanced for loop (for-each) simplifies iterating over arrays by automatically going through every element without needing an index variable.",
        difficulty: "Medium"
    },
    
    // Risk Round
    {
        category: "Risk Round",
        title: "Can you store a boolean value (like true or false) inside an int[] array?",
        code: `int[] nums = new int[5];\n// Can we put 'true' inside this array?`,
        options: ["Yes", "No", "Only if it is true", "Only if the array is empty"],
        correctIndex: 1,
        explanation: "No. Java is strongly typed. An int[] array can only hold integer values, not booleans.",
        difficulty: "Easy"
    }
];

// Helper to shuffle questions
function shuffleArray(array) {
    for (let i = array.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [array[i], array[j]] = [array[j], array[i]];
    }
}

// Prepare question pools by category
const questionPool = {};
categories.forEach(cat => {
    questionPool[cat.name] = questionsDB.filter(q => q.category === cat.name);
    shuffleArray(questionPool[cat.name]);
});
