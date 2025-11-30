//creating element by js 
var h1 = document.createElement('h1')
h1.innerHTML='Hello from JS'
document.body.appendChild(h1)


//import by default 
// import a from './app.js'
// console.log(a)

import array from './app.js' //default export reflecting on the console 
import {arr} from './app.js' //named export reflecting on the console
console.log(array)  
console.log(arr)