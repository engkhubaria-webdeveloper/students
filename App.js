
const express = require('express')
const mongoose = require('mongoose')

const app = express()

//connection
mongoose.connect("mongodb://localhost:27017/Mohamed")
.then(()=> console.log("MongoDB connected"))
.catch(()=> console.log("MongoDB failed"))
//module

const arday = mongoose.model("arday",{
name: String,
fullName: String,
phoneno: Number,
class: String
})
const macmiil = mongoose.model("customers", {
    customername: String,
    customeraddress: String
})
const dayn = mongoose.model("loans", {
amount: String,
item: String
})
//routes
app.get('/', (req , res)=> {
    res.send("hello from express Im home")
})

app.get('/contact', (req , res)=> {
    res.json({name:"Mohamed", class:"2A"})
})

app.post('/students', async (req, res)=>{
const arday = await student.create(req, res)
res.json({message:"student saved"})
})

app.listen(1700, ()=>{
console.log("server is running at port 1700")
 })