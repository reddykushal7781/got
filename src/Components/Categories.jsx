import React, { useEffect, useState } from 'react';

const Categories = ({data, selectCategory, searchedText}) => {

    const [selectedBtn, setSelectedBtn] = useState(null);
    useEffect(() => {
      if(searchedText.trim() !== ''){
        setSelectedBtn(null);
      }
    }, [searchedText])

    function handleClick(e){
      let val = parseInt(e.target.id);
      setSelectedBtn(val);
      selectCategory(val);
    }

  return (
    <>
        <div className="cont flex w-[100%] h-[100px] gap-[20px] justify-center items-center">
            {data.map((element, index) => (
                <button onClick={handleClick} className={`h-[30px]
                ${selectedBtn === index ? 'bg-white text-black' : 'bg-black text-white'}
                px-[10px] 
                hover:bg-white hover:text-black cursor-pointer
                border-[1px] border-solid border-black
                rounded-md border-1px border-solid border-black`} key={index} id={index}>{element["name"]}</button>
            ))}
        </div>
    </>
  )
}

export default Categories;