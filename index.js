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

  const move = prompt(
    "WHICH WAY (W=UP, S=DOWN, A=LEFT, D=RIGHT) or Q to RageQuit? ",
  ).toUpperCase();

  if (move === "Q") {
    console.log("RAGE QUIT!!");
    isPlaying = false;
    break;
  } else if (move === "W") {
    y -= 1;
  } else if (move === "S") {
    y += 1;
  } else if (move === "A") {
    x -= 1;
  } else if (move === "D") {
    x += 1;
  } else {
    console.log("CAN YOU READ BRO ?");
    continue;
  }

  if (y < 0 || y >= field.length || x < 0 || x >= field[0].length) {
    console.log("Youre failed LOSER");
    isPlaying = false;
    break;
  }

  const currentPos = field[y][x];

  if (currentPos === "O") {
    console.log("BOOOOO LOSER");
    isPlaying = false;
  } else if (currentPos === "^") {
    console.log("YOU ARE JUST LUCKY BRO TRY AGAIN ?");
    isPlaying = false;
  } else {
    field[y][x] = "*";
  }
}
