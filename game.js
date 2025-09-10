
function random(number){
    return Math.floor(Math.random()*(number+1));

}
document.addEventListener("click",
    function changeBackground() {
  const rndCol = `rgb(${random(255)} ${random(255)} ${random(255)})`;
  document.body.style.backgroundColor = rndCol;
}
)
buttonColours = ["red", "blue", "green", "yellow" ];
gamePattern = [];
userClickedPattern = [];
var started = false;
var level = 0;
function nextsequence(){
    userClickedPattern = [];
    level++;
    $("#level-title").text("Level " + level);
    
    var randomNumber  = Math.floor( Math.random()*4 );
    randomChosenColour =buttonColours[randomNumber];
    gamePattern.push(randomChosenColour); 
    $("#" + randomChosenColour).fadeIn(100).fadeOut(1000).fadeIn(100);
    playSound(randomChosenColour);

    
    
};
$(".btn").click(function() {
 
  var userChosenColour = $(this).attr("id");
  userClickedPattern.push(userChosenColour);
  playSound(userChosenColour);
  animatePress(userChosenColour);
  checkAnswer(userClickedPattern.length-1);


});
function playSound(name){
  var audio = new Audio("sounds/"+ name +".mp3");
  audio.play();
}


function animatePress(currentColour){
  $("#"+ currentColour).addClass("pressed");

  setTimeout(function () {
    $("#" + currentColour).removeClass("pressed");
  }, 100);

}



$(document).keypress(function(){
  if(!started){
    $("#level-title").text("level "+level);
    nextsequence();
    started = true;

  }
})
function checkAnswer(currentLevel) {

    if (gamePattern[currentLevel] === userClickedPattern[currentLevel]) {

      console.log("success");

      if (userClickedPattern.length === gamePattern.length){

        setTimeout(function () {
          nextsequence();
        }, 1000);

      }

    } else {
      startOver();

      playSound("wrong");
      $("body").addClass("game-over");
      setTimeout(function () {
      $("body").removeClass("game-over");
    }, 200);
    $("#level-title").text("Game Over, Press Any Key to Restart");

    }

}
function startOver(){
  level = 0;
  gamePattern = [];
  started = false;
}
 



