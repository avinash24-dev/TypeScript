// ============================================
// ARRAY DESTRUCTURING
// ============================================

console.log("======== ARRAY DESTRUCTURING ========\n");

// 1. SIMPLE ARRAY DESTRUCTURING
console.log("--- Simple Array Destructuring ---");
const colors = ["red", "green", "blue"];
const [firstColor, secondColor, thirdColor] = colors;

console.log(`First Color: ${firstColor}`);
console.log(`Second Color: ${secondColor}`);
console.log(`Third Color: ${thirdColor}\n`);

// 2. SKIPPING ELEMENTS
console.log("--- Skipping Elements ---");
const fruits = ["apple", "banana", "orange", "mango"];
const [fruit1, , fruit3] = fruits;

console.log(`Fruit 1: ${fruit1}`);
console.log(`Fruit 3: ${fruit3} (skipped banana)\n`);

// 3. REST OPERATOR IN ARRAYS
console.log("--- Rest Operator ---");
const numbers = [10, 20, 30, 40, 50];
const [first, second, ...rest] = numbers;

console.log(`First: ${first}`);
console.log(`Second: ${second}`);
console.log(`Rest: ${rest}\n`);

// 4. DEFAULT VALUES IN ARRAYS
console.log("--- Default Values ---");
const items = ["laptop", "tablet"];
const [item1, item2 = "mouse", item3 = "keyboard"] = items;

console.log(`Item 1: ${item1}`);
console.log(`Item 2: ${item2}`);
console.log(`Item 3: ${item3}\n`);

// 5. SWAPPING VALUES
console.log("--- Swapping Values ---");
let a = 5;
let b = 10;
console.log(`Before: a = ${a}, b = ${b}`);

[a, b] = [b, a];
console.log(`After: a = ${a}, b = ${b}\n`);

// ============================================
// OBJECT DESTRUCTURING
// ============================================

console.log("======== OBJECT DESTRUCTURING ========\n");

// 1. SIMPLE OBJECT DESTRUCTURING
console.log("--- Simple Object Destructuring ---");
const person = {
    personName: "Alice",
    age: 30,
    city: "New York"
};

const { personName, age, city } = person;

console.log(`Name: ${personName}`);
console.log(`Age: ${age}`);
console.log(`City: ${city}\n`);

// 2. RENAMING PROPERTIES
console.log("--- Renaming Properties ---");
const user = {
    fullName: "Bob Smith",
    email: "bob@example.com",
    status: "active"
};

const { fullName: userName, email: userEmail } = user;

console.log(`User Name: ${userName}`);
console.log(`User Email: ${userEmail}\n`);

// 3. DEFAULT VALUES IN OBJECTS
console.log("--- Default Values ---");
const car = {
    brand: "Toyota",
    color: "red"
};

const { brand, color, year = 2020, price = 25000 } = car;

console.log(`Brand: ${brand}`);
console.log(`Color: ${color}`);
console.log(`Year: ${year}`);
console.log(`Price: $${price}\n`);

// 4. REST PROPERTIES
console.log("--- Rest Properties ---");
const student = {
    id: 101,
    studentName: "Charlie",
    subject: "Math",
    grade: "A"
};

const { id, studentName, ...otherDetails } = student;

console.log(`ID: ${id}`);
console.log(`Name: ${studentName}`);
console.log(`Other Details:`, otherDetails, "\n");

// ============================================
// COMPLEX DESTRUCTURING
// ============================================

console.log("======== COMPLEX DESTRUCTURING ========\n");

// 1. NESTED OBJECT DESTRUCTURING
console.log("--- Nested Object Destructuring ---");
const employee = {
    empId: 1001,
    personalInfo: {
        firstName: "Diana",
        lastName: "Prince",
        address: {
            street: "123 Main St",
            city: "Gotham",
            zip: "12345"
        }
    },
    department: "Engineering"
};

const {
    empId,
    personalInfo: {
        firstName,
        lastName,
        address: { street, city: empCity, zip }
    },
    department
} = employee;

console.log(`Employee ID: ${empId}`);
console.log(`Name: ${firstName} ${lastName}`);
console.log(`Address: ${street}, ${empCity} ${zip}`);
console.log(`Department: ${department}\n`);

// 2. NESTED ARRAY WITH OBJECTS
console.log("--- Nested Array with Objects ---");
const products = [
    { id: 1, name: "Laptop", price: 1000 },
    { id: 2, name: "Phone", price: 500 },
    { id: 3, name: "Tablet", price: 300 }
];

const [{ id: pid1, name: pname1, price: pprice1 }, , { id: pid3, name: pname3 }] = products;

console.log(`Product 1: ${pname1} - $${pprice1}`);
console.log(`Product 3: ${pname3}\n`);

// 3. MIXED ARRAY AND OBJECT DESTRUCTURING
console.log("--- Mixed Array and Object ---");
const order = {
    orderId: "ORD123",
    items: ["Keyboard", "Mouse", "Monitor"],
    customer: {
        custName: "Eve",
        email: "eve@example.com"
    }
};

const {
    orderId,
    items: [orderItem1, orderItem2],
    customer: { custName, email }
} = order;

console.log(`Order ID: ${orderId}`);
console.log(`First Item: ${orderItem1}, Second Item: ${orderItem2}`);
console.log(`Customer: ${custName} (${email})\n`);

// 4. FUNCTION PARAMETERS - OBJECT DESTRUCTURING
console.log("--- Function with Object Destructuring ---");
function displayUser({ personName: displayName, age: displayAge, occupation = "Not specified" }) {
    console.log(`Name: ${displayName}`);
    console.log(`Age: ${displayAge}`);
    console.log(`Occupation: ${occupation}`);
}

displayUser({ personName: "Frank", age: 28, occupation: "Developer" });
console.log("");

// 5. FUNCTION PARAMETERS - ARRAY DESTRUCTURING
console.log("--- Function with Array Destructuring ---");
function calculateSum([num1, num2, ...rest]) {
    const total = num1 + num2 + rest.reduce((sum, n) => sum + n, 0);
    console.log(`Numbers: ${num1}, ${num2}, ${rest.join(", ")}`);
    console.log(`Total Sum: ${total}`);
}

calculateSum([5, 10, 15, 20, 25]);
console.log("");

// ============================================
// REAL-TIME PRACTICAL EXAMPLE
// ============================================

console.log("======== REAL-TIME EXAMPLE: API Response Handler ========\n");

// Simulating API response
const apiResponse = {
    status: 200,
    data: {
        user: {
            id: 5001,
            username: "graceful",
            profile: {
                avatar: "avatar.jpg",
                bio: "Web Developer"
            }
        },
        posts: [
            { postId: 1, title: "First Post", likes: 100 },
            { postId: 2, title: "Second Post", likes: 250 }
        ],
        version: "1.0"
    }
};

// Extract complex nested data
const {
    status: apiStatus,
    data: {
        user: {
            id: userId,
            username: apiUsername,
            profile: { bio: userBio }
        },
        posts: [{ title: firstPostTitle, likes: firstPostLikes }],
        version: apiVersion
    }
} = apiResponse;

console.log(`API Status: ${apiStatus}`);
console.log(`User ID: ${userId}`);
console.log(`Username: ${apiUsername}`);
console.log(`Bio: ${userBio}`);
console.log(`First Post: "${firstPostTitle}" with ${firstPostLikes} likes`);
console.log(`API Version: ${apiVersion}\n`);
