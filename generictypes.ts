function identity<T>(value: T): T {
    return value;
}
console.log(identity<string>("Hello, World!"));
console.log(identity<number>(42));
console.log(identity<boolean>(true));

let result = identity<number>(100);
console.log(result.toFixed(2));

// Generic function to create an array of a specific type
function getFirst<T>(arr: T[]): T {
    return arr[0];
}
console.log(getFirst<string>(["apple", "banana", "cherry"]));
console.log(getFirst<number>([10, 20, 30]));

//multiple generic types
function pair<T,K,C>(first: T, second: K, third: C): [T, K, T] {
    return [first, second, first];
}
console.log(pair("Hello", "World", "!"));
console.log(pair(10, 20, 30));

interface ApiResponse<T,E> {
    data: T;
    error: E;
}

const res: ApiResponse<string[], string> = {
    data: ["apple", "banana", "cherry"],
    error: "Success"
};

console.log(res.error);

//Record (built-in typescript)
const scores: Record<string, string> = {
    Alice: "90",
    Bob: "85",
};

console.log(scores);

// type Record<K, V> = { 
//     [key: K]: V;
// };


//Generic type with constraints
function getLength<T extends { length: number }>(item: T): number {
    return item.length;
}

getLength("Hello"); // Output: 13
getLength([1, 2, 3, 4, 5]); // Output: 5
getLength(42); // Error: Argument of type 'number' is not assignable to parameter of type '{ length: number; }'.

//Nested generics
interface Paginated<T> {
    items: T[];
    total: number;
}

const paginatedUsers: Paginated<{ name: string; age: number }> = {
    items: [
        { name: "Alice", age: 30 },
        { name: "Bob", age: 25 },
    ],
    total: 2,
};

console.log(paginatedUsers.items[0].name); // Output: Alice

// constraints in interface
interface HasLength {
    length: number;
}

interface Container<T extends HasLength> {
    item: T;
}

const valid: Container<string> = {
    item: "Hello"
};

const invalid: Container<number> = {
    item: 42 // Error: Type 'number' does not satisfy the constraint 'HasLength'.
};

//Generic types with enums
enum Status {
    Success,
    Error
}


function identity1<T>(value: T): T {
    return value;
}

console.log(identity1<Status>(Status.Success)); // Output: 0

enum Color{
    Red = "red",
    Blue = "blue",
    Pink = "pink"
}

function printColor<T extends Color>(color: T): T {
    console.log(`The color is: ${color}`);
    return color;
}

printColor<Color>(Color.Red); // Output: The color is: red