"use strict";
const products = [
    { name: "phone", price: 500, inStock: true },
    { name: "lappy", price: 900, inStock: false },
    { name: "bag", price: 50, inStock: true }
];
const stocking = () => {
    for (const { name, inStock, price } of products) {
        if (inStock) {
            console.log(`${name} is in stock for $${price}`);
        }
        else {
            console.log(`${name} is out of stock`);
        }
    }
};
console.log("Q1");
stocking();
//Question 2
const madFunc = (a) => {
    if (typeof a == "number") {
        console.log(a * 2);
    }
    else if (typeof a == "string") {
        let text = a.toUpperCase();
        console.log(text);
    }
    else {
        console.log("Neither a number or string");
    }
};
console.log("Q2");
madFunc(9);
madFunc("nine");
madFunc(products);
const student = {
    name: "Popsy",
    score: 90
};
const ext = () => {
    console.log("Q2");
    console.log(`${student.name} scored ${student.score}`);
};
console.log("Q3");
ext();
//Question 4
var Role;
(function (Role) {
    Role[Role["admin"] = 0] = "admin";
    Role[Role["user"] = 1] = "user";
    Role[Role["guest"] = 2] = "guest";
})(Role || (Role = {}));
const role = {
    admin: "Full Access",
    user: "Limited Access",
    guest: "No Access"
};
const access = (checkrole) => {
    switch (checkrole) {
        case Role.admin:
            return role.admin;
        case Role.user:
            return role.user;
        case Role.guest:
            return role.user;
    }
};
console.log(access(Role.admin));
const display = (person) => {
    console.log(`${person.name} - ${person.email}`);
};
display({ name: "Popsy", email: "popsyafuluenu@gmail.com" });
const total = {
    name: "Holmes",
    scores: [10, 15, 20, 30]
};
const totScore = () => {
    const redScores = total.scores.reduce((acc, iv) => acc + iv, 0);
    console.log(`${total.name} has a total score of ${redScores}`);
};
totScore();
//Question 7
const anyType = (a) => {
    if (typeof a == "number") {
        console.log(`"${a}" - Number`);
    }
    else if (typeof a == "string") {
        console.log(`"${a}" - String`);
    }
    else {
        console.log("Unknown type");
    }
};
anyType(90);
anyType("Mama Mia");
anyType(total);
const auth = async () => {
    try {
        const response = await fetch("https://api.github.com/users/octocat");
        const userData = await response.json();
        console.log(`${userData.login} has ${userData.public_repos} repos`);
    }
    catch (error) {
        console.log("Err000rr ", error);
    }
};
auth();
const dogApi = async () => {
    try {
        const response = await fetch("https://dog.ceo/api/breeds/image/random");
        const dogData = await response.json();
        const { message: Data } = dogData;
        console.log(`Dog image: <${dogData.message}>`);
    }
    catch (error) {
        console.log("Err000rr ", error);
    }
};
dogApi();
//Question 10
const getAdvice = () => {
    return fetch("https://api.adviceslip.com/advice")
        .then(response => response.json())
        .then(data => {
        const advice = data.slip.advice;
        return `Advice: ${advice}`;
    }).catch((error) => {
        console.log(error);
    });
};
console.log(getAdvice());
