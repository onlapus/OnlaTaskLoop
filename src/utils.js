function load_tasks() {
    const tasks_string = localStorage.getItem("tasks")
    if (tasks_string == null) {
        return []
    } 
    tasksArray = JSON.parse(tasks_string)
}

function save_tasks() {
    localStorage.setItem("tasks", JSON.stringify(tasksArray))
}

function isUUID(value) {
    return typeof value === "string" &&
        /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(value);
}

function addTask() {
    addNewTaskToArray("New Task")
    renderTasks(filterAccordingly())
}