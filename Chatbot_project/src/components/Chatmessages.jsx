import { useRef,useEffect } from 'react'
import {ChatMessage} from './ChatMessage.jsx'
import './Chatmessages.css'
function Chatmessages({ChatMessages}) {
            const chatmsgRef = useRef(null);
            useEffect(()=>{
                const containerElem =chatmsgRef.current;
                if(containerElem) {
                    containerElem.scrollTop = containerElem.scrollHeight;
                }

            },[ChatMessages])
                return (
                       <div className = 'chatmsg-container'
                       ref = {chatmsgRef}
                       >
                 {
                        ChatMessages.map((msg)=> {
                            return(
                             <ChatMessage
                               message = {msg.message}
                               sender = {msg.sender}
                               key = {msg.id}
                               time = {msg.time}
                    />);
                    })}
                </div>
            );
            
            
        }

export default Chatmessages;