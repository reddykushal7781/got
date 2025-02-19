import React, { useState } from 'react'

const Navbar = ({typeOnSearch}) => {

  const [text, setText] = useState('');

  function handleChange(e){
    setText(e.target.value);
    typeOnSearch((e.target.value).toLowerCase());
  }

  return (
    <div className="nav w-[100%] h-[200px] bg-gradient-to-tr from-blue-400 via-[rgb(67, 134, 235)] to-purple-500 flex flex-col gap-[30px] justify-center items-center">
        <div className="title text-white text-4xl">People of GOT👑</div>
        <input onChange={handleChange} value={text} type="text" placeholder='Search the people of GOT' className='w-[280px] h-[30px] rounded-md pl-[10px]'/>
    </div>
  )
}

export default Navbar;