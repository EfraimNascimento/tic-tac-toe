const board = document.getElementById('canvas');
const btnStart = document.getElementById('btnStart');
let turn = 0;
const tableMoves = [];
const condicoesVitoria = [
  [0, 1, 2], [3, 4, 5], [6, 7, 8], 
  [0, 3, 6], [1, 4, 7], [2, 5, 8], 
  [0, 4, 8], [2, 4, 6]             
];

function createBoard(){
    board.style.display = 'flex';
    btnStart.style.display = 'none';

    for(let i = 0; i <= 8; i++){
        let boardRow = document.createElement('button');
        boardRow.classList.add('btnRow');
        boardRow.id = `${i}`;
        boardRow.setAttribute('onclick', 'game(this)');
        board.appendChild(boardRow);
    }
}

function game(position){ 
    if(position.innerText != ""){
        document.querySelector('p').innerText = "Espaço ocupado!!!"
    }else{
        if(turn % 2 === 0){
            tableMoves[position.id] = "X";
            turn++
            position.innerText = "X";
            document.querySelector('p').innerText = "";
        }else{
            tableMoves[position.id] = "O";
            position.innerText = "O";
            turn++
            document.querySelector('p').innerText = "";
        }
        verificarVencedor(tableMoves)
    }
}

function verificarVencedor(tabuleiro) {
    for (let condicao of condicoesVitoria) {
        const [a, b, c] = condicao;
        if (tabuleiro[a] && tabuleiro[a] === tabuleiro[b] && tabuleiro[a] === tabuleiro[c]) {
            document.querySelector('p').innerHTML = `${tabuleiro[a]} venceu!!!`;
            return tabuleiro[a];
        }
    } 
}