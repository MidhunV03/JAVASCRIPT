$('#dark-toggle').on('click',function(){
    $('body').toggleClass("dark-mode");
    if ($('body').hasClass("dark-mode")) 
    {
        $('#dark-toggle').text('☀️');
    } 
    else {
        $('#dark-toggle').text('🌙');
    }
})

const API = "http://localhost:3000/tasks";
const parent_div = document.getElementById('parent-div');
const currentuser = localStorage.getItem("currentUser");
console.log(currentuser)

document.getElementById("saveTask").addEventListener('click', async function () {

    const title = document.getElementById('title').value;
    const desc = document.getElementById('desc').value;
    let isCompleted = false;

    try {
        const response = await fetch(API, {
            method: 'POST',
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                Title: title,
                Desc: desc,
                isCompleted : isCompleted,
                useremail : currentuser.email
            })
        });   

        document.getElementById('title').value = "";
        document.getElementById('desc').value = "";

        fetchTask(); 
    }
    catch (error) {
        console.log(error);
    }
});

async function fetchTask()
{
    try
    {
        const response = await fetch(`${API}?useremail=${currentuser.email}`);
        const data = await response.json();
        // const taskContainer = document.getElementById('taskContainer');
        // taskContainer.innerHTML = "";
        // data.forEach(element => {
        //     const div = document.createElement('div');
        //     div.classList.add("mb-3", "p-3", "border", "rounded");
        //     div.innerHTML = `
        //         <h3>${element.Title}</h3>
        //         <h5>${element.Desc}</h5>
        //        <button onclick="deletetask('${element.id}')">
        //             Delete
        //         </button>
        //        <button onclick="completetask('${element.id}')">
        //             Completed
        //         </button>              
        //     `;     
        //     taskContainer.appendChild(div) 
        // });
        renderTasks(data)
    }
    catch
    {
        console.log("Notying")
    }
}
fetchTask()

async function deletetask(taskid)
{
    console.log("delete")
    try
    {   
        await fetch(`${API}/${taskid}`, {
            method : "DELETE"
        });

        fetchTask();
    }
    catch(error)
    {
        console.log(error);
    }   
}

async function completetask(taskid)
{
    try
    {
        await fetch(`${API}/${taskid}`,{
            method : "PATCH",
            headers: {
                "Content-Type": "application/json"
            },
            body : JSON.stringify({
                isCompleted : true
            })
        })
        fetchTask();
    }
    catch(error)
    {
        console.log(error)
    }   
}
function renderTasks(data)
{
    const taskContainer =
    document.getElementById('taskContainer');   
    taskContainer.innerHTML = "";
    
    data.forEach(element => {
        const div = document.createElement('div');
        div.classList.add(
            "mb-3",
            "p-3",
            "border",
            "rounded"
        );
        div.innerHTML = `
    <div class="d-flex justify-content-between align-items-start">

        <div>
            <h3>${element.Title}</h3>
            <h5>${element.Desc}</h5>
        </div>

        <select class="form-select w-auto" id="selectopt" onchange = "changeStatus('${element.id}', this.value)">
            <option value="false" ${element.isCompleted ? "" : "selected"}>
                Pending
            </option>

            <option value="true" ${element.isCompleted ? "selected" : ""}>
                Completed
            </option>
        </select>

    </div>

    <div class="mt-3">
        <button 
            onclick="openUpdateModal('${element.id}','${element.Title}','${element.Desc}')"
            data-bs-toggle="modal"
            class="btn btn-warning me-2"
            data-bs-target="#updateTaskModal">
            Update
        </button>

        <button 
            onclick="deletetask('${element.id}')"
            class="btn btn-danger">
            Delete
        </button>
    </div>
`;
        taskContainer.appendChild(div);
    });
}
function pendingrenderTasks(data)
{
    const pendingtaskContainer =
    document.getElementById('pendingTaskContainer');   
    pendingtaskContainer.innerHTML = "";
    
    data.forEach(element => {
        const div = document.createElement('div');
        div.classList.add(
            "mb-3",
            "p-3",
            "border",
            "rounded"
        );
        div.innerHTML = `
    <div class="d-flex justify-content-between align-items-start">

        <div>
            <h3>${element.Title}</h3>
            <h5>${element.Desc}</h5>
        </div>

        <select class="form-select w-auto" id="selectopt" onchange = "changeStatus('${element.id}', this.value)">
            <option value="false" ${element.isCompleted ? "" : "selected"}>
                Pending
            </option>

            <option value="true" ${element.isCompleted ? "selected" : ""}>
                Completed
            </option>
        </select>

    </div>

    <div class="mt-3">
        <button 
            onclick="openUpdateModal('${element.id}','${element.Title}','${element.Desc}')"
            data-bs-toggle="modal"
            class="btn btn-warning me-2"
            data-bs-target="#updateTaskModal">
            Update
        </button>

        <button 
            onclick="deletetask('${element.id}')"
            class="btn btn-danger">
            Delete
        </button>
    </div>
`;
        pendingtaskContainer.appendChild(div);
        
    });
}
document.getElementById('pendingtaskbtn').addEventListener('click', async function pendingtask() {
    
    try
    {   
       const response = await fetch(`${API}?useremail=${currentuser.email}&isCompleted=false`);
       const data = await response.json();
       pendingrenderTasks(data);
    }
    catch(error)
    {
        console.log(error);
    }
})

