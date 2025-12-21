import express from "express";
import http from "http";
import { Server } from "socket.io";
import cors from "cors";
import cookieParser from "cookie-parser";
import "dotenv/config";
import path from "path";
import { fileURLToPath } from 'url';

import databaseConnection from "./db/dbConnection.js";

import userRouter from "./routes/user.routes.js";
import uploadRouter from "./routes/upload.routes.js";
import projectRouter from "./routes/project.routes.js";
import clientRouter from "./routes/client.routes.js";
import taskRouter from "./routes/task.routes.js";
import commentRouter from "./routes/comment.routes.js";


// Get __dirname equivalent in ES modules
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const server = http.createServer(app);
export const io = new Server(server, {
    cors: {
        origin: ["http://localhost:5173", "http://184.107.168.206:3000/", "http://184.107.168.206", "https://erp.beproagency.com/", "https://erp.beproagency.com"],
        credentials: true,
    }
},);

app.use(cors({
    origin: ["http://localhost:5173", "http://184.107.168.206:3000/", "http://184.107.168.206", "https://erp.beproagency.com/", "https://erp.beproagency.com"],
    credentials: true,
    optionsSuccessStatus: 200
}));
app.use(cookieParser());
app.use(express.json());
app.use("/uploads", express.static("uploads"));


const port = process.env.PORT || 5000;

// health status
app.get("/health", (req, res) => res.send("<h1>server running</h1>"));

// routes
app.use("/api/v1/user", userRouter);
app.use("/api/v1/upload", uploadRouter);
app.use("/api/v1/project", projectRouter);
app.use("/api/v1/client", clientRouter);
app.use("/api/v1/task", taskRouter);
app.use("/api/v1/comment", commentRouter);

export default function socketHandler(io) {
    io.on("connection", (socket) => {

        socket.on("join_project", (projectId) => {
            socket.join(projectId);
        });

        socket.on("leave_project", (projectId) => {
            socket.leave(projectId);
        });

        socket.on("disconnect", () => { });
    });
}

// Serve static files from the React app
app.use(express.static(path.join(__dirname, 'client', 'dist')));

// Handle React routing, return all requests to React app
app.use((req, res) => {
    res.sendFile(path.join(__dirname, 'client', 'dist', 'index.html'));
});

server.listen(port, () => {
    console.log("listening on port", port);
});

databaseConnection();
socketHandler(io);
