import express from "express"
import {createServer} from "http"
import cors from "cors"
import {Server} from "socket.io"

const app=express()
app.use(cors())
const server=createServer(app)
const io = new Server(server,{
    cors:{
        origin:"http://localhost:5173"
    }
})

io.on("connection",(socket)=>{
    console.log("user is connected",socket.id);
socket.on("user-message",(message)=>{
        console.log("message-recevied",message,socket.id)

        io.emit("message",message)
    }
)

    socket.on("disconnect",()=>{
        console.log("user-disconnected",socket.id)
    })
})

server.listen(3000,()=>{
    console.log("server is started")
})



