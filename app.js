require('dotenv').config(); //Load env
const express = require('express');
const cors = require('cors'); //cors

const app = express();

//Body parsing middleware
app.use(express.json()); // for data in/out
app.use(cors('*'));

let todos = [
    // In-Memory Data: Array of Objects
    { id: 1, task: 'Finish Week 4 slides', completed: false },
    { id: 2, task: 'Deploy API (today!)', completed: true },
];

app.get('/', (req, res) => {
    res.send("Todo API is ready!");
});

// GET  ALL
app.get('/todos', (req, res) => {
    res.status(200).json(todos); //Send array as JSON
});

// POST New
app.post('/todos', (req, res) => {
    // Validation: check if "task" field is provided
    if (!req.body.task) {
        return res.status(400).json({error: 'Task is needed!'});
    };
    const newTodo = {
        id: todos.length + 1,
        task: req.body.task,
        completed: req.body.completed || false
    }; // Auto-ID i.e, instead of putting id:1, replace with id: idCounter++
    todos.push(newTodo);
    res.status(201).json(newTodo); // Echo back or Echo new one
});

// GET One
app.get("/todos/:id", (req, res) => {
  const id = parseInt(req.params.id); // here the id is a string, so we are converting the id into a number, hense the parseInt
  const todo = todos.find((t) => t.id === id); // Array.find(). t.id means id:1, and so on

  if (!todo) {
    return res.status(404).json({ message: 'Todo not found' }); // message or error
  };

  res.status(200).json(todo);
});

// PATCH Update
app.patch('/todos/:id', (req, res) => {
    //const todos = todos.find((t) => t.id === parseInt(req.params.id)); // Array.find()
    const id = parseInt(req.params.id);
    const todo = todos.findIndex(t => t.id === id);
    
    if (!todo) {
        return res.status(404).json({error: 'Not found'});
    };
    Object.assign(todo, req.body);
    res.status(200).json(todo);
});

// DELETE
app.delete('/todos/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const initialLength = todos.length; // we can use initialLength or lenBefore
    todos = todos.filter((t) => t.id !== id); // Array.filter() - non-destructive
    if (todos.length === initialLength)
        return res.status(404).json({error: 'Not found' });
    res.status(204).send(); // Silent success
});

const PORT = process.env.PORT || 5000;


app.listen(PORT, () => {
    console.log(`API is live on ${PORT}`);
});

