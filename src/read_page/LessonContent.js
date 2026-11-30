import Text from './Text'
import Image from './Image'
import Audio from './Audio'
import Box from './Box'
import Options from './Options'

// 1. fetch ALL lesson content according to lesson id
// 2. for all the lesson content fetched, put in array or smth? order by order id, or fetch by that order
// 3. render the contents in the order of order_id
// 4. decide to render as Text, Image, Audio, Option, or Typing Box 
// 5. either use custom component or built in components to make those, using the info in the data fetched

// info has array of lesson content already in positional order
const LessonContent = ({ info }) => {
    return (
        <div className='lesson-content'>
            {info.map((object) => {
                switch (object.type) {
                    case "text":
                        return <Text key={object.id} info={object}></Text>

                    case "image":
                        return <Image key={object.id} info={object}></Image>;
                    
                    case "audio":
                        return <Audio key={object.id} info={object}></Audio>;

                    case "box":
                        return <Box key={object.id} info={object}></Box>;

                    case "options":
                        console.log(object)
                        return <Options key={object.id} info={object}></Options>

                    default:
                        return <div key={object.id} >ERROR - EMPTY LESSON CONTENT</div>
                    }
                })
            }  
        </div>
    )
}
 
export default LessonContent;