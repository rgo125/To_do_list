import taskObjects from "./TaskObjects.js";
import jsonEditor from "./JSONEditor.js";
import "./styles.css";

class DOM_Editor{
    constructor(){
        this.taskMap  = new WeakMap();
        this.noteMap = new WeakMap();
        this.popupForm = document.getElementById("popupForm");
        this.taskForm = popupForm.querySelector('#taskForm');

        this.newProjectButton = document.getElementById("newProj");

        console.log("working");

        this.newProjectButton.addEventListener('click', () => {
            this.newProject();
        });

        this.initialize();
        
    }

    initialize(){
        let myProjects = jsonEditor.read();
        this.populateProjects(myProjects, null);
    }

    populateProjects(myProjects, parentDiv){
        for(let i = 0; i < myProjects.length; i++){
            let taskItem = myProjects[i];
            let div;
            if(!parentDiv){
                let loadedProject = taskObjects.makeProject(taskItem.id);
                div = this.publishProject(loadedProject, taskItem.title, taskItem.description, taskItem.notes);
            }
            else{
                let parentTask = this.taskMap.get(parentDiv);
                let loadedTask = taskObjects.makeSubtask(parentTask, taskItem.id);
                div = this.publishTask(loadedTask, parentDiv, taskItem.title, taskItem.description, taskItem.notes);
            }

            this.populateProjects(taskItem.subtasks, div);
        }
    }

    

    newProject(){
        console.log("NEW PROJECT");
        let loadedProject = taskObjects.makeProject();
        this.popupForm.showModal();
        let notes = [];

        this.handleSubmit = (event) => {
            console.log('handleSubmit called with:', event);
            event.preventDefault();
            this.publishProject(loadedProject, 
                this.taskForm.querySelector("#title").value,
                this.taskForm.querySelector("#descr").value, 
                notes);
            this.taskForm.removeEventListener('submit', this.handleSubmit);
        };

        this.taskForm.addEventListener('submit', this.handleSubmit);
    }

    newSubtask(parentDiv){
        let parentTask = this.taskMap.get(parentDiv);
        let loadedTask = taskObjects.makeSubtask(parentTask);
        this.popupForm.showModal();
        let notes = [];

        this.handleSubmit = (event) => {
            event.preventDefault();
            this.publishTask(loadedTask, parentDiv, 
                this.taskForm.querySelector("#title").value,
                this.taskForm.querySelector("#descr").value,
                notes);
            this.taskForm.removeEventListener('submit', this.handleSubmit)
        };

        this.taskForm.addEventListener('submit', this.handleSubmit);
    }

    editTask(div){
        this.popupForm.showModal();
        this.taskForm.querySelector("#title").value = this.taskMap.get(div).getTitle;
        this.taskForm.querySelector("#descr").value = this.taskMap.get(div).getDescr;

        this.handleSubmit = (event) => {
            event.preventDefault();
            this.publishEdit(div, 
                this.taskForm.querySelector("#title").value,
                this.taskForm.querySelector("#descr").value);
            this.taskForm.removeEventListener('submit', this.handleSubmit)
        };

        this.taskForm.addEventListener('submit', this.handleSubmit);
    }

    changeTitle(task, title){
        task.changeTitle(title);
    }

    changeDescription(task, description){
        task.changeDescription(description);
    }

    publishProject(project, title, descr, notes){
        const projElem = document.createElement("div");
        projElem.className = "project";
        this.publishElems(project, projElem, title, descr, notes);
        document.getElementById("content").appendChild(projElem);
        this.coupleItems(projElem, project);
        this.taskForm.reset();
        this.popupForm.close();
        return projElem;
    }

    publishTask(task, parentDiv, title, descr, notes){
        const taskElem = document.createElement("li");
        taskElem.className = "subtask";
        this.publishElems(task, taskElem, title, descr, notes);
        parentDiv.appendChild(taskElem);
        this.coupleItems(taskElem, task);
        this.taskForm.reset();
        this.popupForm.close();
        return taskElem;
    }

