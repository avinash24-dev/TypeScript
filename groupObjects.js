const users = [
  { name: "A", city: "Mumbai" },
  { name: "B", city: "Pune" },
  { name: "C", city: "Mumbai" },
  { name: "D", city: "Pune" },
];

// 1. Using reduce()
const grouped = users.reduce((acc, user) => {
  acc[user.city] = acc[user.city] || [];
  acc[user.city].push(user);
  return acc;
}, {});

console.log(grouped);

// 2. Using Object.groupBy() (ES2024)
// const grouped = Object.groupBy(users, user => user.city);

// console.log(grouped);
