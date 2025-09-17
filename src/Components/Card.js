import React from "react"
import { FcLike,FcLikePlaceholder } from "react-icons/fc";
import { toast } from "react-toastify";

const Card = (props)=>{
    let course = props.course
    let likedCourses = props.likedCourses;
    let setLikedCourses = props.setLikedCourses;

    function clickHandler(){
        if(likedCourses.includes(course.id)){
            //pehele se liked hua pada hai
            setLikedCourses( (prev)=>prev.filter( (cid)=> cid!==course.id) );
            toast.warning("Liked Removed");
        }else{
            //pehele se like nahi hai ye course
            //insert karna hai liked course mai 
            if(setLikedCourses.length===0){
                setLikedCourses([course.id]);
            }else{
                //non-empty pehele se
                setLikedCourses( (prev)=>[...prev,course.id] );
            }
            toast.success("Liked Successfully");
        }
    }

    return(
        <div className="w-[300px] bg-slate-600 text-white rounded-md overflow-hidden">
            <div className="relative">
                <img src={course.image.url} alt={course.title} />

                <div className="w-[35px] h-[35px] flex justify-center bg-white rounded-full absolute right-2 bottom-0.5">
                    <button onClick={clickHandler}>
                        {
                            likedCourses.includes(course.id) ? (<FcLike fontSize="1.5rem"/>):(<FcLikePlaceholder fontSize="1.5rem"/>)
                        }
                    </button>
                </div>
            </div>

            <p className="text-center text-base font-bold">{course.title}</p>
            <p className="text-justify px-2 py-2">
                {
                    course.description.length>100?
                    (course.description.substr(0,200) + "..."):
                    (course.description)
                }
            </p>
        </div>
    );
}

export default Card;