    publishEdit(div, title, descr){
        let loadedTask = this.taskMap.get(div);
        this.changeTitle(loadedTask, title);
        this.changeDescription(loadedTask, descr);
        let titleElem = div.querySelector("#myTitle");
        let descrElem = div.querySelector("#myDescr");
        titleElem.textContent = title;
        descrElem.textContent = descr;
        taskObjects.publish();
        this.taskForm.reset();
        this.popupForm.close();
    }

    addNoteToTask(task, note){
        task.addNote(note);
        taskObjects.publish();
    }

    addNoteToDiv(div, note, task, noteIndex){
        const noteDiv = document.createElement("div");
        const noteItem = document.createElement("li");
        const deleteButton = document.createElement("button");
        const editButton = document.createElement("button");

        let myNoteIndex;
        if(typeof noteIndex !== "undefined"){
            console.log("shouldn't be here");
            task.replaceNote(noteIndex, note)
            taskObjects.publish();
            myNoteIndex = noteIndex;
        }
        else{
            console.log("should be here");
            myNoteIndex = task.getNotesLen();
        }
        console.log("NOTE IND: " + myNoteIndex);
        this.noteMap.set(noteDiv, myNoteIndex);

        deleteButton.textContent = "Delete";
        editButton.textContent = "Edit";
        
        deleteButton.addEventListener('click', (event) => {
            this.deleteNote(noteDiv, task, myNoteIndex);
        });

        editButton.addEventListener("click", (event) => {
            this.editNotePopUp(note, noteDiv, task);
        });

        noteItem.textContent = note;

        noteDiv.appendChild(noteItem);
        noteDiv.appendChild(deleteButton);
        noteDiv.appendChild(editButton);
        div.appendChild(noteDiv);
    }

    deleteNote(noteDiv, task, index){
        task.deleteNote(index);
        this.noteMap.delete(noteDiv);
        noteDiv.remove();
    }

    editNotePopUp(note, noteDiv, task){
        const editNoteForm = document.createElement("form");
        editNoteForm.method = "dialog";
        const input = document.createElement("input");
        input.name = "newNote";
        input.id = "newNote";
        input.type = "text";
        input.value = note;
        editNoteForm.appendChild(input);

        const submit = document.createElement("input");
        submit.type = "submit";
        submit.id = "submit";
        submit.value = "OK"
        editNoteForm.appendChild(submit);

        let noteIndex = this.noteMap.get(noteDiv);
        console.log("NOTE INDEX: " + noteIndex);

        editNoteForm.addEventListener("submit", (event) => {
            event.preventDefault();
            this.changeNote(input.value, editNoteForm, noteIndex, task);
        });

        this.noteMap.delete(noteDiv);
        noteDiv.replaceWith(editNoteForm);
    }

    changeNote(note, noteForm, noteIndex, task){
        console.log("CHANGE NOTE: " + noteIndex);
        let newNoteDiv = this.notesContent();
        this.addNoteToDiv(newNoteDiv, note, task, noteIndex);
        noteForm.replaceWith(newNoteDiv);
    }

    notesContent(){
        const notesDiv = document.createElement("div");
        notesDiv.id = "notesContent";
        return notesDiv;
    }

    notesForm(){
        const newNoteForm = document.createElement("form");
        newNoteForm.method = "dialog";
        const label = document.createElement("label");
        label.textContent = "New Note:"
        const input = document.createElement("input");
        input.name = "note";
        input.id = "note";
        input.type = "text";
        label.appendChild(input);
        newNoteForm.appendChild(label);
        const submit = document.createElement("input");
        submit.type = "submit";
        submit.id = "submit";
        submit.value = "Add Note"
        newNoteForm.appendChild(submit);
        return newNoteForm;
    }

