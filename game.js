var images=["w",'a',"s","d"];
var gamePattern=[];
var userClickedpattern=[];
var started=false;
var level=0;
$(document).keydown(function () { 
    if(!started){
         $(".name").text("LEVEL-1");
         nextSequence();
         started=true;
    }
});
$(".item").click(function(){
     var userChosenimage=$(this).attr("id");
     userClickedpattern.push(userChosenimage);
     playSound(userChosenimage);
     aniMate(userChosenimage);
     checkAnswer(userClickedpattern.length-1);

});
function checkAnswer(currentLevel){
     if(gamePattern[currentLevel]===userClickedpattern[currentLevel]){
          console.log("WOW")
          if(userClickedpattern.length===gamePattern.length){
               setTimeout(function(){
                    nextSequence();
               },1000);
          }
     }
     else{
          console.log("BAD");
               playSound("wrong");
               var a=$("body").addClass("game-over");
               setTimeout(function(){
                    a.removeClass("game-over");
               },200);
               $(".name").text("GAME OVER NOOB!!!");
               startOver();
     }
}
function nextSequence(){
     userClickedpattern=[];
     level++;
     $(".name").text("LEVEL" + level);
     var randomNumber=Math.floor(Math.random()*4);
     var randomChosenimage=images[randomNumber];
     gamePattern.push(randomChosenimage);
     $("#"+randomChosenimage).fadeIn(100).fadeOut(100).fadeIn(100);
     playSound(randomChosenimage);
     aniMate(randomChosenimage);
     
}
function playSound(sound){
     var snd=new Audio("sounds/"+sound+".mp3");
     snd.play();

}
function aniMate(currentLetter){
     var ani=$("#"+currentLetter).addClass("pressed");
     setTimeout(function(){
          ani.removeClass("pressed")
     },100);
}
function startOver(){
     gamePattern=[];
     level=0;
     started=false;
}
