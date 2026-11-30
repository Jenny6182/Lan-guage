import { useState, useEffect } from "react";
import { useParams } from "react-router";
import { fetchLessonContent } from "../services/databaseService";
import { Link } from "react-router";
import LessonContent from "./LessonContent";

const ReadPage = () => {
    const { unitID, lessonID, orderID, lessonName } = useParams();
    console.log("unit id: ", unitID)
    console.log("lesson id: ", lessonID);
    console.log("lesson order id: ", orderID)
    console.log("lesson name: ", lessonName);

    const [content, setContent] = useState([]);
    // const [nextLessonID, setNextLessonID] = useState([]);
    // const [nextLessonName, setNextLessonName] = useState([]);

    useEffect( () => {
        async function loadLessonContent() {
            const data = await fetchLessonContent(lessonID);
            console.log(data)
            setContent(data)
        };

        // async function findNextLessonLink() {
        //     const data = await fetchNextLesson(unitID, orderID)
        //     console.log("LALALALLALA: ", data)
        //     setNextLessonID(data.id);
        //     setNextLessonName(data.lesson_name);
        // };

        loadLessonContent();
        // findNextLessonLink();
    }, [] )
    // }, [unitID, lessonID, orderID] );

    return ( 
        <div class="content">
            <h1 className="lesson-title">Unit {Number(unitID)}: Lesson {Number(orderID)} - {lessonName}</h1>
            <LessonContent info={content}></LessonContent>
            {/* not sure if unitID will correspond to global order of units later on but yeh */}
            {/* order id only correspond to local order of units inside that level */}
            {/* passing content info into lessoncontent for rendering */}
            {/* decide to pass the whole thing or only pass one by one */}
            <button className='next-lesson-button'>Next Lesson</button>


            
            {/* TODO: ADD logic here for lessons that reacth the end of unit and need to go to next unit!! */}
            {/* TODO: FIX URL PARAM bug including title & url, and fetch next lesson!!! */}
            {/* pass lesson id to review page to search for corresponding lesson content */}
            {/* <Link className='next-lesson-button' to={`/read/${Number(unitID)}/${Number(nextLessonID)}/${Number(orderID)+1}/${nextLessonName}`}>
                Next lesson
            </Link>     */}

        </div>
     );
}
 
export default ReadPage;

// TODO: 11/27 Either start doing add / delete / edit flashcard features, or start the lesson framework
// lesson framework mean to design what kind of data object each "lesson" should contain, and how they should
// be parsed in what order according to the data object
// leave UI of everything to last, make everything functional first!!