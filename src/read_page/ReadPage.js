import { useState, useEffect } from "react";
import { useParams } from "react-router";
import { fetchLessonContent } from "../services/databaseService";
import LessonContent from "./LessonContent";

const ReadPage = () => {
    const { unitID, lessonID, lessonName } = useParams();
    console.log("unit id: ", unitID)
    console.log("lesson id: ", lessonID);
    console.log("lesson name: ", lessonName);

    const [content, setContent] = useState([]);

    useEffect( () => {
        async function loadLessonContent() {
            const data = await fetchLessonContent(lessonID);
            console.log(data)
            setContent(data)
        };
        loadLessonContent()
    }, [] );

    return ( 
        <div class="content">
            <h1>Unit {unitID}: Lesson - {lessonName}</h1>
            <LessonContent info={content}></LessonContent>
            {/* not sure if unitID will correspond to global order of units later on but yeh */}
            {/* order id only correspond to local order of units inside that level */}
            {/* passing content info into lessoncontent for rendering */}
            {/* decide to pass the whole thing or only pass one by one */}
        </div>
     );
}
 
export default ReadPage;

// TODO: 11/27 Either start doing add / delete / edit flashcard features, or start the lesson framework
// lesson framework mean to design what kind of data object each "lesson" should contain, and how they should
// be parsed in what order according to the data object
// leave UI of everything to last, make everything functional first!!