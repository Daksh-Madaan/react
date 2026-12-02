import Message from './Message';
import { useEffect, useRef } from 'react';
import './MessagesArea.css'

function MessagesArea({ current }) {
    const element = useRef(null);

    useEffect(() => {
        const messageElement = element.current;
        if (messageElement) {
            messageElement.scrollTop = messageElement.scrollHeight;
        }
    }, [current]);

    return (
        <div className="messagesArea" ref={element}>
            {
                current.map((obj) => {
                    return (<Message message={obj.message} type={obj.type} key={obj.id} />)
                })
            }
        </div>
    );
}

export default MessagesArea
