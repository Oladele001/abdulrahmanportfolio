import React from 'react'
import image from "../assets/react.jpg"

const Sectionone = () => {
  return (
    <div className='flex flex-col items-center'>
        <div className='w-60 h-64 rounded-full mt-12'>
            <img src={image} alt="" className='w-60 h-64 rounded-full m-auto' />
        </div>
        <div>
            <h1>Qozeem AbdulRahman</h1>
            <h3>Frontend Developer</h3>
            <hr className='border-4 border-e-yellow-400' />
            <button>Contact me </button>
            <button>Resume</button>
            <div><h1><a href="#">1</a></h1></div>
            <div><h1><a href="#">2</a></h1></div>
            <div><h1><a href="#">3</a></h1></div>
        </div>
    </div>
  )
}

export default Sectionone