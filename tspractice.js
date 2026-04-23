"use strict";
// //Question 1
// console.log("Question 1")
// interface User{
//     name: string,
//     age: number
// }
// function getUserCategory (user:User): string {
//     if(user.age < 18){
//         console.log("Minor");
//     }else if(user.age >= 18 &&  user.age < 60) {
//         console.log("Adult");
//     }else if(user.age > 60){
//         console.log("Senior");
//     }
// }
// getUserCategory({name: "Holmes", age: 90})
// getUserCategory({name: "Holme", age: 55})
// getUserCategory({name: "Holm", age: 10})
// //Question 2
// console.log("Question 2")
// const stude: User = {
//     name: "Holmes",
//     age: 80
// }
// const processValue = (val:string | number):string => {
//     if(typeof val === "number"){
//         return "Double: " + val * 2;
//     }else if(typeof val === "string"){
//         return "Length: " + val.length; 
//     }
//     else{
//         return val;
//     }
// }
// console.log(processValue("Chilaka"))
// console.log(processValue(99))
// console.log(processValue(stude))
// //Question 3
// console.log("Question 3")
// interface Products{
//     id: number,
//     name: string,
//     price: number
// }
// const productss: Products[] = [
//     {id: 1, name: "Iphone", price: 200},
//     {id: 2, name: "Lappy", price: 400},
//     {id: 3, name: "Tab", price: 300}
// ];
// const findProduct = (productss: Products[], id: number): string => {
//     for(let product of productss){
//         if(product.id === id){
//             return product.name;
//         }
//     }
//     return "Not found";
// }
// console.log(findProduct(productss, 3))
// console.log(findProduct(productss, 5))
// //Question 4
// enum Role { Admin, User, Guest }
// const checkRole = (role: Role): string => {
//     switch(role){
//         case Role.Admin:
//             return "Full Access";
//         case Role.User:
//             return "Limited Access";
//         case Role.Guest:
//             return "No Access";
//         default:
//             return "Invalid Role";
//     }
// }
// console.log(checkRole(Role.Admin))
// console.log(checkRole(Role.User))
// console.log(checkRole(Role.Guest))
// //Question 5
// interface Expense{
//     title: string,
//     amount: number
// }
// const calculateTotal = (expenses: Expense[]): number => {
//     const total = expenses.reduce((sum, expense) => sum + expense.amount, 0);
//     return total;   
// }
// const expenses: Expense[] = [
//     {title: "Rent", amount: 1000},
//     {title: "Groceries", amount: 200},
//     {title: "Utilities", amount: 150}
// ];
// console.log(calculateTotal(expenses))
//Question 6
// interface User {
//     id: number,
//     name: String
// }   
// const fetchUserName = async (id: number): Promise<User> => {
//    const res = await fetch(`https://jsonplaceholder.typicode.com/users/1`);
//    const user: User = await res.json();
//    return user;
// };
// console.log(fetchUserName(1))   
//Question 7
// console.log("Question 7")
// interface Post {
//     id: number;
//     title: string;
// }
// const fetchPostTitle = async ([a]: Array<string>): Promise<Post[]> => {
//     try {
//         const res = await fetch(`https://jsonplaceholder.typicode.com/posts`);
//         const posts: Post[] = await res.json();
//         const titles = posts.map(post => post.title).slice(0, 5);
//         console.log(titles);
//     } catch (error) {
//         console.error("Error fetching post title:", error);
//         throw error;
//      }
// }
// fetchPostTitle([""])
//     .then(titles => console.log(titles))
//     .catch(error => console.error("Error:", error));
// //Question 8
// console
// interface Todo {
//     id: number;
//     title: string;
//     completed: boolean;
// }
// const fetchIncompleteTodos = async (): Promise<Todo[]> => {
//     try {
//         const res = await fetch(`https://jsonplaceholder.typicode.com/todos`);
//         const todos: Todo[] = await res.json();
//         return todos.filter(todo => !todo.completed).map(todo => todo.title);
//     }
//     catch (error) {
//         console.error("Error fetching incomplete todos:", error);
//         throw error;
//     }
// }
// fetchIncompleteTodos()
//     .then(incompleteTodos => console.log(incompleteTodos))
//     .catch(error => console.error("Error:", error));
//     //Question 9
//     console.log("Question 9")
//     console
// const fetchData = async (): Promise<void> => {
//     try {
//         const res = await fetch(`https://jsonplaceholder.typicode.com/users`);
//         const users: User[] = await res.json();
//         console.log("Success Q:");
//     } catch (error) {
//         console.error("Error occurred:", error);
//     }
// };
// fetchData();
async function fetchUserAndTodo() {
    const [userRes, todoRes] = await Promise.all([
        fetch(`https://jsonplaceholder.typicode.com/users/1`),
        fetch(`https://jsonplaceholder.typicode.com/todos/1`)
    ]);
    const user = await userRes.json();
    const todo = await todoRes.json();
    return `User: ${user.name} - Todo: ${todo.title}`;
}
const data = await fetchUserAndTodo();
console.log(data);
