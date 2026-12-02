import { Chatbot } from 'supersimpledev';
import { useState } from "react";
import './ChatInput.css'

function ChatInput({ setMsg, current }) {
    const [Text, setText] = useState('');
    function sendMsg() {
        const temp = [...current, { id: current.length + 1, message: Text, type: 'human' }];
        setMsg([...temp, { id: temp.length + 1, message: Chatbot.getResponse(Text), type: 'AI' }]);
        setText('');
    }
    function saveInput(event) {
        setText(event.target.value);
    }
    return (
        <div className="inpBox">
            <input className="textInp" onChange={saveInput} type="text" placeholder="This is a placeholder" value={Text}></input>
            <input className="sendBtn" onClick={sendMsg} type="submit" value="Send"></input>
        </div>

    );
}

export default ChatInput
