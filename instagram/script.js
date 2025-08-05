var menubtn = document.querySelector(".hamburger");
var menu = document.querySelector(".menu");
console.log(menu);
var clutter = 0
menubtn.addEventListener("click",function(){
   
    // box.style.display = "block"
    if(clutter == 0){
   menu.style.display ="block"
   menu.style.opacity = "100%"
   clutter = 1
    }
    else{
        menu.style.display ="none"
        menu.style.opacity = "0%"
        clutter = 0;
    }
    
})







var list = document.querySelector(".list");
var box = document.querySelector(".box1");
console.log(box);
var clutter = 0
list.addEventListener("click",function(){
   
    // box.style.display = "block"
    if(clutter == 0){
   box.style.display ="block"
   clutter = 1
    }
    else{
        box.style.display ="none"
        clutter = 0;
    }
    
})

var post = document.querySelector(".remove-post")
var display = document.querySelector(".remove")

post.addEventListener("click",function(){
    display.style.display = "none"
    box.style.display ="none"
})




var Con = document.querySelector(".img-box");
var love = document.querySelector("i");


Con.addEventListener("dblclick",function(){
    love.style.transform = `translate(-50%,-50%)scale(1)`;
    love.style.opacity = 0.8
    setTimeout(function(){
        love.style.opacity = 0;``
    },1000);
    setTimeout(function(){
        love.style.transform = "translate(-50%,-50%) scale(0)";
    },2000);
    
})



var isstatus = document.querySelector("#add")
var addFriend = document.querySelector("#add")

var check = 0 

addFriend.addEventListener("click",function(){
    if(check == 0){

    isstatus.innerHTML = "follwed"
    isstatus.style.color = "skyblue";
    addFriend.innerHTML=" unfollow";
    check = 1

    }
    else{
        
    isstatus.innerHTML = "follow";
    isstatus.style.color = "skyblue";
    addFriend.innerHTML="follow";
    check = 0
    }
})

