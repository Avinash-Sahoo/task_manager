const express = require("express")
const app = express()
const crypto = require('crypto');
const Port = 3000

const taskArr =[]

app.use(express.static("public"))
app.use(express.json())
app.use(express.urlencoded({ extended: true }));


app.set("view engine" , "ejs")


app.get("/",(req,res)=>{
    res.render("home")
})

app.post("/api/tasks",(req,res)=>{

    // console.log(req.body)
    let {task} = req.body
    const uuid = crypto.randomUUID();

    taskArr.push({
        id: uuid,
        task

    })
    // res.redirect("/")
    res.redirect("/api/tasks")
    // res.render("task")
    // console.log(taskArr)


})
app.get("/api/tasks",(req,res)=>{
    res.render("task",{taskArr})
})

app.get("/api/tasks/update/:id",(req,res)=>{
    let {id} = req.params
   res.render("update",{id})
    
})

app.post("/api/tasks/update/:id",(req,res)=>{
    let {id} = req.params
    let {update} = req.body

   taskArr.find((task)=>{
       if(task.id === id){
         task.task = update
         res.redirect("/api/tasks")
         
       }
    })  
})

// app.post("/api/delete/:id",(req,res)=>{
//     let {id} = req.params

// //    taskArr.find((task)=>{
// //        if(task.id === id){
// //          task 
         
// //        }
// //     })  

// const newArr = taskArr.filter((task)=>task.id !== id)

// console.log(newArr)

// })




app.listen(Port,()=>console.log("server started..."))


