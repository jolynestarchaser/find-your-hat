const prompt = require("prompt-sync")({ sigint: true });

const field = [
  ["*", "░", "O", "░", "░"],
  ["░", "O", "░", "░", "░"],
  ["░", "░", "░", "O", "░"],
  ["░", "O", "░", "░", "^"],
];

let x = 0;
let y = 0;
let isPlaying = true;

while (isPlaying) {
  for (let row of field) {
    console.log(row.join(""));
  }

  const move = prompt("Press Q to RageQuit: ").toUpperCase();

  if (move === "Q") {
    isPlaying = false;
  }
}
