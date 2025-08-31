const fs = require("fs");

//ex1

// fs.writeFileSync("example.txt", "Hello20000");
// fs.appendFileSync("example.txt", "\nmore tex");
//const data = fs.readFileSync("example.txt", "utf8");

//ex2

const users = [
  {
    id: 1,
    firstName: "John",
    lastName: "Doe",
    email: "john.doe@example.com",
    age: 30,
  },
  {
    id: 2,
    firstName: "Jane",
    lastName: "Smith",
    email: "jane.smith@example.com",
    age: 25,
  },
  {
    id: 3,
    firstName: "Michael",
    lastName: "Brown",
    email: "michael.brown@example.com",
    age: 35,
  },
  {
    id: 4,
    firstName: "Emily",
    lastName: "Jones",
    email: "emily.jones@example.com",
    age: 28,
  },
  {
    id: 5,
    firstName: "David",
    lastName: "Taylor",
    email: "david.taylor@example.com",
    age: 40,
  },
  {
    id: 6,
    firstName: "Sarah",
    lastName: "Johnson",
    email: "sarah.johnson@example.com",
    age: 22,
  },
  {
    id: 7,
    firstName: "Daniel",
    lastName: "White",
    email: "daniel.white@example.com",
    age: 32,
  },
  {
    id: 8,
    firstName: "Olivia",
    lastName: "Lee",
    email: "olivia.lee@example.com",
    age: 27,
  },
  {
    id: 9,
    firstName: "James",
    lastName: "Wilson",
    email: "james.wilson@example.com",
    age: 38,
  },
  {
    id: 10,
    firstName: "Sophia",
    lastName: "Martinez",
    email: "sophia.martinez@example.com",
    age: 26,
  },
];

//יש ליצור 10 קבצים
//ל10 הקבצים הללו יש לקרוא בשמות היוזרים
//בתוך כל קובץ יש לשים את פרטי היוזרים

// users.forEach((user) => {
//   fs.writeFileSync(
//     `${user.firstName}_${user.lastName}.json`,
//     JSON.stringify(user)
//   );
// });

//ex3
fs.mkdirSync("myFolder", { recursive: true });
