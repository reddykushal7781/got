import React from 'react';

const SingleItem = ({item}) => {
  return (
    <>
        <div className="item bg-blue-300 w-[400px] h-[240px] flex flex-col items-center rounded-[10px] gap-[10px] relative py-[10px] px-[10px]">
            <div className="img-cont h-[70px] w-[70px] rounded-full overflow-hidden border-[1px] border-solid border-black">
                <img src={item["image"]} alt="img" className='rounded-full h-[70px] w-[70px]'/>
            </div>
            
            <h1 className='text-[25px] font-bold'>{item["name"]}</h1>
            <div className='text-center'>{item["description"]}</div>
            <a href={item["wikiLink"]} className="w-full flex justify-center">
                <button className='bg-black w-[150px] h-[30px] text-white absolute bottom-2 left-1/2 transform -translate-x-1/2 rounded-[5px]'>
                    Know More
                </button>
            </a>

        </div>
    </>
  )
}

export default SingleItem