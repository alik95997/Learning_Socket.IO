import { useEffect, useState } from "react";
import { io } from "socket.io-client";
import { useForm } from "react-hook-form";
import "./App.css";

const socket = io("http://localhost:5000");

export default function App() {
  const [receivedMessage, setReceivedMessage] = useState([]);
  const { register, handleSubmit } = useForm();

  const sendMessage = (data) => {
    socket.emit("chat message", data.message);
  };
  socket.on("chat message", (msg) => {
    console.log(`New message arrived  ${msg}`);
  });

  return (
    <>
      <ul>
        {receivedMessage.map((item, index) => (
          <li key={index}>{item}</li>
        ))}
      </ul>
      <form onSubmit={handleSubmit(sendMessage)}>
        <input type="text" {...register("message")} />
        <button type="submit">Send</button>
      </form>
    </>
  );
}
