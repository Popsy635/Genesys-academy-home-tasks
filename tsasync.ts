//Question 1
interface Product{
    name: string,
    price: number,
    inStock: boolean
}
const products: Product [] = [
    {name: "phone", price: 500, inStock: true},
    {name: "lappy", price: 900, inStock: false},
    {name: "bag", price: 50, inStock: true}
];
const stocking = (): void => {
 for (const { name, inStock, price } of products) {
  if (inStock) {
    console.log(`${name} is in stock for $${price}`);
  } else{
    console.log(`${name} is out of stock`)
  }
}

};
console.log("Q1")
stocking()

//Question 2
const madFunc = (a: number | string) => {
    if (typeof a == "number"){
        console.log(a*2);
    } else if(typeof a == "string"){
        let text = a.toUpperCase();
        console.log(text);
    }
    else{
        console.log("Neither a number or string");
    }
};
console.log("Q2")
madFunc(9)
madFunc("nine")
madFunc(products)

//Question 3

interface Person{ name: string; }

interface Student extends Person { score: number; }

const student = {
    name: "Popsy",
    score: 90
}

const ext = () => {
    console.log("Q2")
    console.log(`${student.name} scored ${student.score}`);
}
console.log("Q3")
ext()


//Question 4

enum Role{ admin, user, guest}

const role = {
    admin: "Full Access",
    user: "Limited Access",
    guest: "No Access"
}

const access = (checkrole: Role) => {
    switch (checkrole) {
        case Role.admin:
            return role.admin;
        
        case Role.user:
            return role.user;

        case Role.guest:
            return role.user;
    }
}
console.log(access(Role.admin))

//Question 5
interface User{
    name: String
}

interface Contact{
    email: string
}

type userContact = User & Contact

const display = (person: userContact) => {
    console.log(`${person.name} - ${person.email}`)
}
display({name: "Popsy", email: "popsyafuluenu@gmail.com"})

//Question 6

interface Pers{
    name: string
}
interface Scores{
    scores: number[]
}

type totalScore = Pers & Scores;


const total: totalScore = {
    name: "Holmes",
    scores: [10, 15, 20, 30]
}

const totScore = ():void => {
    const redScores = total.scores.reduce((acc, iv) => acc + iv, 0)

    console.log (`${total.name} has a total score of ${redScores}`)

}

totScore()

//Question 7
const anyType = (a:any) => {
    if(typeof a == "number"){
        console.log(`"${a}" - Number`)
    } else if ( typeof a == "string"){ 
        console.log (`"${a}" - String`)
    }else{
        console.log("Unknown type")
    }
}

anyType(90)
anyType("Mama Mia")
anyType(total)

//Question 8

interface Auth{
    login: string;
    public_repos: number;
}


const auth = async () => {
    try {
        const response = await fetch("https://api.github.com/users/octocat");
        const userData:Auth = await response.json();
        
        console.log(`${userData.login} has ${userData.public_repos} repos`);
    }

    catch(error){
        console.log("Err000rr ", error);
    }
}

auth()


//Question 9
interface Data{
    message:string;
}

const dogApi = async () => {
    try {
        const response = await fetch("https://dog.ceo/api/breeds/image/random");
        const dogData = await response.json();
        const {message:Data} = dogData;
        console.log(`Dog image: <${dogData.message}>`)
    }
    catch(error){
        console.log("Err000rr ", error);
    }
}
dogApi()

//Question 10
const getAdvice = ():Promise<string|void> => {
    return fetch("https://api.adviceslip.com/advice")
    .then(response => response.json())
    .then(data => {
        const advice: string = data.slip.advice:
        return `Advice: ${advice}`;
    }).catch((error) => {
        console.log(error)
    } )
}

console.log(getAdvice())





