const express = require('express')
const app = express()

app.use(express.json())

const balance = [
    ("your balance is: 400,000")
]
app.get('/', (req , res)=> {
    res.send("macmiil hadhaagagu waa 400,000")
})
app.get('/balance', (req , res)=> {
    res.send("macmiil hadhaagaagu kuguma filna")
})
app.post('/balance', (req, res)=>{
    const balance = req.body;
    res.send({
        message: "waxaad 200,000slsh ka heshay Mohamed Saed",
        data:balance
    })
    })

app.listen(2010, () =>{
    console.log("your port is running at 2010")
})