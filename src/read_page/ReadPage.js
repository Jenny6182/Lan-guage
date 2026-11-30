import { useState, useEffect } from "react";
import { useParams } from "react-router";
import { fetchLessonContent, findLastLesson, fetchNextLesson } from "../services/databaseService";
import { Link } from "react-router";
import LessonContent from "./LessonContent";

const ReadPage = () => {
    const { unitID, lessonID, orderID, lessonName } = useParams();
    const unitNumber = Number(unitID)
    const lessonNumber = Number(lessonID)

    const [orderNumber, setNextOrderNumber] = useState(Number(orderID));

    const [isLast, setIsLast] = useState(false);
    const [lastLesson, setLastLesson] = useState([]);
    
    const [nextLessonID, setNextLessonID] = useState([]);
    const [nextLessonName, setNextLessonName] = useState([]);

    const [nextLessonPath, setNextLessonPath] = useState([]);
    
    const [content, setContent] = useState([]);

    // check if we are at the last lesson when we first load ReadPage & everytime the url changes
    useEffect( () => {
        async function checkLastLesson() {
            const data = await findLastLesson(unitNumber);
            setLastLesson(data);
            // if current lesson id = last lesson's id, then we are on the last lesson
            if (data.id === lessonNumber) {
                setIsLast(true);
                console.log("This is the last lesson!")
            } else {
                setIsLast(false);
            }
        } 
        
        checkLastLesson();
    }, [unitID, lessonID, orderID])

    function makePath(unitID, lessonID, orderID, lessonName) {
        const path = `/read/${unitID}/${lessonID}/${orderID}/${lessonName}`
        return (path)
    }

    // fetch next lesson meta info to make the next lesson's url!
    useEffect( () => {
        async function getNextLesson() {
            const data = await fetchNextLesson(unitNumber, orderNumber);
            console.log("NEXT LESSON INFO: ", data);
            setNextLessonID(data.id);
            setNextLessonName(data.lesson_name);
            setNextOrderNumber(orderNumber+1);
            
            // Directly use the data here because set state will take time,
            // and if you use state in here, you will run into the timing issue again!!
            // just like how you cannot console.log state variables right after you set them!
            const path = makePath(
                unitNumber,
                data.id,
                orderNumber+1,
                data.lesson_name
            );

            console.log("PATH: ", path)

            setNextLessonPath(path)
        }
        getNextLesson();
    }, [])

    // re-load lesson content when we first load & everytime the url changes
    useEffect( () => {
        async function loadLessonContent() {
            const data = await fetchLessonContent(lessonID);
            setContent(data)
        };
        loadLessonContent();
    }, [unitID, lessonID, orderID]);


    return ( 
        <div className="content">
            <h1 className="lesson-title">Unit {unitNumber}: Lesson {orderNumber} - {lessonName}</h1>
            <LessonContent info={content}></LessonContent>
            {/* not sure if unitID will correspond to global order of units later on but yeh */}
            {/* order id only correspond to local order of units inside that level */}
            {/* passing content info into lessoncontent for rendering */}
            {/* decide to pass the whole thing or only pass one by one */}
            {/* <button className='next-lesson-button'>Next Lesson</button> */}
            {/* TODO: ADD logic here for lessons that reacth the end of unit and need to go to next unit!! */}
            {/* TODO: FIX URL PARAM bug including title & url, and fetch next lesson!!! */}
            {/* pass lesson id to review page to search for corresponding lesson content */}
            
            {/* Only render next lesson button when we are not on the last lesson of the unit */}

            {!isLast && <Link className='next-lesson-button' to={nextLessonPath}>Next lesson</Link> }   

        </div>
     );
}
 
export default ReadPage;

// TODO: 11/27 Either start doing add / delete / edit flashcard features, or start the lesson framework
// lesson framework mean to design what kind of data object each "lesson" should contain, and how they should
// be parsed in what order according to the data object
// leave UI of everything to last, make everything functional first!!