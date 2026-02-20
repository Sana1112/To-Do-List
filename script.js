function addTodo(){
        
    console.log("ABC");

    const todoInput = document.getElementById("todo");
    const todoText = todoInput.value.trim();

    if (todoText !== ""){
        const listItem = document.createElement("div");
        listItem.className = "listItem";
        listItem.innerHTML = todoText;
        listItem.addEventListener("click",function(){
        listItem.remove();
        });
    document.getElementById("list").appendChild(listItem);
    todoInput.value = "";           
    }
}

window.addEventListener("load",function(){

     document.getElementById("submit").addEventListener("click",addTodo);
     document.getElementById("todo").addEventListener("keypress",function(event){
     if (event.key === 'Enter') {
         addTodo();                        
     } 
     });
});
