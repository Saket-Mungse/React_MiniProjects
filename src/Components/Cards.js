import React from "react";
import Card from "./Card";
import { useState } from "react"; 

const Cards = (props)=>{
    const courses = props.courses;
    const category = props.category;



    const [likedCourses,setLikedCourses] =  useState([]);

    //return a list of all courses received from the api respaonse
    function getCourses(){
        if(category==="All"){
            let allCourses = [];
            Object.values(courses).forEach((courseCategory)=>{
                courseCategory.forEach((course)=>{
                    allCourses.push(course);
                })
            })
            return allCourses;
        }
        else{
            //main sirf specific category ka array pass karuga
            return courses[category];
        }
    }

    return(
        <div className="flex flex-wrap justify-center gap-4 mb-4">
            {
                getCourses().map((course)=>{
                    return(<Card key={course.id} course={course} likedCourses={likedCourses} setLikedCourses={setLikedCourses}/>);
                })
            }
        </div>
    );
}

export default Cards;