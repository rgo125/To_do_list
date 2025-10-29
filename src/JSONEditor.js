function write(projects){
    const jsonString = JSON.stringify(projects, null, 2);
    localStorage.setItem("projects", jsonString);
    console.log(jsonString);
}

function read(json){
    console.log("reading json");
    const savedProjects = localStorage.getItem("projects");
    console.log("got projects");
    let projectsArray = [];
    if(savedProjects){
        projectsArray = JSON.parse(savedProjects);
        console.log("parsed json");
    }
    console.log(projectsArray.length);
    return projectsArray;
}

export default {write, read};