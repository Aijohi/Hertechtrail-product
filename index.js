// Array methods

// Declaration of an array
let numbers = [1, 2, 3, 4, 5, 6]
let name = ["John", "Jane", "Doe"]
let mixedArray = [1, "Hello", true, null, undefined, { name: "John" }, [1, 2, 3]]

let multidimensionalArray = [
    [1, 2, 3],
    [4, 5, 6],
    [7, 8, 9]
]

multidimensionalArray[0][0] //1
multidimensionalArray[2][0] //7

let newNumbers = [23, 13, 14, 16, 56, 74]
// console.log(newNumbers)
// console.log(newNumbers.length)
// console.log(newNumbers[4])
// console.log(newNumbers.at(-1))

// let data = [1, 2, 3, 4, 5, 6, 7, 8, 9, "10", 7, 7, 7]
// map
// let nums = data.map((num) => console.log(num))
// filters
// let oddNums = data.filter((num) => num === 7)
// let sum2 = (callback, initialValue) => {
//     return callback.reduce((acc, cur) => acc + cur, initialValue)
// }
// console.log(oddNums)
// // reduce
// let data2 = [23, 13, 14, 16, 56, 74, 3]
// let sum = data2.reduce((acc, cur) => acc + cur, 0)  // acc = 0, cur = 23 => acc = 23


let cart = []
let product1 = { name: "Laptop", price: 1000 }
let product2 = { name: "Phone", price: 500 }
// push
// cart.push(product1)
// cart.push(product2)
// console.log(cart)
// let total = cart.reduce((acc, product) => acc + product.price, 0)
// console.log(total) //1500
// cart.pop() // removes the last item from the cart
// console.log(cart)
// let total2 = cart.reduce((acc, product) => acc + product.price, 0)
// console.log(total2)

// forEach
// let data = numbers.forEach((num) => console.log(num * 2))
// find
const user = [
    { id: 1, name: "John", age: 30 },
    { id: 2, name: "Jane", age: 25 },
    { id: 3, name: "Doe", age: 35 }
]

const foundUser = user.find((u) => u.name === 'Doe')
// console.log(foundUser) // { id: 1, name: "John" }
// findIndex
let finder = user.findIndex((u) => u.id === 4)
// console.log(finder)
// some
let scores = [45, 56, 69, 67, 55]
let pass = scores.some((num) => num > 70)
// console.log(pass)

// every
let ages = [30, 25, 35, 17, 18]
let adults = ages.every((age) => age >= 18)
// console.log(adults)
// includes
let colors = ["red", "green", "blue", "purple", "pink"]
let hasRed = colors.includes("red")
let hasLilac = colors.includes("lilac")

// console.log(hasRed)
// console.log(hasLilac)
// concat

let newArray = scores.concat(ages).concat(colors)
// console.log(newArray)

// key- value pair
let data = {
    username: "John",
    age: 30,
    email: "johndoe@mail.com"
}

// console.log(data.username)
// console.log(data["age"])
// console.log(data.age)
// objects.keys
let Keys = Object.keys(data)
// console.log(Keys)
// objects.values
let Values = Object.values(data)
// console.log(Values)

// Destructuring
let { username, age } = data
// console.log(username, age)

data.favcolor = "blue"
data.favPhone = "iphone"
data.favcar = "bmw"
// console.log(data)

// Spread Operator
let updateData = { city: "PH", country: "Nigeria" }
let newData = { ...data, ...updateData }
// console.log(newData)

// Callback
// function greet(answer){
//     console.log("Hello, welcome to JavaScript!")
//     answer()
// }

// function answer(){
//     console.log("I am doing well, thank you!")
// }

// greet(function answer(){
//     console.log("I am doing well, thank you!")
// })

// Callback hell
// function greet(){   
//     function answer(name){
//         console.log(name)
//         function response(){
//                 console.log("response")
//         }
//     }
// }

// greet()

// http
// GET POST, PUT, PATCH, DELETE
// fetch("https://jsonplaceholder.typicode.com/users")
//     .then((response) => response.json())
//     .then((data) => console.log(data))
//     .catch((error) => console.log(error))

let postUser = fetch("https://jsonplaceholder.typicode.com/posts", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
        name: "john"
    })
})

   let john = `[
    {
"name": "john"
    }
]`
console.log(john.name)
let details = JSON.parse(john)
console.log(details[0].name)

// console.log(postUser)
// Async and await
async function getUsers() {
    try {
        const response = await fetch("https://jsonplaceholder.typicode.com/users")
        const users = await response.json()
        // console.log(users)
    } catch (error) {
        console.log(error)
    }
}

getUsers()

// Fetch users from API and use array & object methods
// async function processUsers() {

// }

// processUsers();