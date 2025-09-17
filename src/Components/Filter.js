import React from "react";

const Filter = (props) => {
    const filterData = props.filterData;
    const category = props.category;
    const setCategory = props.setCategory;

    function filterHandler(title) {
        setCategory(title);
    }

    return (
        <div className="w-11/12 flex flex-wrap space-x-4 mx-auto py-4 justify-center">
            {filterData.map((data) => {
                return (<button
                    key={data.id}
                    onClick={() => filterHandler(data.title)}
                    className={`py-1 px-3 border-2 rounded-md transition-all duration-200  text-white 
              ${category === data.title ? "bg-red-700 border-orange-400" : "bg-stone-800 border-transparent hover:border-white"}`}
                >
                    {data.title}
                </button>);
            })}
        </div>
    );
}

export default Filter;
