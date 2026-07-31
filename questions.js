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
    // --- PREDICT OUTPUT ---
    { category: "Predict Output", title: "What does this print?", code: `int[] a = {1, 2, 3};\nSystem.out.println(a[0]);`, options: ["1", "2", "3", "0"], correctIndex: 0, explanation: "Array indexes start at 0.", difficulty: "Easy" },
    { category: "Predict Output", title: "What is printed here?", code: `int[] a = new int[3];\nSystem.out.println(a[1]);`, options: ["0", "1", "null", "Error"], correctIndex: 0, explanation: "Integer arrays are initialized with 0 by default.", difficulty: "Easy" },
    { category: "Predict Output", title: "What is the output?", code: `int[] a = {5, 10, 15, 20};\nSystem.out.println(a.length);`, options: ["3", "4", "5", "20"], correctIndex: 1, explanation: ".length returns the total number of elements, which is 4.", difficulty: "Easy" },
    { category: "Predict Output", title: "Analyze the output:", code: `int[] a = {2, 4, 6};\na[1] = 8;\nSystem.out.println(a[1]);`, options: ["2", "4", "6", "8"], correctIndex: 3, explanation: "The element at index 1 (which was 4) is updated to 8.", difficulty: "Easy" },
    { category: "Predict Output", title: "What will this output?", code: `int[] a = {1, 2, 3};\nSystem.out.println(a[2] + a[0]);`, options: ["3", "4", "5", "Error"], correctIndex: 1, explanation: "a[2] is 3. a[0] is 1. 3 + 1 = 4.", difficulty: "Easy" },
    { category: "Predict Output", title: "What happens when this runs?", code: `int[] a = {10, 20};\nSystem.out.println(a[3]);`, options: ["10", "20", "0", "ArrayIndexOutOfBoundsException"], correctIndex: 3, explanation: "The array only goes up to index 1. Accessing index 3 crashes the program.", difficulty: "Easy" },
    { category: "Predict Output", title: "What is the output?", code: `int[] a = {7, 8, 9};\nSystem.out.println(a[a.length - 1]);`, options: ["7", "8", "9", "Error"], correctIndex: 2, explanation: "a.length is 3. a[3-1] is a[2], which is 9 (the last element).", difficulty: "Intermediate" },
    { category: "Predict Output", title: "What is the result?", code: `int[] a = new int[]{9, 8, 7};\nSystem.out.println(a[1]);`, options: ["9", "8", "7", "0"], correctIndex: 1, explanation: "This is valid initialization syntax. The element at index 1 is 8.", difficulty: "Intermediate" },

    // --- DEBUG CHALLENGE ---
    { category: "Debug Challenge", title: "Find the syntax error.", code: `int[] arr = (1, 2, 3);`, options: ["Missing semicolon", "Use curly braces {} instead of ()", "int[] should be int", "No error"], correctIndex: 1, explanation: "Array initialization requires curly braces {}.", correctedCode: `int[] arr = {1, 2, 3};`, difficulty: "Easy" },
    { category: "Debug Challenge", title: "Why won't this compile?", code: `int[] arr = new int[];`, options: ["Missing array size", "Missing semicolon", "Invalid keyword 'new'", "Nothing is wrong"], correctIndex: 0, explanation: "When creating an array with 'new', you must specify its size inside the brackets.", correctedCode: `int[] arr = new int[5];`, difficulty: "Easy" },
    { category: "Debug Challenge", title: "Why does this crash?", code: `int[] arr = {1, 2};\nSystem.out.println(arr[2]);`, options: ["arr[2] is null", "Index 2 does not exist", "Syntax error", "It works fine"], correctIndex: 1, explanation: "Length is 2, so max index is 1. Index 2 is out of bounds.", difficulty: "Easy" },
    { category: "Debug Challenge", title: "Identify the compilation error.", code: `int[] arr = {1.5, 2.0};`, options: ["Decimals require the 'double' type", "Missing 'new' keyword", "Array is too small", "No error"], correctIndex: 0, explanation: "You cannot store decimal values (doubles/floats) in an integer array.", difficulty: "Easy" },
    { category: "Debug Challenge", title: "Why does this fail at runtime?", code: `int[] arr = new int[-5];`, options: ["Missing {}", "Cannot have negative array size", "Too small", "No error"], correctIndex: 1, explanation: "Array sizes must be zero or a positive integer. Negative numbers throw an Exception.", difficulty: "Intermediate" },
    { category: "Debug Challenge", title: "Find the bug.", code: `int[] arr = {5, 5};\narr.length = 3;`, options: ["Length should be 2", "Cannot assign a value to .length", "Missing semicolon", "No error"], correctIndex: 1, explanation: "The .length property in Java is 'final'. You cannot change it manually.", difficulty: "Intermediate" },
    { category: "Debug Challenge", title: "What is wrong here?", code: `int arr = {1, 2, 3};`, options: ["Missing brackets []", "Too many numbers", "Needs 'new' keyword", "No error"], correctIndex: 0, explanation: "To declare an array, you must include the [] brackets next to the type or variable name.", correctedCode: `int[] arr = {1, 2, 3};`, difficulty: "Easy" },
    { category: "Debug Challenge", title: "Why does this crash?", code: `int[] a = {1, 2};\nint sum = a[0] + a[1] + a[2];`, options: ["Cannot sum array elements", "a[2] causes OutOfBounds", "sum is not initialized", "Missing semicolon"], correctIndex: 1, explanation: "a[2] does not exist in an array of size 2.", difficulty: "Easy" },

    // --- LOGIC PUZZLE ---
    { category: "Logic Puzzle", title: "What does a[0] hold after this executes?", code: `int[] a = {1, 2};\nint temp = a[0];\na[0] = a[1];\na[1] = temp;`, options: ["1", "2", "3", "0"], correctIndex: 1, explanation: "This logic swaps the two elements. a[0] becomes 2, and a[1] becomes 1.", difficulty: "Intermediate" },
    { category: "Logic Puzzle", title: "What is the final value of sum?", code: `int[] a = {1, 2, 3};\nint sum = 0;\nfor(int i=0; i<a.length; i++) {\n  sum += a[i];\n}`, options: ["3", "5", "6", "0"], correctIndex: 2, explanation: "The loop adds all elements together: 1 + 2 + 3 = 6.", difficulty: "Easy" },
    { category: "Logic Puzzle", title: "What is the final value of 'prod'?", code: `int[] a = {2, 3, 4};\nint prod = 1;\nfor(int i=0; i<a.length; i++) {\n  prod *= a[i];\n}`, options: ["9", "12", "24", "0"], correctIndex: 2, explanation: "The loop multiplies all elements: 2 * 3 * 4 = 24.", difficulty: "Intermediate" },
    { category: "Logic Puzzle", title: "Evaluate this array math:", code: `int[] a = {10, 20, 30};\nSystem.out.println(a[ a[0] / 10 ]);`, options: ["10", "20", "30", "Error"], correctIndex: 1, explanation: "a[0] is 10. 10 / 10 is 1. So it evaluates to a[1], which is 20.", difficulty: "Intermediate" },
    { category: "Logic Puzzle", title: "What does this print?", code: `int[] a = {5, 10, 15, 20};\nSystem.out.println(a[a.length - 2]);`, options: ["10", "15", "20", "5"], correctIndex: 1, explanation: "a.length is 4. 4 - 2 = 2. a[2] is 15.", difficulty: "Intermediate" },
    { category: "Logic Puzzle", title: "How many times will 'Even' print?", code: `int[] a = {1, 2, 3, 4};\nfor(int i=0; i<a.length; i++) {\n  if(a[i] % 2 == 0) System.out.println("Even");\n}`, options: ["1", "2", "3", "4"], correctIndex: 1, explanation: "Only 2 and 4 are even, so the condition is met twice.", difficulty: "Intermediate" },
    { category: "Logic Puzzle", title: "What order is printed?", code: `int[] a = {1, 2, 3};\nfor(int i = a.length - 1; i >= 0; i--) {\n  System.out.print(a[i]);\n}`, options: ["123", "321", "210", "Error"], correctIndex: 1, explanation: "The loop starts at the last index and goes backwards, printing the array in reverse.", difficulty: "Intermediate" },
    { category: "Logic Puzzle", title: "What is stored in 'count'?", code: `int[] a = {0, 0, 1, 0};\nint count = 0;\nfor(int i=0; i<a.length; i++) {\n  if(a[i] == 0) count++;\n}`, options: ["1", "2", "3", "4"], correctIndex: 2, explanation: "The loop counts how many elements are equal to 0. There are 3.", difficulty: "Easy" },

    // --- RAPID FIRE ---
    { category: "Rapid Fire", title: "What is the index of the first element in a Java array?", code: ``, options: ["1", "-1", "0", "Depends on size"], correctIndex: 2, explanation: "Java arrays are zero-indexed, meaning the first element is always at index 0.", difficulty: "Easy" },
    { category: "Rapid Fire", title: "What is the default value of elements in a new int[] array?", code: ``, options: ["null", "0", "1", "undefined"], correctIndex: 1, explanation: "Numeric arrays in Java are filled with 0s by default.", difficulty: "Easy" },
    { category: "Rapid Fire", title: "Which property gets the size of an array?", code: ``, options: ["size()", "length()", "length", "size"], correctIndex: 2, explanation: "Arrays use the .length property (without parentheses).", difficulty: "Easy" },
    { category: "Rapid Fire", title: "Can you change the size of an array after creating it?", code: ``, options: ["Yes", "No", "Only if empty", "Yes, with resize()"], correctIndex: 1, explanation: "Java arrays have a fixed size. To change size, you must create a new array.", difficulty: "Easy" },
    { category: "Rapid Fire", title: "Can an int[] array hold a String?", code: ``, options: ["Yes", "No", "Only if it is short", "Only if cast to String"], correctIndex: 1, explanation: "Arrays are strongly typed. An int array can only hold integers.", difficulty: "Easy" },
    { category: "Rapid Fire", title: "Which is the standard way to declare an integer array?", code: ``, options: ["int array[];", "int[] array;", "array int[];", "int array();"], correctIndex: 1, explanation: "While 'int array[]' works, 'int[] array' is the standard Java convention.", difficulty: "Easy" },
    { category: "Rapid Fire", title: "Are array elements stored next to each other in memory?", code: ``, options: ["Yes, contiguously", "No, scattered", "Only in small arrays", "Depends on OS"], correctIndex: 0, explanation: "Arrays allocate a single contiguous block of memory for all elements.", difficulty: "Easy" },
    { category: "Rapid Fire", title: "What is the highest valid index for an array of size 10?", code: ``, options: ["10", "11", "9", "8"], correctIndex: 2, explanation: "Since indexes start at 0, an array of size 10 goes from index 0 to 9.", difficulty: "Easy" },

    // --- CODING CHALLENGE ---
    { category: "Coding Challenge", title: "Create an empty integer array of size 10.", code: `// Write the code to declare and initialize \n// an int array named 'arr' of size 10.`, options: ["Ready to reveal solution", "I don't know", "Skip", "Show Hint"], correctIndex: 0, explanation: "Use the 'new' keyword followed by the type and size in brackets.", correctedCode: `int[] arr = new int[10];`, difficulty: "Easy" },
    { category: "Coding Challenge", title: "Assign 5 to the very last element.", code: `// You have an array 'arr' of unknown length.\n// Safely assign the value 5 to its last element.`, options: ["Ready to reveal solution", "I don't know", "Skip", "Show Hint"], correctIndex: 0, explanation: "The last element is always at index (length - 1).", correctedCode: `arr[arr.length - 1] = 5;`, difficulty: "Intermediate" },
    { category: "Coding Challenge", title: "Check if an array is empty.", code: `// You have an array 'arr'.\n// Write an 'if' condition to check if it contains no elements.`, options: ["Ready to reveal solution", "I don't know", "Skip", "Show Hint"], correctIndex: 0, explanation: "An array is empty if its length property is exactly 0.", correctedCode: `if (arr.length == 0) {\n    System.out.println("Empty!");\n}`, difficulty: "Easy" },
    { category: "Coding Challenge", title: "Double the first element.", code: `// You have an array 'arr' with at least 1 element.\n// Multiply its first element by 2 and store it back.`, options: ["Ready to reveal solution", "I don't know", "Skip", "Show Hint"], correctIndex: 0, explanation: "Access index 0, multiply it, and reassign it.", correctedCode: `arr[0] = arr[0] * 2;\n// OR\narr[0] *= 2;`, difficulty: "Easy" },
    { category: "Coding Challenge", title: "Write a loop to print all elements.", code: `// 'arr' is an integer array.\n// Write a standard for-loop to print every element.`, options: ["Ready to reveal solution", "I don't know", "Skip", "Show Hint"], correctIndex: 0, explanation: "Start at 0, end before arr.length.", correctedCode: `for (int i = 0; i < arr.length; i++) {\n    System.out.println(arr[i]);\n}`, difficulty: "Intermediate" },
    { category: "Coding Challenge", title: "Sum the first and last elements.", code: `// You have an array 'arr'.\n// Create an int 'sum' adding the first and last items.`, options: ["Ready to reveal solution", "I don't know", "Skip", "Show Hint"], correctIndex: 0, explanation: "First element is at index 0, last is at length-1.", correctedCode: `int sum = arr[0] + arr[arr.length - 1];`, difficulty: "Intermediate" },
    { category: "Coding Challenge", title: "Find the minimum element in an array.", code: `// Create a variable 'min' holding the smallest number in 'arr'.`, options: ["Ready to reveal solution", "I don't know", "Skip", "Show Hint"], correctIndex: 0, explanation: "Start by assuming the first item is the smallest, then compare with the rest.", correctedCode: `int min = arr[0];\nfor (int i = 1; i < arr.length; i++) {\n    if (arr[i] < min) {\n        min = arr[i];\n    }\n}`, difficulty: "Intermediate" },
    { category: "Coding Challenge", title: "Copy the first element of 'A' into 'B'.", code: `// You have two arrays: 'A' and 'B'.\n// Put the first item of A into the first slot of B.`, options: ["Ready to reveal solution", "I don't know", "Skip", "Show Hint"], correctIndex: 0, explanation: "Simply assign the value from one array index to the other.", correctedCode: `B[0] = A[0];`, difficulty: "Easy" },

    // --- BONUS ROUND ---
    { category: "Bonus Round", title: "What is the default value of elements in a boolean array?", code: ``, options: ["true", "false", "null", "0"], correctIndex: 1, explanation: "Uninitialized boolean arrays default to false in Java.", difficulty: "Easy" },
    { category: "Bonus Round", title: "Is an array considered an Object in Java?", code: ``, options: ["Yes", "No", "Only String arrays", "Only 2D arrays"], correctIndex: 0, explanation: "Yes, in Java, arrays are dynamically created objects.", difficulty: "Intermediate" },
    { category: "Bonus Round", title: "Which loop iterates through all elements without using an index counter?", code: ``, options: ["for loop", "while loop", "do-while", "for-each (enhanced for)"], correctIndex: 3, explanation: "The enhanced for-each loop simplifies array traversal automatically.", difficulty: "Easy" },
    { category: "Bonus Round", title: "What package contains the utility class 'Arrays' for quick sorting and searching?", code: ``, options: ["java.lang", "java.math", "java.util", "java.io"], correctIndex: 2, explanation: "The java.util.Arrays class contains many powerful static methods for arrays.", difficulty: "Intermediate" },
    { category: "Bonus Round", title: "How do you quickly sort an array named 'arr'?", code: ``, options: ["arr.sort()", "Collections.sort(arr)", "Arrays.sort(arr)", "sort(arr)"], correctIndex: 2, explanation: "You use the static sort method from the Arrays utility class.", difficulty: "Intermediate" },
    { category: "Bonus Round", title: "How do you declare a 2D array (a matrix) in Java?", code: ``, options: ["int[] array;", "int[][] array;", "int array[2];", "int array[,]"], correctIndex: 1, explanation: "Java uses double brackets [][] for 2D arrays.", difficulty: "Easy" },
    { category: "Bonus Round", title: "Can a Java array be created with a size of 0?", code: ``, options: ["Yes", "No", "Only if it is a String array", "Causes Compilation Error"], correctIndex: 0, explanation: "Yes, int[] a = new int[0]; is perfectly valid and creates an empty array object.", difficulty: "Intermediate" },
    { category: "Bonus Round", title: "What is the main difference between an Array and an ArrayList?", code: ``, options: ["Arrays hold only text", "Arrays have a fixed size, ArrayLists can grow", "ArrayLists are faster", "There is no difference"], correctIndex: 1, explanation: "Arrays cannot change size once created, while ArrayLists dynamically resize.", difficulty: "Intermediate" },

    // --- RISK ROUND ---
    { category: "Risk Round", title: "What happens here?", code: `int[] a;\nSystem.out.println(a[0]);`, options: ["Prints 0", "Prints null", "Compilation Error", "Runtime Exception"], correctIndex: 2, explanation: "The array 'a' is declared but never initialized. Java won't compile this.", difficulty: "Intermediate" },
    { category: "Risk Round", title: "Which syntax is correct to get the size of 'arr'?", code: ``, options: ["arr.length()", "arr.size()", "arr.length", "arr.getSize()"], correctIndex: 2, explanation: "Arrays use the variable .length, unlike Strings which use the method .length().", difficulty: "Intermediate" },
    { category: "Risk Round", title: "What is the default value for an array of Objects (like String[])?", code: ``, options: ["Empty string \"\"", "0", "false", "null"], correctIndex: 3, explanation: "All object arrays default to null until instantiated.", difficulty: "Intermediate" },
    { category: "Risk Round", title: "Will this print 'true'?", code: `int[] a = {1, 2};\nint[] b = {1, 2};\nSystem.out.println(a == b);`, options: ["Yes", "No", "Compilation Error", "Depends on compiler"], correctIndex: 1, explanation: "The == operator compares memory references. Since they are two different objects, it is false.", difficulty: "Intermediate" },
    { category: "Risk Round", title: "What happens when you run this?", code: `int[] a = new int[0];\na[0] = 1;`, options: ["a becomes {1}", "Compilation Error", "ArrayIndexOutOfBoundsException", "Ignores the assignment"], correctIndex: 2, explanation: "The array has size 0, meaning it has no valid indexes. Trying to access index 0 crashes.", difficulty: "Intermediate" },
    { category: "Risk Round", title: "Can you use negative indexes in Java like in Python (e.g., arr[-1])?", code: ``, options: ["Yes, gets last element", "Yes, gets first element", "No, throws Exception", "Only in String arrays"], correctIndex: 2, explanation: "Java does not support negative indexing. It will throw an OutOfBounds exception.", difficulty: "Intermediate" },
    { category: "Risk Round", title: "Find the syntax error.", code: `int[] a = int[5];`, options: ["Should be int a[]", "Missing the 'new' keyword", "Missing semicolon", "No error"], correctIndex: 1, explanation: "You must use the 'new' keyword to allocate memory: new int[5];", difficulty: "Intermediate" },
    { category: "Risk Round", title: "Can you store a single character ('A') in an int[] array?", code: `int[] a = new int[1];\na[0] = 'A';`, options: ["Yes, stores ASCII value", "No, Compilation Error", "No, Runtime Exception", "Yes, stores as String"], correctIndex: 0, explanation: "Yes! Java will implicitly cast the char to its integer ASCII equivalent (65).", difficulty: "Intermediate" }
];

// Helper to shuffle questions
function shuffleArray(array) {
    for (let i = array.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [array[i], array[j]] = [array[j], array[i]];
    }
}

// Prepare question pools by category (EXACTLY 5 QUESTIONS PER CATEGORY)
const questionPool = {};
categories.forEach(cat => {
    let catQuestions = questionsDB.filter(q => q.category === cat.name);
    shuffleArray(catQuestions);
    // Slice exactly 5 questions per category
    questionPool[cat.name] = catQuestions.slice(0, 5);
});
