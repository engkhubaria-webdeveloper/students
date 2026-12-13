
const express = require('express');
const app = express();
const port = 2100;

//middleware
const middleware1 = (req, res, next) => {
    console.log("Application Middleware Running");
    next();
};

app.use(middleware1);
app.use(express.json());

//arday
const students = [
    {
        id: 1,name: "Maxamed Saed",age: 20,course: "IT"
},
    {id: 2,name: "Mohamed Saed Mohamed",age: 22,course: "Accounting"
    },
    {id: 3,name: "Huda",age: 19,course: "Software Engineering"
    }
];
app.get('/', (req, res) => {
    res.send("Hello welcome to my Students homepage");
});
app.get('/students', (req, res) => {
    res.json(students);
});

app.get('/students/:id', (req, res) => {
    const id = Number(req.params.id);

    const student = students.find(s => s.id === id);

    if (!student) {
        return res.status(404).json({
            message: "ardayga lama helin"
        });
    }

    res.json(student);
});

app.post('/students', (req, res) => {
    const newStudent = {
        id: students.length
            ? Math.max(...students.map(s => s.id)) + 1
            : 1,
        name: req.body.name,
        age: req.body.age,
        course: req.body.course
    };

    students.push(newStudent);

    res.status(201).json({
        message: "ardaygaas waa lagu daray",
        student: newStudent
    });
});


app.put('/students/:id', (req, res) => {
    const id = Number(req.params.id);

    const student = students.find(s => s.id === id);

    if (!student) {
        return res.status(404).json({
            message: "lama helin ardayga"
        });
    }

    student.name = req.body.name ?? student.name;
    student.age = req.body.age ?? student.age;
    student.course = req.body.course ?? student.course;

    res.json({
        message: "ardayga waa lagu update gareeyey",
        student: student
    });
});

app.delete('/students/:id', (req, res) => {
    const id = Number(req.params.id);

    const student = students.find(s => s.id === id);

    if (!student) {
        return res.status(404).json({
            message: "Student not found"
        });
    }
    students = students.filter(s => s.id !== id);
    res.json({
        message: "Student deleted successfully"
    });
});
app.listen(port, () => {
    console.log(`your port is running at ${port}`);
});
