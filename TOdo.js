let inputs=document.querySelector('input');
let btn=document.querySelector('button');
let inputTasks=document.getElementById('input-tasks');
let task=[];
let localstoragedata=localStorage.getItem("task array");

if(localstoragedata!=null){
    let ogdata=JSON.parse(localstoragedata);
    task=ogdata;
    maketodo();
}
btn.addEventListener("click",function(){
    let query=inputs.value;
    inputs.value="";
    if(query.trim()===""){
        alert("no value entered");
        throw new Error("empty input field error");
    }
    //Object
    let taskObj={
        id:Date.now(),
        text:query
    }
    task.push(taskObj);
    localStorage.setItem("task array",JSON.stringify(task));
    maketodo();
})
function maketodo(){
    inputTasks.innerHTML="";
    for(let i=0;i<task.length;i++){
        let {id,text}=task[i];
        let element=document.createElement('div');
        element.innerHTML=`<span class="task" contentEditable="false">${text}</span>
        <button class="edit">Edit</button>
        <span class="delete">Del</span>
        `;
        let delBtn=element.querySelector('.delete');
        let editBtn=element.querySelector('.edit');
        let taskText=element.querySelector('.task');
        //Delete Task

        delBtn.addEventListener("click",function(){
         let filteredarray=task.filter(function(taskobj){
            return taskobj.id!=id;
         });
         task=filteredarray;
         localStorage.setItem("task array",JSON.stringify(task));
         inputTasks.removeChild(element);
        });
    //  Edit Task
    editBtn.addEventListener("click",function(){
        if(editBtn.innerText==='Edit'){
            taskText.setAttribute('contentEditable','true');
            //Enable Editing
            taskText.focus();//focus on the text and start editing
            editBtn.innerText="Save";
        }
        else{
            taskText.setAttribute('contentEditable','false');
            let updatedText=taskText.innerText.trim();
            if(updatedText!==""){
                task=task.map(function(taskobj){
                    if(taskobj.id===id){
                   taskobj.text=updatedText;
                    }
                    return taskobj;
                });
                localStorage.setItem("task array",JSON.stringify(task));
            }
            editBtn.innerText='Edit';
        }
    });
    element.classList.add('todo');
    inputTasks.appendChild(element);
    }
}