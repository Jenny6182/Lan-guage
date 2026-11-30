import { Link } from "react-router";

const Lesson = ({ info }) => {

    return ( 
        <div className="lesson">
            <Link to={`/read/${info.unit_id}/${info.id}/${info.order_id}/${info.lesson_name}`}>
                {/* pass lesson id to review page to search for corresponding lesson content */}
                <h2>{ info.lesson_name }</h2>
            </Link>                
        </div>   
     );
}
 
export default Lesson;