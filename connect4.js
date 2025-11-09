var playerRed="Red", playerYellow="Yellow", currentPlayer=playerRed, gameOver=false;
var board;
var rows=6, col=7;

window.onload = function()
 {
    setGame();
}
function setGame() {
    board = [];
    for (let r = 0; r < rows; r++) {
        let[r] = [];
        for (let c = 0; c < col; c++) {
             rows.push(' ');
            // <div id="0-0">class="title"</div>
             let title=Document.createElement('div');
             title.id=r.toString()+"-"+c.toString();
             title.ClassList.add('title');
             document.getElementById('board').append(title);
        }
        board.push(r);
    }
    
}