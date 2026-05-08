let button=document.querySelector("#btn");
let slider=document.querySelector("#select");
let labell=document.querySelector("#label");
slider.addEventListener("input",()=>
{
    labell.textContent=slider.value;

})

labell.textContent=slider.value;

 function clicking (event) {
    let text= document.querySelector('#box1');
    let password='';

    let capital=document.querySelector("#capital").checked;
   let small=document.querySelector("#small").checked;
   let number=document.querySelector("#number").checked;
   let symbol=document.querySelector("#symbol").checked;
   let at=document.querySelector("#at").checked;
  let chars="";

   if(capital){
   chars+='ABCDEFGHIJKLMNOPQRSTUVWXYZ';
   }
 if(small){
   chars+='abcdefghijklmnopqrstuvwxyz';
   }
    if(number){
   chars+= '0123456789';
   }
    if(symbol){
   chars+='!#$%^&*()_{}';
   }
    if(at){
   chars+="@";
   }

   if(chars.length ==0){
    text.textContent="please select any one condition "
   }

    for(let i=0;i<slider.value;i++){
      password += chars.charAt(Math.floor(Math.random() * chars.length));
    }
   text.textContent=password;


   
}

button.addEventListener("click",clicking);