let updateTaskId = null;

function openUpdateModal(id, title, desc)
{
    updateTaskId = id;

    document.getElementById('updatetitle').value = title;
    document.getElementById('updatedesc').value = desc;
}

document.getElementById("updateTask").addEventListener('click',async function(){

    const updatedTitle =
    document.getElementById('updatetitle').value;

    const updatedDesc =
    document.getElementById('updatedesc').value;
    
    try
    {
        await fetch(`${API}/${updateTaskId}`,{
            method : "PATCH",
            headers : {
                "Content-Type" : "application/json"
            },
            body : JSON.stringify({
                Title : updatedTitle,
                Desc : updatedDesc
            })
        })
        fetchTask();
    }
    catch
    {

    }
})

async function changeStatus(id,value) 
{
    try{
        await fetch(`${API}/${id}`,{
            method : "PATCH",
            headers : {
                "content-type" : "application/json"
            },
            body : JSON.stringify({
                isCompleted : value === "true"
            })
        })
        fetchTask();
    }
    catch(error)
    {
        console.log(error);
    }    
}
function completedrenderTasks(data)
{
    const completedtaskContainer =
    document.getElementById('completedTaskContainer');   
    completedtaskContainer.innerHTML = "";
    
    data.forEach(element => {
        const div = document.createElement('div');
        div.classList.add(
            "mb-3",
            "p-3",
            "border",
            "rounded"
        );
        div.innerHTML = `
    <div class="d-flex justify-content-between align-items-start">

        <div>
            <h3>${element.Title}</h3>
            <h5>${element.Desc}</h5>
        </div>

        <select class="form-select w-auto" id="selectopt" onchange = "changeStatus('${element.id}', this.value)">
            <option value="false" ${element.isCompleted ? "" : "selected"}>
                Pending
            </option>

            <option value="true" ${element.isCompleted ? "selected" : ""}>
                Completed
            </option>
        </select>

    </div>

    <div class="mt-3">
        <button 
            onclick="openUpdateModal('${element.id}','${element.Title}','${element.Desc}')"
            data-bs-toggle="modal"
            class="btn btn-warning me-2"
            data-bs-target="#updateTaskModal">
            Update
        </button>

        <button 
            onclick="deletetask('${element.id}')"
            class="btn btn-danger">
            Delete
        </button>
    </div>
`;
        completedtaskContainer.appendChild(div);
        
    });
}
document.getElementById('completedtaskbtn').addEventListener('click', async function completedtask() {
    
    try
    {   
       const response = await fetch(`${API}?useremail=${currentuser.email}&isCompleted=true`);
       const data = await response.json();
       completedrenderTasks(data);
    }
    catch(error)
    {
        console.log(error);
    }
})
