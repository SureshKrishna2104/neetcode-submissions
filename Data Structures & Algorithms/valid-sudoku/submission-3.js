class Solution {
    /**
     * @param {character[][]} board
     * @return {boolean}
     */
    isValidSudoku(board) {
        const row=new Array(9).fill(0).map(()=> new Set());
        const column=new Array(9).fill(0).map(()=> new Set());
        const boxes=new Array(9).fill(0).map(()=> new Set());


        for(let i=0;i<9;i++){
            for(let j=0;j<9;j++){
                let value=board[i][j];

                if(value ==='.') continue;

                if(row[i].has(value)) return false;
                row[i].add(value);

                if(column[j].has(value)) return false;
                column[j].add(value);

                let boxindex=Math.floor(i/3)*3+Math.floor(j/3);
                if(boxes[boxindex].has(value)) return false;
                boxes[boxindex].add(value);
            }
        }
      return true;

    }
}
