const users = [
  { id: "u1", name: "Alice", role: "Admin" },
  { id: "u2", name: "Bob", role: "User" },
  { id: "u3", name: "Charlie", role: "Guest" },
];

const res = users.reduce((acc, curr) => {
  acc[curr.id] = curr;
  return acc;
}, {});

console.log(res);
