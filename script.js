// variables:
let Nb_checkbox = 0;
let save = {}; // today's tasks and their status (checked / unchecked)

// Elements
const TaskcheckboxesDiv = document.getElementById("TaskcheckboxesDiv");
const progress = document.getElementById("progress");
const progress_text = document.getElementById("progress-text")

const LoadingScreenDIV = document.getElementById("DIV_LoadingScreen")
const loadingScreen_text = document.getElementById("LoadingScreen_text")

const SavePannel = document.getElementById("DIV_savePannel");
const ChooseFile_Info_Pannel = document.getElementById("DIV_ChooseFile_Info");
const ChooseFileInput = document.getElementById("INP_ChooseFile");
// save Progress info from all days
let progressHistory = []

//============== Page Loading Function ===================

let dots;
const Loading = setInterval(() => {
    // 1, 2, 3, 0, 1, 2, 3, 0...
    dots = (dots + 1) % 4;
    loadingScreen_text.textContent = "Loading" + ".".repeat(dots);

    if (document.readyState === "complete") {
        // stops when the page is loaded
        clearInterval(Loading);
        LoadingScreenDIV.style.display = "none";
        // __________________________________________
        //    what happends when loading finished
        //    ---> import progress to progressHistory
        //progressHistory = JSON.parse()


        //____________________________________________
        LoadTaskData(); // so you dont have to press LoadRecent every time
    }
}, 400); // changes every 400 ms

// =============Note task names : done, not done, total============
function TaskNames() {
    // note task names in list
    const checkboxes = TaskcheckboxesDiv.querySelectorAll("input[type='checkbox']");
    const tasks = Array.from(checkboxes).map(checkbox => {
        return checkbox.nextElementSibling.textContent.trim();
    });

    return tasks;
}
function DoneTaskNames(){
    // note done task names in list
    const checkboxes = TaskcheckboxesDiv.querySelectorAll("input[type='checkbox']:checked");
    const tasks = Array.from(checkboxes).map(checkbox => {
        return checkbox.nextElementSibling.textContent.trim();
    });
    return tasks;
}   
function NotDoneTaskNames(){
    // note done task names in list
    const checkboxes = TaskcheckboxesDiv.querySelectorAll("input[type='checkbox']:not(:checked)");
    const tasks = Array.from(checkboxes).map(checkbox => {
        return checkbox.nextElementSibling.textContent.trim();
    });
    return tasks;
}
// ====================================================================


function addCheckbox(taskName, isChecked = false) { 
    // reate div for 1 row
    const row = document.createElement("div");
    row.className = "DIV_TaskRow";
    
    // Create a new checkbox
    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.className = "CheckingBox"
    checkbox.checked = isChecked;

    // Create a label
    const label = document.createElement("label");
    label.textContent = taskName ?? prompt("Enter Task Name: ");
    label.className = "TaskText"

    // create deleteLabelbutton
    const deleteTask = document.createElement("input");
    deleteTask.type = "button";
    deleteTask.value = "x";
    deleteTask.className = "BTN_deleteTask";

    // Add the 3 elements to the row
    row.appendChild(checkbox);
    row.appendChild(label);
    row.appendChild(deleteTask);

    TaskcheckboxesDiv.appendChild(row);
    
    // buttons down event
    
    checkbox.addEventListener("change", updateProgress);
    
    deleteTask.addEventListener("click", () => {
        row.remove();   
        updateProgress();
    });
    updateProgress();
}

function updateProgress() {
    const checkboxes = TaskcheckboxesDiv.querySelectorAll(
        'input[type="checkbox"]' 
        // use exemle above, instead of document.querySelectorAll
        // so if TaskcheckboxesDiv change name no need change all code
    );

    const total = checkboxes.length;

    const completed = TaskcheckboxesDiv.querySelectorAll(
        'input[type="checkbox"]:checked'
    ).length;

    if (total === 0) {
    percentage = 0; // Évite de diviser par 0 (ce qui donnerait une erreur "NaN")
    } else {
    percentage = (completed / total) * 100;
    }

    progress.style.width = percentage + "%";

    progress_text.textContent =
        "Task Progress : " + Math.round(percentage) + "% completed";


    // automatically save content
    SaveProgression();
}
function LoadTaskData(){
    let data = readTasks();   // our own copy, nobody changes it

    if (data === null) {
        alert("Nothing to load, you haven't saved anything yet.");
        return;
    }

    TaskcheckboxesDiv.innerHTML = "";

    data.TasksDone.forEach(taskName => addCheckbox(taskName, true));
    data.TasksNotDone.forEach(taskName => addCheckbox(taskName, false));
}

