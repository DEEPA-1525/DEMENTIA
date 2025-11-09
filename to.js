const inputbox = document.getElementById("inputbox");
const listcontainer = document.getElementById("listcontainer");

function addTask() {
    if (inputbox.value.trim() === "") {
        alert("Please enter a task.");
    } else {
        let li = document.createElement("li");
        li.innerText = inputbox.value;
        listcontainer.appendChild(li);
        inputbox.value = "";
        let span=document.createElement("span");
        span.innerHTML="\u00d7";
        li.appendChild(span);    
    }
    inputbox.value= "";
    savaData()
}
listcontainer.addEventListener("click", function(e) {
    if (e.target.tagName === "LI") {
        e.target.classList.toggle("checked");
    } else if (e.target.tagName === "SPAN") {
        e.target.parentElement.remove();
    }
}, false);

function savaData() {
    localStorage.setItem("data", listcontainer.innerHTML);

}
function showTask() {
    listcontainer.innerHTML = localStorage.getItem("data");
}
 showTask()
