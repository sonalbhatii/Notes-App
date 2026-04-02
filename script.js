const notescontainer = document.querySelector(".notes-container"); 
const createBtn = document.querySelector("#add-note-btn"); 
let notes = document.querySelectorAll(".input-box");

function shownotes(){
    if(localStorage.getItem("notes")){
        notescontainer.innerHTML = localStorage.getItem("notes");
    }
}
shownotes();
 
 function updatestorage(params) {
    localStorage.setItem("notes", notescontainer.innerHTML); 
 }

createBtn.addEventListener("click", ()=>{
     let inputBox = document.createElement("p");
     let img = document.createElement("img");
     
     inputBox.className= "input-box";
     inputBox.setAttribute("contenteditable", "true");
     
     img.src = "delete.png";
     img.className = "delete-btn";
   
        inputBox.appendChild(img);
        notescontainer.appendChild(inputBox);       
})

notescontainer.addEventListener("click", function(e){
    if(e.target.tagName === "IMG"){
        e.target.parentElement.remove();
        updatestorage();
    }
    else if(e.target.tagName === "P"){
        notes = document.querySelectorAll(".input-box");
        notes.forEach(nt => {
            nt.onkeyup = function(){
                updatestorage();
            }
        })
    }
});