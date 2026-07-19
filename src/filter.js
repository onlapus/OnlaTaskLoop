const FilterStatus = Object.freeze({
    ALL: "all",
    ACTIVE: "active",
    COMPLETED: "completed",
})

let current_applied_filter = FilterStatus.ALL


function filterAccordingly() {
    switch (current_applied_filter) {
        case FilterStatus.ALL: return ActiveTasksFirst();
        case FilterStatus.ACTIVE: return filterActiveTasks();
        case FilterStatus.COMPLETED: return filterCompletedTasks();
        default: return tasksArray;
    }
}

function ActiveTasksFirst() {
    return tasksArray.sort((a, b) => a.isCompleted - b.isCompleted)
}

function filterActiveTasks() {
    return tasksArray.filter(task => task.isCompleted == false)
}

function filterCompletedTasks() {
    return tasksArray.filter(task => task.isCompleted == true)
}
