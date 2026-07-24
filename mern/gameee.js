const player=document.querySelector(".player");
let playerY=200;
let arrow=100;
document.addEventListener("keydown",(e)=>{
    console.log(e.key);
    if(e.key === "ArrowUp"){
        playerY -=25;
        if(playerY <0) playerY=0;
    }
    if(e.key === "ArrowDown"){
        playerY +=25;
        if(playerY >355) playerY=355;
    }
    if(e.key==="ArrowLeft")
    {
        arrow -=10;
        if (arrow <0 ) arrow = 0;
    }
     if(e.key==="ArrowRight")
    {
        arrow +=10;
        if (arrow > 800 ) arrow = 800;
    }
    
    console.log(playerY)
    player.style.top = playerY + "px";
    player.style.left= arrow +"px";
});