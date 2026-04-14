import fs from "fs"
import { get } from "http";
// Promises

// const promise = new Promise((resolve, reject) => {
//     let success = true;
    
//     if (success) {
//         resolve("Data Received");
//     } else{
//         reject("Error Occured");
//     }

// });

// promise.then((result) => {
//     console.log(result);
// }).catch((error) => {
//     console.log(error);
// });

// let result = fetch("https://jsonplaceholder.typicode.com/users")
// .then((response) => response)
// .then((data) => console.log(data))
// .catch((error) => console.log("Erroneous ",error))






//  async function getUsers() {
//     try {
//         const response = await fetch("https://jsonplaceholder.typicode.com/posts");
//         const data =  await response.json();
//         console.log("data",data)
//         data.slice(0, 5).forEach((user) => {
//             console.log(user.userId);
//         });
//     } catch (error) {
//         console.log("Erroneous ", error);
//     }
// }

// getUsers();

// async function test() {
//     console.log(1);
//      getUsers();
//     console.log(2);
// }
// test();
// console.log(3);

// const task = new Promise((resolve, reject) => {
//     const rand = Math.floor (Math.random()*2)

//     if (rand === 0) {
//         resolve(`success ${rand}`);
//     } else {
//         reject(`error ${rand}`);
//     }
// });
//  console.log("task", task)

// task.then((result) => {
//     console.log(result);
// }).catch((error) => {
//     console.log(error,"error");
// });

//using a promise
//fs readFile with promises
// fs.promises.readFile('./test.txt', 'utf-8')
// .then((data) => console.log(data))
// .catch((error) => console.log(error))

//use a try catch later on to explain error catching if an error occurs
// const loadFile = async () => {
//     const response = await fs.promises.readFile('./test.txt', 'utf-8')
//     console.log(response)

// }
// loadFile()

// const loadFile = async () => {
//     try {
//         const response = await fs.promises.readFile('./test.txt', 'utf-8')
//         console.log(response)
//     } catch (error) {
//         console.log(error)
//     }
// } 


//fetch the json placeholder with async and await
 const getUsers = async () => {
    try {
        const response = await fetch("https://jsonplaceholder.typicode.cm/posts");
        const data = await response.json();
        console.log("data", data)
    }

    catch (error) {
        console.log("error", error.message)
    }
}
getUsers();