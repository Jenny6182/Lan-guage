import Text from './Text'
import Image from './Image'
import Audio from './Audio'

const Options = ({ info }) => {
    const choices = info.content.choices
    console.log("HII CHOICES: ", choices)

    return(
        <div className='options'>
            {choices.map((object) => {
                switch (object.type) {
                    case "text":
                        return <button className='choices-button'><Text info={object}></Text></button>;

                    case "image":
                        return <button className='choices-button'><Image info={object}></Image></button>;

                    case "audio":
                        return <button className='choices-button'><Audio info={object}></Audio></button>;

                    default:
                        return <div>ERROR - EMPTY LESSON CONTENT</div>
                    }
                })
            }
        </div>

    )
}

export default Options;