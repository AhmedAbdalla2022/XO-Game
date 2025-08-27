let title= document.querySelector(".title");
let turn = "x";
let boxs = []
/* هذه الدالة تعبر عن مذا يحدث عند فوز احد الطرفين */
function endGame(num1 , num2 , num3){
    title.innerHTML = `The Winner is ${boxs[num1]}`;
    title.style.backgroundColor = "#060"
    setInterval(() => {title.innerHTML += "."},1000);
    setTimeout(() => {location.reload()}, 4000);
};
/* هذه الدالة لحساب احتمالات الفوز */
function winner(){
    for (let i = 1 ; i<10 ; i++){
        boxs[i] = document.getElementById('box'+i).innerHTML;
    }
        if(boxs[1] == boxs[2] && boxs[2] == boxs[3] && boxs[1] != ""){
            endGame(1,2,3);
        }else if(boxs[4] == boxs[5] && boxs[5] == boxs[6] && boxs[4] != ""){
            endGame(4,5,6);
        }else if(boxs[7] == boxs[8] && boxs[8] == boxs[9] && boxs[7] != ""){
            endGame(7,8,9);
        }else if(boxs[1] == boxs[5] && boxs[5] == boxs[9] && boxs[1] != ""){
            endGame(1,5,9);
        }else if(boxs[3] == boxs[5] && boxs[5] == boxs[7] && boxs[3] != ""){
            endGame(3,5,7);
        }
        else if(boxs[1] == boxs[4] && boxs[4] == boxs[7] && boxs[1] != ""){
            endGame(1,4,7);
        }else if(boxs[2] == boxs[5] && boxs[5] == boxs[8] && boxs[2] != ""){
            endGame(2,5,8);
        }else if(boxs[3] == boxs[6] && boxs[6] == boxs[9] && boxs[3] != ""){
            endGame(3,6,9);
        }
    };
/* هذه الدالة لتغيير الادوار */
function game(id){
    let elment =document.getElementById(id);
    if(turn === "x" && elment.innerHTML == ''){
        elment.innerHTML = "X";
        turn = "o";
        title.innerHTML = "O";
    }
    else if (turn === "o" && elment.innerHTML == '') {
        elment.innerHTML = "O";
        turn = "x";
        title.innerHTML = "X";
    }
    winner();
};


