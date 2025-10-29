import JSONEditor from "./JSONEditor";

var projects = [];
let idToTaskMap = new Map();


class Task {
    constructor(){
        this.title = "Project " + projects.length;
        this.description = "Description goes here.";
        this.notes = [];
        this.isDone = false;
        this.subtasks = [];
        this.parentID = null;
        this.id = crypto.randomUUID();
    }

    checkbox(){
        if(this.isDone){
            this.isDone = false;
        }
        else{
            this.isDone = true;
        }
    }

    setID(myID){
        this.id = myID;
    }

    setDone(done){
        this.isDone = done;
    }

    addNote(note){
        this.notes.push(note);
    }

    getNotesLen(){
        return this.notes.length - 1;
    }

    replaceNote(index, newNote){
        this.notes[index] = newNote;
    }

    deleteNote(index){
        this.notes.splice(index, 1);
    }

    printNotes(){
        console.log(this.notes);
    }

    addSubTask(subtask){
        this.subtasks.push(subtask);
        subtask.setParent(this.id);
    }

    switchSubTasks(ind1, ind2){
        st1 = this.subtask[ind1];
        st2 = this.subtask[ind2];

        this.subtask[ind1] = st2;
        this.subtask[ind2] = st1;
    }

    changeTitle(myTitle){
        this.title = myTitle;
    }

    changeDescription(myDescription){
        this.description = myDescription;
    }

    setParent(myParentID){
        this.parentID = myParentID;
    }

    deleteTask(){
        if(this.parentID){
            removeFromArray(idToTaskMap.get(this.parentID).subtasks, this);
        }
        else{
            removeFromArray(projects, this);
        }
    }

    get getTitle(){
        return this.title;
    }

    get getDescr(){
        return this.description;
    }
}

function removeFromArray(arr, task){
    const ind = arr.indexOf(task);
    if(ind !== -1){
        arr.splice(ind, 1);
    }
}

function makeProject(id){
    let project = new Task();
    projects.push(project);
    if(id){
        project.setID(id);
    }
    idToTaskMap.set(project.id, project);
    return project;
}

function makeSubtask(parentTask, id){
    let subtask = new Task();
    subtask.changeTitle("Task " + parentTask.subtasks.length);
    if(id){
        subtask.setID(id);
    }
    parentTask.addSubTask(subtask);
    idToTaskMap.set(subtask.id, subtask);
    return subtask;
}


function writeJSON(){
    JSONEditor.write(projects);
}

function publish(){
    writeJSON();
}

export default {Task, makeProject, makeSubtask, publish};


