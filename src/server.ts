import fs from "fs/promises";
import { Task, Member } from "./types";


const DATA_FILE = "data.json";

interface Data {
    tasks: Task[];
    members: Member[];
}

async function readData(): Promise<Data> {
    try {
        const data = await fs.readFile(DATA_FILE, "utf-8");
        return JSON.parse(data);
    } catch (error) {
        console.error("Error reading data:", error);
        return { tasks: [], members: [] };
    }
}

async function writeData(data: Data) {
    try {
        await fs.writeFile(DATA_FILE, JSON.stringify(data, null, 2), "utf-8");
    } catch (error) {
        console.error("Error writing data:", error);
        throw new Error("Could not write data to file");
    }
}

export async function getAllTasks(): Promise<Task[]> {
    try {
        const data = await readData();
        return data.tasks;
    } catch (error) {
        console.error("Error getting tasks:", error);
        throw new Error("Could not get tasks");
    }
}

export async function getTaskById(id: string): Promise<Task | undefined> {
    try {
        const data = await readData();
        return data.tasks.find(task => task.id === id);
    } catch (error) {
        console.error("Error getting task by ID:", error);
        throw new Error("Could not get task by ID");
    }
}

export async function addTask(task: Task): Promise<string> {
    try {
        const timestamp = new Date();
        const data = await readData();
        const newTask = { ...task, id: crypto.randomUUID(), timestamp };
        data.tasks.push(newTask);
        await writeData(data);
        return "Uppgift tillagd!";
    } catch (error) {
        console.error("Error adding task:", error);
        throw new Error("Could not add task");
    }
}

export async function updateTask(id: string, updates: Partial<Task>): Promise<string> {
    try {
        if (!updates.timestamp) {
            updates.timestamp = new Date();
        }
        const data = await readData();
        data.tasks = data.tasks.map(task => (task.id === id ? { ...task, ...updates } : task));
        await writeData(data);
        return "Uppgift uppdaterad!";
    } catch (error) {
        console.error("Error updating task:", error);
        throw new Error("Could not update task");
    }
}

export async function deleteTask(id: string): Promise<string> {
    try {
        const data = await readData();
        data.tasks = data.tasks.filter(task => task.id !== id);
        await writeData(data);
        return "Uppgift raderad!";
    } catch (error) {
        console.error("Error deleting task:", error);
        throw new Error("Could not delete task");
    }
}

export async function getAllMembers(): Promise<Member[]> {
    try {
        const data = await readData();
        return data.members;
    } catch (error) {
        console.error("Error getting members:", error);
        throw new Error("Could not get members");
    }
}

export async function addMember(member: Member): Promise<string> {
    try {
        const data = await readData();
        const newMember = { ...member, id: crypto.randomUUID() };
        data.members.push(newMember);
        await writeData(data);
        return "Medlem tillagd!";
    } catch (error) {
        console.error("Error adding member:", error);
        throw new Error("Could not add member");
    }
}
