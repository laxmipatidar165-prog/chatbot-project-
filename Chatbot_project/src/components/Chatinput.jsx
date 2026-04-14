 import { useState,useEffect } from 'react'
 import loadimg from '../assets/Loading_icon.gif'
 import './Chatinput.css'
import {Chatbot} from 'supersimpledev'

import dayjs from 'dayjs'
 export function Chatinput({ChatMessages,setChatMessages}) {
        const [inputText,setInputText] = useState('');
        const [isLoading,setIsLoading] = useState(false);
         const [messages, setMessages] = useState(() => {
                      return JSON.parse(localStorage.getItem("messages")) || [];
                    });
                useEffect(() => {
                    localStorage.setItem("messages", JSON.stringify(messages));
                    }, [messages]);                            
        function clearChat() {
                setChatMessages([]); 
                }
        
        function pressed(e) {
                 if(e.key === 'Enter') {
                      sendMessage();   
                  }
                 if(e.key === 'Escape') {
                    setInputText('');
                 }
                }
        function saveInputText(event){
            setInputText(event.target.value);
        }
          async function sendMessage() {

            if (!inputText.trim() || isLoading) return;

           const newChatMessages = [
                      ...ChatMessages,
                     { message : inputText,
                     sender : 'user',
                       id : crypto.randomUUID(),
                       time : dayjs().valueOf()

                    }

                    ]
                setChatMessages(newChatMessages);
                setInputText("");
                 setChatMessages([
                        ...newChatMessages,
                        {
                        message: (
                            <img  className = 'loadimg' src = {loadimg}/>),
                        sender: "robot",
                        id: "loading"
                        }
                    ]);
   
                const response = await Chatbot.getResponseAsync(inputText);    
                setChatMessages([
                      ...newChatMessages,
                     { message : response,
                     sender : 'robot',
                       id : crypto.randomUUID(),
                       time  :dayjs().valueOf()

                    }

                    ])
        setInputText('');
           }
        return (
            <div className ='input-container'>
            <input
              className ='input-chat'
              placeholder = "Tap to chat"
              size= "30"
              onChange = {saveInputText}
              value = {inputText}
              onKeyDown = {pressed}
              >
            </input>     
            <button onClick = {sendMessage} className = 'sendORclear_btn'> Send </button>
            <button onClick = {clearChat} className = 'sendORclear_btn'>Clear</button>
            </div>
        );
    }