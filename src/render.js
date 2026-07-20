const total_tasks_span = document.querySelector("#total_tasks")
const completed_tasks_span = document.querySelector("#completed_tasks")

function renderTask(id, title, isCompleted) {

    if (!isUUID(id)) {throw new TypeError("id should be a UUID.")}
    if (typeof title !== "string") {throw new TypeError("Title should be a string.")}
    if (typeof isCompleted !== "boolean") {throw new TypeError("is_completed should be a boolean.")}
    
    
    return `
<div class="task" data-task-id="${id}" draggable="true">
    <input class="task-title-field" value="${title}"></input>
    <div>
        <input class="task-checkbox" type="checkbox" ${isCompleted ? "checked" : ""}>
        <hr>
        <button class="delete-btn">Delete</button>
    </div>
</div>`
}

function renderCounters() {
    const completedCount = tasksArray.filter(task => task.isCompleted).length
    total_tasks_span.textContent = `total tasks: ${tasksArray.length}`
    completed_tasks_span.textContent = `completed tasks: ${completedCount}`
}

function renderTasks(tasksToRender) {
    
    if (!Array.isArray(tasksToRender)) {
        throw new TypeError("tasks should be a list.")
    }

    let allTasks = ''
    for (const task of tasksToRender) {
        allTasks += renderTask(
            task.id,
            task.title,
            Boolean(task.isCompleted)
        )
    }

    task_section.innerHTML = allTasks
    renderCounters()
    save_tasks()
}