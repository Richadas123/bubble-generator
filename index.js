

const body=document.querySelector('body');


body.addEventListener("click", (e)=>{

    const circleElement=document.createElement("div")
    circleElement.classList.add("box");

    circleElement.style.position="absolute";

    const colors=[  "pink","hotpink","deeppink","fuchsia",
  "red","crimson","orangered","tomato",
  "orange","gold","yellow","khaki",
  "lime","springgreen","lightgreen","green",
  "cyan","aqua","deepskyblue","dodgerblue",
  "blue","royalblue","mediumpurple","violet",
  "plum","magenta"];

    circleElement.style.backgroundColor= colors[Math.floor(Math.random()*colors.length)];

    
    circleElement.style.top=`${e.clientY-29}px`;
    circleElement.style.left=`${e.clientX-29}px`;

    const msg=["Hello", "Welcome","Great","Nice","Hey","Good", "Boom!","Yay!","Wow","Click!"]
    circleElement.textContent=msg[Math.floor(Math.random()*msg.length)];

    body.append(circleElement);

    setTimeout(()=>{
        circleElement.style.width="0px";
        circleElement.style.height="0px";
        circleElement.remove();
    },3000)
})





