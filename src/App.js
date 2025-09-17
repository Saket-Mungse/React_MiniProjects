import "./App.css";
import React from "react";
import {apiUrl,filterData} from "./data"
import NavBar from "./Components/NavBar";
import Filter from "./Components/Filter";
import Cards from "./Components/Cards"
import Spinner from "./Components/Spinner"
import { toast } from "react-toastify";
import { useEffect } from "react";
import { useState } from "react";


function App() {

    const[courses,setCourses] = useState([]);
    const[loading,setLoading] = useState(true);
    const[category,setCategory] = useState(filterData[0].title);

    async function fetchData(){
        setLoading(true);
        try{
            const result = await fetch(apiUrl);// wait for network
            const output = await result.json();//To convert result in json format

            //save data into a variable
            console.log(output);
            setCourses(output.data);
        }
        catch(error){
            toast.error("Something Went Wrong")
        }
        setLoading(false);
    }

    useEffect(()=>{
        fetchData();
    },[]);


  return (
    <div className="min-h-screen flex flex-col">
        <div>
            <NavBar/>
        </div>
        
        <div className="bg-gray-900">
            <div>
                <Filter filterData={filterData} category={category} setCategory={setCategory}/>
            </div>
            
            <div className="w-11/12 max-w-[1200px] mx-auto flex flex-wrap justify-center items-center min-h-[50vw]">
                {loading ? <Spinner/> : <Cards courses={courses} category={category}/>}
            </div>
        </div>
    </div>
  );
}

export default App;
