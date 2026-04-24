const prompt = require('prompt-sync')({sigint: true});

const field = [
  ['*', '░', 'O', '░', '░'],
  ['░', 'O', '░', '░', '░'],
  ['░', '░', '░', 'O', '░'],
  ['░', 'O', '░', '░', '^']
];

let x = 0; 
let y = 0; 
let isPlaying = true;

console.log("ยินดีต้อนรับสู่เกม Find Your Hat!");