function storeTasks(){
    localStorage.setItem("Tasks" ,JSON.stringify(save));   
}
function readTasks(){
    return JSON.parse(localStorage.getItem("Tasks"));
}
function SaveProgression() {
    // =========== get task percentage =========
    const total = TaskcheckboxesDiv.querySelectorAll(
        'input[type="checkbox"]'
    ).length;
    const completed = TaskcheckboxesDiv.querySelectorAll(
        'input[type="checkbox"]:checked'
    ).length;

    let percentage = 0;
    if (total > 0) {
        percentage = Math.round((completed / total) * 100);
    }
    // ===========================================
    // ========= Definition of "save"=========
    
    save = {
        date: new Date().toISOString(),
        TasksCompletedPercentage: percentage,
        TasksDone: DoneTaskNames(),
        TasksNotDone: NotDoneTaskNames()
    };

    storeTasks();
    console.log(save);
}

//================= Submit For Today Pannel ============

function OpenSavePannel(){
    SavePannel.style.display = "flex";
}
function CloseSavePannel(){
    SavePannel.style.display = "none";
}
function Open_ChooseFile_Info_Pannel(){
    ChooseFile_Info_Pannel.style.display = "flex";
    ChooseFile_Info_Pannel.parentElement.style.display = "flex";
}
function Close_ChooseFile_Info_Pannel(){
    ChooseFile_Info_Pannel.style.display = "none";
    ChooseFile_Info_Pannel.parentElement.style.display = "none";
}

// ===============================JSON saving ====================

/* automatically sets the ProgressHistory.json to the var progressHistory
async = "this function does some slow work, and it can wait for it."
just so it doesnt block all the rest of Javascript scripts (page freeze) */
async function PrepareJson() {
    const file = ChooseFileInput.files[0];
    if (!file) return;

    try {
        const text = await file.text();
        progressHistory = JSON.parse(text);
        console.log(progressHistory);
    } catch (error) {
        alert("This file is not a valid JSON file.");
    }
}
// runs PrepareJson when the user picks a file
ChooseFileInput.addEventListener("change", PrepareJson);

// downloads "ProgressHistory.json" from progressHistory
function downloadJson(){
    const ProgressHistory = JSON.stringify(progressHistory, null, 2);

    // Create JSON file
    const blob = new Blob([ProgressHistory], {
        type: "application/json"
    });

    // Create download link
    const link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.download = "ProgressHistory.json"; 

    // Trigger download
    link.click();

    // Clean up
    URL.revokeObjectURL(link.href);
}
//=================================================================

function SubmitForToday() {
    // ----------- Add save (today) to all days data --------------
    PrepareJson();

    // Note : progresshistory = dayly info / day + date of ALL days
    /*
    progressHistory = [
        save(day1){date: , progress: };
        save(day2){date: , progress: };
        save(day3){date: , progress: };
        save(day4){date: , progress: };
    ]
    */
    // detail : findIndex returns -1 when doesnt find anything
    // Get today's date

    let today = new Date().toISOString().split("T")[0];

    // Search for today's existing record
    let existingIndex = progressHistory.findIndex(task =>
        task.date.split("T")[0] === today
    );
    if (existingIndex !== -1) {
        // Replace today's record if tere already is a record today
        progressHistory[existingIndex] = save; // save = date: date + Taskcompleted: %
    } else {
        // Add a new record if no already made record today
        progressHistory.push(save);
    }
    //-------------------------------------------------------------
    downloadJson();
}
