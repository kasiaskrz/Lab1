// initializing the array
let Tasks = [];

// function to add task to the tasks array
let addTask = (task) => {

    // message indicating task has been added
    Tasks.push(task);
    console.log("Task " + task + " has been added.");

}

// calling the function to add task to the array
addTask("College");

// loop through all the array
// and print the current index
let listOfTasks = () => {
    for (let i = 0; i < Tasks.length; i++) {
        console.log(Tasks[i]);
    }
}

// adding the arguments to array
addTask("Sleep");
addTask("Read");

listOfTasks();

// function deleting tasks from the array
let deleteTasks = (task)=> {
    let index = Tasks.indexOf(task);
if (index > -1) {
    Tasks.splice(index, 1);
    console.log(task + " task has been removed");
    } else {
        console.log(task + " was not found.");
    }
    console.log("Number of tasks in my Tasks is " + Tasks.length);
    
}

// calling a function to delete task from the array, if task was found
deleteTasks("Work");
deleteTasks("Sleep");

listOfTasks();



