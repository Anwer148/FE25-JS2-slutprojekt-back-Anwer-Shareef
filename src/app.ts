import express from "express";
import cors from "cors";
import { getAllTasks, getTaskById, addTask, updateTask, deleteTask, getAllMembers, addMember } from "./server";
import { Task, Member } from "./types";

const PORT = 3000;
const app = express();

app.use(cors());
app.use(express.json());

app.get('/tasks', async (req, res) => {
    try {
        const tasks = await getAllTasks();
        res.json(tasks);
    } catch (error) {
        res.status(500).json({ message: "Error fetching tasks", error:  (error as Error).message });
    }
});

app.get('/tasks/:id', async (req, res) => {
    try {
        const task = await getTaskById(req.params.id);
        if (task) {
            res.json(task);
        } else {
            res.status(404).json({ message: "Task not found" });
        }
    } catch (error) {
        res.status(500).json({ message: "Error fetching task", error: (error as Error).message });
    }
});

app.post('/tasks', async (req, res) => {
    try {
        const task: Task = req.body;
        const message = await addTask(task);
        res.json({ message });
    } catch (error) {
        res.status(500).json({ message: "Error adding task", error: (error as Error).message });
    }
});

app.patch('/tasks/:id', async (req, res) => {
    try {
        const task: Task = req.body;
        const message = await updateTask(req.params.id, task);
        res.json({ message });
    } catch (error) {
        res.status(500).json({ message: "Error updating task", error: (error as Error).message });
    }
});

app.delete('/tasks/:id', async (req, res) => {
    try {
        const message = await deleteTask(req.params.id);
        res.json({ message });
    } catch (error) {
        res.status(500).json({ message: "Error deleting task", error: (error as Error).message });
    }
});

app.get('/members', async (req, res) => {
    try {
        const members = await getAllMembers();
        res.json(members);
    } catch (error) {
        res.status(500).json({ message: "Error fetching members", error: (error as Error).message });
    }
});

app.post('/members', async (req, res) => {
    try {
        const member: Member = req.body;
        const message = await addMember(member);
        res.json({ message });
    } catch (error) {
        res.status(500).json({ message: "Error adding member", error: (error as Error).message });
    }
});

app.listen(PORT, () => {
    console.log("Server listening on port", PORT);
});
