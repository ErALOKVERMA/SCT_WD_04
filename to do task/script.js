function addTask(){
let task=document.getElementById("task").value;
let date=document.getElementById("date").value;
let time=document.getElementById("time").value;
if(task==""){
    alert("Enter Task");
    return;
}
let li=document.createElement("li");
li.innerHTML=`
<span>${task}<br>${date} ${time}</span>
<div>
<button onclick="completeTask(this)">Pending</button>
<button onclick="editTask(this)">Edit</button>
<button onclick="deleteTask(this)">Delete</button>
</div>
`;
document.getElementById("list").appendChild(li);
document.getElementById("task").value="";
document.getElementById("date").value="";
document.getElementById("time").value="";
}
function completeTask(btn){
const li = btn.parentElement.parentElement;
li.classList.toggle("completed");
if (li.classList.contains("completed")) {
    btn.textContent = "Completed";
} else {
    btn.textContent = "Pending";
}
}
function deleteTask(btn){
btn.parentElement.parentElement.remove();
}
function editTask(btn){
let li=btn.parentElement.parentElement;
let text=li.querySelector("span").innerText;
let newTask=prompt("Edit Task",text);
if(newTask){
li.querySelector("span").innerText=newTask;
}
}