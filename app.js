let todoCol = document.querySelector('#todo')
let doingCol = document.querySelector('#doing')
let doneCol = document.querySelector('#done')

let addTaskBtn = document.querySelector('.add-task')
let addNewTask = document.querySelector('.addTaskBtn')
let modal = document.querySelector('.addTaskModal')

let taskElement = null
let tasks = document.querySelectorAll('.task')

tasks.forEach(task => {
    task.addEventListener('drag', ()=>{
        taskElement = task;
    })
});

function createTask(taskValue, taskDesc, column = todoCol){
    let div = document.createElement('div')
    div.classList.add('task')
    div.setAttribute('draggable', 'true')

    div.innerHTML = `<h2>${taskValue}</h2>
                     <p class="task-desc">${taskDesc}</p>
                     <button type="button" class="del-task">Delete</button>`

    column.appendChild(div)

    modal.classList.remove('open')
    document.querySelector('#titleInput').value = ''
    document.querySelector('#descInput').value = ''
    
    div.addEventListener('drag', ()=>{
        taskElement = div
    })

    const delTask = div.querySelector('.del-task')
    delTask.addEventListener('click', ()=>{
        div.remove()
        saveTask()
    })
}

function saveTask(){
    let taskData = {}

    /* Column Count */
    let cols = [todoCol,doingCol,doneCol]  
    cols.forEach((col)=>{

        let tasks = col.querySelectorAll('.task')

        let colCount = col.querySelector('.column-count')
        colCount.innerText = tasks.length

        /* Save Tasks in JSON format in LocalStorage*/
        taskData[col.id] = Array.from(tasks).map(t =>{
            return{
                title: t.querySelector('h2').innerText,
                desc: t.querySelector('p').innerText
            }
        })
    })

    localStorage.setItem('tasks', JSON.stringify(taskData))
}

function loadTask(){
    let data = JSON.parse(localStorage.getItem('tasks'))

    if(!data) return

    for(col in data){
        const column = document.querySelector(`#${col}`);

        data[col].forEach(task =>{
            createTask(task.title, task.desc, column)
        })
    }

    saveTask()
}

function taskDrag(column){

    column.addEventListener('dragenter', (e)=>{
        e.preventDefault()
        e.currentTarget.classList.add('active_task')
    })

    column.addEventListener('dragleave', (e)=>{
        e.preventDefault()
        e.currentTarget.classList.remove('active_task')
    })

    column.addEventListener('dragover', (e)=>{
        e.preventDefault()
    })

    column.addEventListener('drop', (e)=>{
        e.preventDefault()
        e.currentTarget.classList.remove('active_task')

        column.appendChild(taskElement)

        saveTask()
    })

}

taskDrag(todoCol);
taskDrag(doingCol);
taskDrag(doneCol);

addNewTask.addEventListener('click', ()=>{
    let taskValue = document.querySelector('#titleInput').value.trim()
    let taskDesc = document.querySelector('#descInput').value.trim()

    createTask(taskValue, taskDesc)
    saveTask()
})

addTaskBtn.addEventListener('click', ()=>{
    modal.classList.toggle('open')

    let modalOverlay = document.querySelector('.modalOverlay')

    modalOverlay.addEventListener('click', ()=>{
        modal.classList.remove('open')
    })
})

loadTask()