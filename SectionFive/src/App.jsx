import { useState } from 'react'
import MessagesArea from './components/MessagesArea';
import ChatInput from './components/ChatInput';
import './App.css'

function App() {
  const [current, setMsg] = useState(
    [
      { id: 1, message: "User Message", type: "human" },
      { id: 2, message: "AI Message", type: "AI" }
    ]
  );
  return (
    <div className="app">
      <ChatInput setMsg={setMsg} current={current} />
      <MessagesArea current={current} />
    </div>
  );
}

export default App
