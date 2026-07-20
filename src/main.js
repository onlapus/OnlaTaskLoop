let tasksArray = []

// task-related buttons
const task_section = document.querySelector("#task_section");
const add_button = document.querySelector("#add_btn");

// filtering buttons
const all_filter_button = document.querySelector("#all_filter_button")
const active_filter_button = document.querySelector("#active_filter_button")
const completed_filter_button = document.querySelector("#completed_filter_button")

let current_aplied_filter_button = all_filter_button

document.addEventListener('DOMContentLoaded', (evnet) => {
    if (task_section) {
        task_section.innerHTML = "";
    }
    
    renderCounters()
    load_tasks()
    renderTasks(filterAccordingly())
    
});

document.addEventListener("change", (event) => {
    // Change task's name 
    if (event.target.classList.contains("task-title-field")) {
        const input_field = event.target;
        const id = event.target.closest(".task").dataset.taskId;

        const originalIndex = tasksArray.findIndex(task => task.id === id);
        const task = tasksArray.find(t => t.id === id);
        const task_compeletion_status = task ? task.isCompleted : false

        deleteTask(id);
        addNewTaskToArray(input_field.value, task_compeletion_status, originalIndex);
        
        renderTasks(filterAccordingly());
    }
    
    // Change task's status
    if (event.target.classList.contains("task-checkbox")) {
        const theNewState = event.target.checked;
        const taskElement = event.target.closest(".task");
        const taskTitle = taskElement.querySelector('.task-title-field').value;
        const id = taskElement.dataset.taskId;
        
        const originalIndex = tasksArray.findIndex(task => task.id === id);
        
        deleteTask(id);
        addNewTaskToArray(taskTitle, theNewState, originalIndex);
        
        renderTasks(filterAccordingly());
    }
});


add_button.addEventListener("click", () => {
    addTask();
});

document.addEventListener('keydown', (event) => {
    if (event.key === 'Enter') {
        if (event.target.classList.contains('task-title-field')) {

            event.target.blur(); 
            return; 
        }
        addTask();
    }
});

document.addEventListener("click", (event) => {
    // delete button
    if (event.target.classList.contains("delete-btn")) {
        const id = event.target.closest(".task").dataset.taskId;

        deleteTask(id)
        renderTasks(filterAccordingly())
    }
    // filter buttons styles
    if (event.target.classList.contains("filter_button")) {
        current_aplied_filter_button.classList.remove("active")
        event.target.classList.add("active")
        current_aplied_filter_button = event.target
    }
});

// task dragging handling
let draggedTaskId = null;

task_section.addEventListener('dragstart', (event) => {
    const taskElement = event.target.closest('.task');
    if (taskElement) {
        draggedTaskId = taskElement.dataset.taskId;
        event.target.classList.add('dragging');
    }
});

task_section.addEventListener('dragend', (event) => {
    const taskElement = event.target.closest('.task');
    if (taskElement) {
        taskElement.classList.remove('dragging')
    }
    draggedTaskId = null
});

task_section.addEventListener('dragover', (event) => {
    event.preventDefault();
});

task_section,addEventListener('drop', (event) => {
    event.preventDefault();
    const targetTaskElement = event.target.closest('.task');

    if (targetTaskElement && draggedTaskId) {
        const targetTaskId = targetTaskElement.dataset.taskId;

        if (draggedTaskId !== targetTaskId) {
            reorderTasks(draggedTaskId, targetTaskId);
            renderTasks(filterAccordingly());
        }
    }
});

// filtering buttons
all_filter_button.addEventListener('click', () => {
    if (current_applied_filter !== FilterStatus.ALL){
        current_applied_filter = FilterStatus.ALL
        renderTasks(filterAccordingly())
    }
});

active_filter_button.addEventListener('click', () => {
    if (current_applied_filter !== FilterStatus.ACTIVE){
        current_applied_filter = FilterStatus.ACTIVE
        renderTasks(filterAccordingly())
    }
});

completed_filter_button.addEventListener('click', () => {
    if (current_applied_filter !== FilterStatus.COMPLETED){
        current_applied_filter = FilterStatus.COMPLETED
        renderTasks(filterAccordingly())
    }
});

