# To-do list

## Overview

This a JavaScript-based task and project management interface that dynamically manipulates the DOM to create, edit, and organize projects, subtasks, and notes.  
`DOM_Editor` integrates with `TaskObjects` and `JSONEditor` modules to store and retrieve data, supporting a persistent and interactive task structure.

## Features

- **Create and Manage Projects**  
  Add new projects dynamically through a popup form interface.

- **Subtask Hierarchy**  
  Each project can contain multiple levels of subtasks, allowing nested task management.

- **Task Editing**  
  Edit task titles and descriptions through an interactive modal form.

- **Notes Management**  
  Add, edit, and delete notes associated with any project or task via a dedicated popup interface.

- **Persistent Data**  
  Projects and subtasks are read and written through `jsonEditor`, ensuring task data persists between sessions.

- **Expandable/Collapsible Tasks**  
  Toggle visibility of subtasks within projects using dropdown functionality.

## Project Structure
**src/**<br><br>
**TaskObjects.js**- Handles logic and structure for tasks and subtasks<br><br>
**JSONEditor.js**- Manages JSON read/write operations<br><br>
**DOM_Editor.js**- Main DOM manipulation and UI control logic 


## How It Works

### Initialization

When instantiated, the `DOM_Editor` class:
1. Loads existing project data using `jsonEditor`.
2. Populates the DOM with projects and subtasks.
3. Binds event handlers to UI elements like buttons and forms.

### Creating a Project

1. Click the **New Project** button.  
2. A modal form appears prompting for a title and description.  
3. Submit the form to create and display a new project.

### Adding Subtasks

Each project or task includes an **Add new subtask +** button.  
Clicking it opens the modal form to create a nested subtask under the parent task.

### Managing Notes

- Click the **Notes** button on any task to open a dialog for viewing or adding notes.  
- Notes can be edited or deleted inline.  
- All changes are synced via `taskObjects.publish()`.

### Editing and Deleting Tasks

- **Edit:** Opens a popup form pre-filled with the task’s title and description.  
- **Delete:** Removes the selected task or subtask from both the DOM and data model.

### Dropdown Functionality

Each project or task includes a dropdown toggle to expand or collapse its child elements, such as subtasks and forms.

## Requirements

- **Environment:** Runs in a modern browser environment (ES6+).  
- **Dependencies:**  
  - `TaskObjects.js`  
  - `JSONEditor.js`

## Usage

Just open the terminal and run the following command:

```javascript
npx webpack serve






