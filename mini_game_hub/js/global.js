const menuToggle=document.getElementById('menuToggle');
const navLinks=document.querySelector('.nav-links');
if(menuToggle&&navLinks){menuToggle.addEventListener('click',()=>navLinks.classList.toggle('show'))}
const NAME_KEY='gh_name';let playerName=localStorage.getItem(NAME_KEY);if(!playerName){setTimeout(()=>{const n=prompt('Enter your name for the Game Hub:');if(n&&n.trim()){playerName=n.trim();localStorage.setItem(NAME_KEY,playerName)}},400)}
const SCORE_KEY='gh_scores';
function defaultScores(){return{gamesPlayed:0,tttWins:0,rpsWins:0,snakeHigh:0,memoryBest:Infinity,whackHigh:0,game2048High:0,flappyHigh:0,breakoutHigh:0,pongWins:0,connect4Wins:0,simonBest:0,minesBest:0,guessBest:Infinity,hangmanWins:0,typingBestWPM:0}}
function readScores(){try{const s=JSON.parse(localStorage.getItem(SCORE_KEY));return s||defaultScores()}catch(e){return defaultScores()}}
function writeScores(s){localStorage.setItem(SCORE_KEY,JSON.stringify(s))}
window.bumpGame=()=>{const s=readScores();s.gamesPlayed++;writeScores(s)}
window.setHigh=(key,val)=>{const s=readScores();if(val>=(s[key]??-Infinity)){s[key]=val;writeScores(s)}}
window.setLow=(key,val)=>{const s=readScores();if(val<(s[key]??Infinity)){s[key]=val;writeScores(s)}}
window.addWin=(key)=>{const s=readScores();s[key]=(s[key]||0)+1;writeScores(s)}
window.alertScore=()=>{const s=readScores();alert(`Hi ${playerName||'Player'}!\n\nGames Played: ${s.gamesPlayed}\nTicTacToe Wins: ${s.tttWins}\nRPS Wins: ${s.rpsWins}\nSnake High: ${s.snakeHigh}\nMemory Best (fewer moves): ${s.memoryBest===Infinity?'–':s.memoryBest}\nWhack-a-Mole High: ${s.whackHigh}\n2048 High Tile: ${s.game2048High}\nFlappy High: ${s.flappyHigh}\nBreakout High: ${s.breakoutHigh}\nPong Wins: ${s.pongWins}\nConnect4 Wins: ${s.connect4Wins}\nSimon Best Streak: ${s.simonBest}\nMinesweeper Best (sec): ${s.minesBest||0}\nGuess Number Best (fewer guesses): ${s.guessBest===Infinity?'–':s.guessBest}\nHangman Wins: ${s.hangmanWins}\nTyping Best WPM: ${s.typingBestWPM}`)}