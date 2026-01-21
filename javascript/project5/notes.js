const notepad=document.querySelector(".notepad");
const createbtn=document.querySelector(".btn");


createbtn.addEventListener("click",()=>{
   const note =document.createElement("div");
   note.className="note";

   const text=document.createElement("p");
   text.className="note-text";
   text.contentEditable=true;

   const img=document.createElement("img");
   img.src="images5/images/delete.png";
   Image.className="delete-icon";

   img.addEventListener("click",()=>{
    note.remove();
   });

   note.appendChild(text);
   note.appendChild(img);
   notepad.appendChild(note);

})