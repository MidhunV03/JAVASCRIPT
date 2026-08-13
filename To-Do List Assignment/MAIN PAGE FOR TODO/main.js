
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

const API = "http://localhost:5000/tasks";
const parent_div = document.getElementById('parent-div');

document.getElementById("saveTask").addEventListener('click', async function () {
    
    const title = document.getElementById('title').value;
    const desc = document.getElementById('desc').value;

    try {
        const response = await fetch(API, {
            method: 'POST',
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                Title: title,
                Desc: desc
            })
        });
        
    }
    catch (error) {
        console.log(error);
    }
});

// document.getElementById("showbtn").addEventListener('click',async function(){

//     try
//     {
//         const response = await fetch(API);
//         const data = await response.json();
//         // console.log(data[0].Title);

//     }
//     catch(error)
//     {
//         console.log(error)
//     }

// })

async function fetchTask()
{
    try
    {
        const response = await fetch(API);
        const data = await response.json();
        const taskContainer = document.getElementById('taskContainer');
        taskContainer.innerHTML = "";
        data.forEach(element => {
            const div = document.createElement('div');
            div.classList.add("mb-3", "p-3", "border", "rounded");
            div.innerHTML = `
                <h3>${element.Title}</h3>
                <h5>${element.Desc}</h5>
               <button onclick="deletetask('${element.id}')">
                    Delete
                </button>
            `;     
            taskContainer.appendChild(div) 
        });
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

