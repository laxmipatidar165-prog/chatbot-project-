import { useState,useEffect} from 'react'
import {Chatinput} from './components/Chatinput.jsx'
import {ChatMessage} from './components/ChatMessage.jsx'
import Chatmessages from './components/Chatmessages.jsx'


import {Chatbot} from 'supersimpledev'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import robotimg from './assets/robotimg.png'
import userimg from './assets/userimg.png'
import './App.css'

  function App() {
                  useEffect(()=> {
                    Chatbot.addResponses({
                        "bye":"goodbye!!",
                        "heyy" : "heyy,how can I help you"
                    });
                  },[]

                  );
                 const [messages, setMessages] = useState(() => {
                      return JSON.parse(localStorage.getItem("messages")) || [];
                    });
                useEffect(() => {
                    localStorage.setItem("messages", JSON.stringify(messages));
                    }, [messages]);                            
                  const [ChatMessages,setChatMessages] = useState([/*{

                   message:'hello',
                    sender:'user',
                   id :'id1'},
                    
                {
                    message: 'Hello! How can I help you',
                    sender : 'robot',
                    id :'id2'
                },{
                    message :'can you give me todays date?',
                    sender : 'user',
                    id :'id3'
                },{
                    message : 'Today is March 11',
                    sender :'robot',
                    id :'id4'
                },{
                    message : 'flip a coin',
                    sender :'user',
                    id :'id5'
                },{
                    message :'Sure! You got heads',
                    sender : 'robot',
                    id :'id6'
                }*/])
                 
                // const [chatMessages,setChatMessages] = array ; this is shortcut for next two lines and the above actual
                // code is shortcut for this line ,this is array destructuring.
                // const ChatMessages = array[0];
                // const setChatMessages = array[1];
           
         
            return(
                
                    /* <>
                    <Chatbot/>
                    
                    <ChatMessage 
                        message = "hello" 
                        sender = "user"
                        />
                    <ChatMessage
                        message = "Hello! How can I help you?" 
                        sender = "robot"
                        />
                    <ChatMessage 
                        message = "can you give me today's date?" 
                        sender = "user"
                        />
                    <ChatMessage
                        message = "Today is March 11"
                        sender = "robot"
                        />
                    <ChatMessage 
                        message = "flip a coin"
                        sender = "user"
                        />
                    <ChatMessage
                        message = "Sure! You got heads" 
                        sender = "robot"
                        /> 
                    </> */
                    <>
                    <div className = 'welcome-msg'>
                        {
                            ChatMessages.length ===0 &&
                         (<p>Welcome to the chatbot project! Send a message using the textbox below.</p>)
                        }
                        </div>
                    <div className = 'app-container'>
                    <Chatmessages 
                     ChatMessages = {ChatMessages}
                    />    
                    <Chatinput
                    ChatMessages = {ChatMessages}
                    setChatMessages = {setChatMessages}
                    
                    />
                    
                   
                   
                    </div>
                    </>
                );
        }

export default App