    createNotesPopUp(task, notes){
        const notesPopUp = document.createElement("dialog");
        notesPopUp.id = "notesPopUp";
        const notesDiv = this.notesContent();
        const newNoteForm = this.notesForm();
        notesPopUp.appendChild(notesDiv);
        notesPopUp.appendChild(newNoteForm);

        let handleAddNote = (event) => {
            event.preventDefault();
            this.addNoteToTask(task, newNoteForm.querySelector("#note").value);
            this.addNoteToDiv(notesDiv, newNoteForm.querySelector("#note").value, task);
            newNoteForm.reset();
        };

        newNoteForm.addEventListener("submit", handleAddNote);
        document.body.prepend(notesPopUp);
        
        const doneButton = document.createElement("button");
        doneButton.textContent = "Done";

        let handleDone = (event) => {
            notesPopUp.close();
        }

        doneButton.addEventListener("click", handleDone);
        notesPopUp.appendChild(doneButton);

        for(let i = 0; i < notes.length; i++){
            this.addNoteToTask(task, notes[i]);
            this.addNoteToDiv(notesDiv, notes[i], task);
        }

        notesPopUp.close();
        return notesPopUp;
    }

    dropDownFunctionality(parentDiv){
        console.log("children length: " + parentDiv.children.length);
        for(let i = 0; i < parentDiv.children.length; i++){
            let child = parentDiv.children[i];
            console.log(child.id);
            if(child.id === "addTaskDiv" || child.className === "subtask"){
                let style = getComputedStyle(child);
                if(style.display === "none"){
                    child.style.display = "flex";
                    child.style.flexDirection = "column";
                }
                else{
                    child.style.display = "none";
                }
            }
        }
    }

    publishElems(task, projElem, title, descr, notes){
        const dropDownDiv = document.createElement("div");
        dropDownDiv.id = "dropDownDiv";

        const dropDownButton = document.createElement("button");
        dropDownButton.id = "dropDown";

        dropDownButton.addEventListener('click', (event) => {
            this.dropDownFunctionality(projElem);
        });

        this.changeTitle(task, title);
        this.changeDescription(task, descr);

        const headerDiv = document.createElement("div");
        headerDiv.id = "headerDiv";

        const titleElem = document.createElement("h1");
        titleElem.id = "myTitle";

        const descrElem = document.createElement("h2");
        descrElem.id = "myDescr";

        const addTaskDiv = document.createElement("p");
        addTaskDiv.id = "addTaskDiv";

        //also add a checkbox and notes
        const notesPopUp = this.createNotesPopUp(task, notes);
        const notesButton = document.createElement("button");

        const addTask = document.createElement("button");
        //set add new task class here with a plus sign
        const deleteTask = document.createElement("button");
        const editButton = document.createElement("button");

        deleteTask.id = "deleteTask";

        addTask.textContent = "Add new subtask +";
        addTask.id = "addTask";

        editButton.id = "editButton";

        notesButton.textContent = "Notes";
        notesButton.id = "notesButton";
        
        addTask.addEventListener('click', () => {
            this.newSubtask(projElem);
        }); //add event listener to button that calls on newSubtask method

        deleteTask.addEventListener('click', () => {
            this.deleteTask(projElem);
        });

        editButton.addEventListener('click', () => {
            this.editTask(projElem);
        });

        notesButton.addEventListener('click', () => {
            notesPopUp.showModal();
        });

        titleElem.textContent = task.getTitle;
        descrElem.textContent = task.getDescr;
        dropDownDiv.appendChild(dropDownButton);
        headerDiv.appendChild(dropDownDiv);
        dropDownDiv.appendChild(titleElem);
        headerDiv.appendChild(descrElem);
        projElem.appendChild(headerDiv);
        projElem.appendChild(addTaskDiv);
        addTaskDiv.appendChild(addTask);
        titleElem.appendChild(deleteTask);
        titleElem.appendChild(editButton);
        titleElem.appendChild(notesButton);
        taskObjects.publish();
    }

    deleteTask(div){
        let task = this.taskMap.get(div);
        task.deleteTask();
        this.taskMap.delete(div);
        div.remove();
        taskObjects.publish();
    }

    coupleItems(div, task){
        this.taskMap.set(div, task);
    }
}

export default {DOM_Editor};




