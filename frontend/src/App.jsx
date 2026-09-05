import { useEffect, useState } from "react";
import { io } from "socket.io-client";

// Connect to Node.js Socket.IO server
const socket = io("http://localhost:3000");

function App() {

    const [message, setMessage] = useState("");
    const [messages, setMessages] = useState([]);

    // Set up Socket.IO listener
    useEffect(() => {

        socket.on("message", (message) => {

            setMessages((prevMessages) => [
                ...prevMessages,
                message
            ]);

        });

        // Cleanup when component unmounts
        return () => {
            socket.off("message");
        };

    }, []);

    // Send message to server
    const sendMessage = () => {

        if (message.trim() === "") {
            return;
        }

        socket.emit("user-message", message);

        setMessage("");
    };

    return (
        <div>
            <h1>Chat App</h1>

            <input
                type="text"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Enter message"
            />

            <button onClick={sendMessage}>
                Send
            </button>

            <div>
                {messages.map((msg, index) => (
                    <p key={index}>
                        {msg}
                    </p>
                ))}
            </div>
        </div>
    );
}

export default App;