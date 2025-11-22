var aud1 = new Audio("./media/1.mp3");
var aud2 = new Audio("./media/2.mp3");
var aud3 = new Audio("./media/3.mp3");
var aud4 = new Audio("./media/4.mp3");
var aud5 = new Audio("./media/5.mp3");
var aud6 = new Audio("./media/6.mp3");
var aud7 = new Audio("./media/7.mp3");
var aud8 = new Audio("./media/8.mp3");  

var b1 = document.querySelector(".b1");
var b2 = document.querySelector(".b2");
var b3 = document.querySelector(".b3"); 
var b4 = document.querySelector(".b4");
var b5 = document.querySelector(".b5");
var b6 = document.querySelector(".b6");
var b7 = document.querySelector(".b7");
var b8 = document.querySelector(".b8");

b1.addEventListener("click", function(){
    aud1.play();
    console.log('jatin')
});
b2.addEventListener("click", function(){
    aud2.play();
});     
b3.addEventListener("click", function(){
    aud3.play();
});
b4.addEventListener("click", function(){
    aud4.play();
}); 
b5.addEventListener("click", function(){
    aud5.play();
});
b6.addEventListener("click", function(){
    aud6.play();
}); 

b7.addEventListener("click", function(){
    aud7.play();
});
b8.addEventListener("click", function(){
    aud8.play();
});
