import './Message.css'
function Message({ message, type }) {
    // const message = props.message;
    // const {message, type} = props;
    return (
        <div style={{
            display: 'flex',
            flexDirection: type === 'human' ? 'row-reverse' : 'row',
            justifyContent: type === 'human' ? 'flex-start' : 'flex-start',
            alignItems: 'center',
            gap: '10px',
            width: '100%',
            marginLeft: type === 'human' ? 'auto' : '0'
        }}>
            <img style={{ borderRadius: '50%' }} src={type === "human" ? "pfp.jpg" : "pfp2.jpg"} width={65} />
            <p className="message">{message}</p>
        </div>
    );
}

export default Message;
