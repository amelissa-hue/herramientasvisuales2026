const { json } = require("body-parser");

function setDataUserElement(user){
 let dataUser=document.getElementById("data-user"); 
 if(dataUser){

    dataUser.textContent= JSON.stringify(user, null, 2); 
 } 
}

async function fetchUser(){

    try{
       const respuesta =await fetch ( "http://localhost3000/user"); 
       const data=await respuesta.json();
       setDataUserElement(data);
       console.log("data",data)

    }catch(error){
     console.log("Errror al obtener datos",error) 

    }

}
fetchUser()