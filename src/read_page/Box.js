import {useState} from "react";

const Box = () => {

    const [answer, setAnswer] = useState("");

    return(
        <div className='text'>
            <span className='speaker'>You: </span> 
            <input 
                type="text"
                value={answer}
                onChange={(e) => setAnswer(e.target.value)}
                placeholder="Type your response here..."
                // e = event object, e.target = the html element that triggered the event
                // e.target.value = value of the html element that triggered the event
            />
        </div>
    )
}

export default Box;