 let inputs=document.querySelectorAll(".input");
 let result=document.querySelector("h3");
 let reset=document.querySelector(".reset");
 let o=true;
const win=[
  [0,1,2],
  [0,3,6],
  [0,4,8],
  [1,4,7],
  [2,5,8],
  [2,4,6],
  [3,4,5],
  [6,7,8]
];
 for(let i=0;i<inputs.length;i++){
    inputs[i].addEventListener("click",so);
    function so(){
        // console.log("hii");
        if(o){
          inputs[i].innerText="O";
          o=false;

        }
        else{
              inputs[i].innerText="x";
              o=true;
              
        }
        // inputs[i].disabled=true;
      winner();
    };
    
 };
 let show=()=>{
result.innerText="winner";
result.classList.remove("show")
 }
 const winner=()=>{
for(let j=0;j<win.length;j++){
  console.log(win[j])
  let [a,b,c]=win[j]
  let pos1val=inputs[a].innerText;
   let pos2val=inputs[b].innerText;
    let pos3val=inputs[c].innerText;
    
    if(pos1val!=""&& pos2val!=""&&pos3val!=""){
      if(pos1val==pos2val&&pos2val==pos3val){
        console.log("winner",pos2val);
        show(pos1val);
      }
    }
}
 };
reset.addEventListener("click",re);
function re(){
   let inputs=document.querySelectorAll(".input");
   for(let i=0;i<inputs.length;i++){
    inputs[i].innerText="";
    inputs[i].disabled = false;  
}
 o = true; // ✅ reset turn to O
   result.innerText = ""; 
};