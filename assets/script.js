const taskInput = document.querySelector('.taskInput')
const searchInput = document.querySelector('.searchInput')
const addBtn = document.querySelector('.addBtn')
const taskList = document.querySelector('.taskList')
const filterSelect = document.getElementById('filterSelect')
const tasks = []

addBtn.addEventListener('click', ()=>{
    const title = taskInput.value.trim();

    if(title){
        tasks.push({title , completed:false});
        taskInput.value = "";
        renderTask();
    }
});

searchInput.addEventListener("input" , renderTask);
filterSelect.addEventListener("change" , renderTask);

function renderTask(){
    taskList.innerHTML = "";
    const searchQuery = searchInput.value.toLowerCase();
    const filterValue = filterSelect.value;
    
    const filterdTask = tasks.filter(task =>
        task.title.toLowerCase().includes(searchQuery))
        .filter(task=>{
        if (filterValue === "done") return task.completed
        if (filterValue === "undone") return !task.completed;
        return true;
    });

    filterdTask.forEach((task , index)=>
    {
    const taskContainer = document.createElement("div");
    const checkBox = document.createElement("input")
    checkBox.type = "checkbox";
    checkBox.checked = task.completed;
    checkBox.addEventListener("change" , ()=>{
        task.completed = checkBox.checked;
            renderTask();
        });
        const taskTitle = document.createElement("span");
    taskTitle.innerText = task.title;
    taskTitle.style.textDecoration = task.completed ? "line-through" : "none";
    taskTitle.style.margin = "0 8px";

    const deleteBtn = document.createElement("button");
    deleteBtn.innerText = "حذف";
    deleteBtn.addEventListener("click", () => {
      tasks.splice(index, 1);
      renderTask();
    });

    taskContainer.appendChild(checkBox);
    taskContainer.appendChild(taskTitle);
    taskContainer.appendChild(deleteBtn);
    taskList.appendChild(taskContainer);
  });

  //  در صورت خالی بودن لیست
  if (filterdTask.length === 0) {
    const empty = document.createElement("p");
    empty.innerText = "هیچ تسکی برای نمایش وجود ندارد.";
    taskList.appendChild(empty);
  }
}
    


