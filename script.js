const boxes = document.querySelectorAll(".box");
const reset = document.querySelector(".reset-btn");
const newGame = document.querySelector(".new-btn");
const msgCont = document.querySelector(".msg-cont");
const msg = document.querySelector("#msg");

let turn0 = true;

const winPatterns = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8],
  [2, 4, 6],
];

const resetBtn = () => {
  turn0 = true;
  enableBoxes();
  msgCont.classList.add("hide");
};

boxes.forEach((box) => {
  box.addEventListener("click", () => {
    console.log("box");
    if (turn0) {
      box.innerText = "O";
      turn0 = false;
    } else {
      box.innerText = "X";
      turn0 = true;
    }
    box.disabled = true;
    checkWinner();
  });
});

const disableBoxes = () => {
  for (let box of boxes) {
    box.disabled = true;
  }
};

const enableBoxes = () => {
  for (let box of boxes) {
    box.disabled = false;
    box.innerText = "";
  }
};

// const newGame = () => {
//   turn0 = true;
//   enableBoxes();

const showWinner = (winner) => {
  msg.innerText = `Congratulations, Winner is ${winner}`;
  msgCont.classList.remove("hide");
};

const checkWinner = () => {
  for (let pattern of winPatterns) {
    // console.log(pattern[0], pattern[1], pattern[2]);
    // console.log(
    //   boxes[pattern[0]].innerText,
    //   boxes[pattern[1]].innerText,
    //   boxes[pattern[2]].innerText,
    // );
    let pos1Val = boxes[pattern[0]].innerText;
    let pos2Val = boxes[pattern[1]].innerText;
    let pos3Val = boxes[pattern[2]].innerText;

    if (pos1Val != "" && pos2Val != "" && pos3Val != "") {
      if (pos1Val == pos2Val && pos2Val == pos3Val) {
        console.log("winner", pos1Val);
        showWinner(pos1Val);
        disableBoxes();
      }
    }
  }
};

newGame.addEventListener("click", resetBtn);
reset.addEventListener("click", resetBtn);
