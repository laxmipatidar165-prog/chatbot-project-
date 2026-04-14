 import robotimg from '../assets/robotimg.png'
import userimg from '../assets/userimg.png'
import './ChatMessage.css'
import dayjs from 'dayjs'
 export function ChatMessage({message,sender,time}) {
        //const msg = props.message ;
        //const sender = props.sender; in do comments ki jgh hum shortcut use krke next line ke form me likh skte he 
        //const {message,sender} = props;
        /*if(sender ==="robot") {
         return ( 
            <div>             
                <img src = "robotimg.png" width = "90"/>
                {message}
            </div>   
        ) 
        }*/
       
        return ( 
            <div className ={
                sender ==='user'
                 ?'chatmsg-user'
                 :'chatmsg-robot'

            }>
                {sender === "robot" &&  (
                    <img src = {robotimg} className = 'img'/>
                )}
                <div className = 'msg-text'>
                {message}
                <div className = 'timeStamp'>
                {dayjs(time).format('h:mm A')}
                </div>

                </div>
                {sender ==="user" && (
                    <img src = {userimg} className = 'img'/>
                )}
            </div>
        )
        }