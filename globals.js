// GLOBALS

// __dirname - path to current directory
// __filename - file name
// require    - function to use modules (CommonJS)
// module     - info about current module (file)
// process    - info about env where the program is being executed

console.log(__dirname);
console.log(__filename);
// console.log(require);
// console.log(module);
// console.log(process);

let num = 1;
let timeout = setInterval(() => {
    if (num == 5) {
        clearInterval(timeout);
    }
    console.log(num);
    num += 1;
}, 1000);

console.log(timeout)