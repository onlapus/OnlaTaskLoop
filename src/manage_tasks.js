function addNewTaskToArray(title, isCompleted=false, index=null) {
    if (typeof title !== "string") {throw new TypeError("Title should be a string.")}
    if (typeof isCompleted !== "boolean") {throw new TypeError("is_completed should be a boolean.")}
    
    const task = {
        id: crypto.randomUUID(),
        title: title,
        isCompleted: isCompleted,
    }

    if (index !== null && index >= 0) {
        tasksArray.splice(index, 0, task);
    } else {
        tasksArray.push(task);
    }
}

function deleteTask(id) {
    if (!isUUID(id)) {throw TypeError("id should be a UUID.")}

    tasksArray = tasksArray.filter(task => task.id !== id)
}

function reorderTasks(draggedId, targetId) {
    const draggedIndex = tasksArray.findIndex(t => t.id === draggedId)
    const targetIndex = tasksArray.findIndex(t => t.id === targetId)

    if (draggedIndex === -1 || targetIndex === -1) return;

    const draggedTask = tasksArray.splice(draggedIndex, 1)[0]

    tasksArray.splice(targetIndex, 0, draggedTask)
    
}