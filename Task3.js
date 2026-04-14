console.log("Question 1")

const user = {
    name: "Ada",
    skills: ["JS", "Node"]
};

 
const processUser = ({name, skills}) => {
    const updatedskills = [...skills, "React"]
    return `${name} knows: ${updatedskills.join(", ")}`
}

console.log(processUser(user))

console.log("Question 2")

const multiplyNumbers = (multiplier, ...numbers) => {
    return numbers.map(num => num * multiplier)
}

console.log(multiplyNumbers(2, 1, 2, 3))

console.log("Question 3")
const student = {
     name: "John",
  scores: [70, 80],
  details: {
    class: "SS3"
}
};

const processStudent = ({name, scores,...others}) => {

    const updateScore = [...scores, "90"]
    return `${name} in ${details = student.class} scored ${updateScore.join(", ")} `

}

console.log(processStudent(student))


console.log("Question 5")
const user2 = {
    namy: "Ada",
    age: 25,
    role: "Admin"
};

const updateUser2 = ({ namy, ...others}) => {
    return{
        username: namy,
        ...others
    };
};

console.log(updateUser2(user2).username);


// 6
const user3 = {
    name: "Ada",
    address: {
        city: "Lagos"
    }
};

const cloneUser = (user3) => {
    const copiedUser = {
        ...user,
        address: {
            ...user3.address,
            city: "Abuja"
        }
    };

    return copiedUser;
};

const newUser = cloneUser(user3);
console.log(newUser)

//7
const user7 = [
    {
        name: "Ada",
        skills: ["JS"]
    },
    {
        name: "Sam",
        skills: ["Python"]
    }
];

const processUsers = ([firstUser, ...remainingUsers]) => {
    const updatedFirstUser = {
        ...firstUser, 
        skills: []
    }
}


//8
const sumAll = (...numbers) => {
    const copiedNumbers = [...numbers];
    const [first, ...rest] = copiedNumbers;
    return first + rest.reduce((sum, num) => sum + num, 0);

};

console.log(sumAll(5, 10, 15))

//9

const data = {
    user:{
        info: {
            name: "Ada"
        },
        skills: ["JS"]
    }
};

const processData = ({user:{info:{name},skills}}) => {
    return {
        name,
        skills: [...skills, "Node"]
    };
};

console.log(processData(data))

//10
const records = [
    {
        name: "Ada",
        scores: [10, 20]
    },
    {
        name: "Sam",
        scores: [30, 40]
    }
];

const processRecords = ([firstRecord, ...remainingRecords]) => {
    const {name, scores} = firstRecord;

    const combinedScores = [
        records.scores,
        ...remainingRecords.flatMap(record => record.scores)
    ];

    return {
        name,
        combinedScores
    }
}
processRecords(records)