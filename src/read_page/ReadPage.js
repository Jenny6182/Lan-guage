import { useState, useEffect } from "react";
import { useParams } from "react-router";
import { findLastLesson, findLessonStack,
         fetchLessonContent, fetchNextLesson, fetchPrevLesson } from "../services/databaseService";
import { Link } from "react-router";
import LessonContent from "./LessonContent";

const ReadPage = () => {
    const { unitID, lessonID, orderID, lessonName } = useParams();
    const unitNumber = Number(unitID)
    const lessonNumber = Number(lessonID)
    const orderNumber = Number(orderID)

    const [isFirst, setIsFirst] = useState(false);
    const [isLast, setIsLast] = useState(false);
    const [nextLessonPath, setNextLessonPath] = useState([]);
    const [prevLessonPath, setPrevLessonPath] = useState([]);
    const [stackID, setStackID] = useState([]);
    const [stackName, setStackName] = useState([]);
    const [content, setContent] = useState([]);

    // helper for making path
    function makePath(unitID, lessonID, orderID, lessonName) {
        const path = `/read/${unitID}/${lessonID}/${orderID}/${lessonName}`
        return (path)
    }

    // get stack id so we can link to the correct stack review page for lesson-stack-button
    useEffect( () => {
        async function getLessonStackID() {
            const data = await findLessonStack(lessonNumber)
            if (data !== null) {
                setStackID(data.id);
                setStackName(data.stack_name);
            } else {
                console.log("LESSON STACK NOT FOUND")
            }
        };

        getLessonStackID();
    }, [unitID, lessonID, orderID])

    // Check if we are at the first lesson when we first load ReadPage & everytime the url changes
    useEffect( () => {
        // if the lesson number order is 1 then we know we are on first lesson
        if (orderNumber === 1){
            setIsFirst(true);
        } else {
            setIsFirst(false);
            async function getPrevLesson() {
                const data = await fetchPrevLesson(unitNumber, orderNumber);
                if (data !== null) {
                    const path = makePath(unitNumber, data.id, orderNumber-1, data.lesson_name);
                    console.log("PATH: ", path)
                    setPrevLessonPath(path);
                }
            };
            getPrevLesson();
        }
    }, [unitID, lessonID, orderID])


    // Check if we are at the last lesson when we first load ReadPage & everytime the url changes
    // if not on last, fetch next lesson meta info to make the next lesson's url!
    useEffect( () => {
        async function checkLastLesson() {
            // find last lesson's id
            const data = await findLastLesson(unitNumber);

            // if current lesson id = last lesson's id, then we are on the last lesson
            if (data.id === lessonNumber) {
                setIsLast(true);
                console.log("This is the last lesson!")
            } else {  // else not on last lesson
                setIsLast(false);

                async function getNextLesson() {
                    const data = await fetchNextLesson(unitNumber, orderNumber);
                    console.log("NEXT LESSON INFO: ", data);

                    if (data !== null) {
                        const path = makePath(unitNumber, data.id, orderNumber+1, data.lesson_name);
                        console.log("PATH: ", path)
                        setNextLessonPath(path)
                    } 
                };
                getNextLesson();
            }
        }
        checkLastLesson();
    }, [unitID, lessonID, orderID])


    // Re-load lesson content when we first load & everytime the url changes
    useEffect( () => {
        async function loadLessonContent() {
            const data = await fetchLessonContent(lessonID);
            setContent(data)
        };
        loadLessonContent();
    }, [unitID, lessonID, orderID]);


    // Render lesson title, lesson content, next and prev lesson button
    return ( 
        <div className="content">
            {/* Show title of lesson */}
            <div className="lesson-header">
                <h1 className="lesson-title">Unit {unitNumber}: Lesson {orderNumber} - {lessonName}</h1>
                <Link className="lesson-flashcard-button" to={`/review/${stackID}/${encodeURIComponent(stackName)}`}>Flashcards for this lesson</Link>
            </div>
            
            {/* Render lesson content */}
            <LessonContent info={content}></LessonContent>

            {/* If we are on last lesson, show hint! */}
            {isLast && 
                <div className='back-to-lesson-hint' >
                    <Link to="/lesson">
                    This is the last lesson of the unit! <br />
                    Click me to go back to the Lesson page!
                    </Link>
                </div>
                }

            {/* Only render next/last lesson button when we are not on the last/first lesson of the unit */}
            {!isLast && <Link className='next-lesson-button' to={nextLessonPath}>Next Lesson</Link> } 
            {!isFirst && <Link className='prev-lesson-button' to={prevLessonPath}>Previous Lesson</Link>}  
        </div>
     );
};
 
export default ReadPage;

// TODO: 11/30 Start doing add / delete / edit flashcard features after adding last lesson button
// leave UI of everything to last, make everything functional first!!

// for building path:
// Directly use the data here because set state will take time,
// and if you use state in here, you will run into the timing issue again!!
// just like how you cannot console.log state variables right after you set them!

{/* not sure if unitID will correspond to global order of units later on but yeh */}
{/* order id only correspond to local order of units inside that level */}
            