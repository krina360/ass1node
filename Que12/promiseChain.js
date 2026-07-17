// Task 1
function task1() {
    return new Promise((resolve) => {
        setTimeout(() => {
            console.log("Task 1 completed");
            resolve("Data from Task 1");
        }, 1000);
    });
}

// Task 2 depends on Task 1
function task2(data) {
    return new Promise((resolve) => {
        setTimeout(() => {
            console.log("Task 2 completed using:", data);
            resolve("Data from Task 2");
        }, 1000);
    });
}

// Task 3 depends on Task 2
function task3(data) {
    return new Promise((resolve) => {
        setTimeout(() => {
            console.log("Task 3 completed using:", data);
            resolve("All tasks completed");
        }, 1000);
    });
}


// Chained Promises
task1()
    .then((result1) => {
        return task2(result1);
    })
    .then((result2) => {
        return task3(result2);
    })
    .then((result3) => {
        console.log(result3);
    })
    .catch((error) => {
        console.log("Error:", error);
    });