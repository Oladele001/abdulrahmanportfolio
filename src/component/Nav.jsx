import React from 'react'

const Nav = () => {
  return (
    <div>
        <nav className=' w-screen h-16 flex justify-between p-2 bg-slate-100 shadow-[0_2px_12px_1px_gray]'>
            <div className='w-44 h-10 border-2 border-black'>
                <p>Lorem ipsum dolor amet.</p>
            </div>
            <div className='w-1/2 h-10 border-2 border-black md:flex justify-between hidden'>
                <div className='flex gap-4'>
                    <div className='w-12 h-10 border-2 bg-red-300'></div>
                    <div className='w-12 h-10 border-2 bg-red-300'></div>
                    <div className='w-12 h-10 border-2 bg-red-300'></div>
                </div>
                <div className='flex gap-4 p-1'>
                    <a href="" className='border-2 w-fit h-fit border-black rounded-lg'>Olaoluwa</a>
                    <a href="" className='border-2 w-fit h-fit border-black rounded-lg'>Olaoluwa</a>
                    <a href="" className='border-2 w-fit h-fit border-black rounded-lg'>Olaoluwa</a>
                    <a href="" className='border-2 w-fit h-fit border-black rounded-lg'>Olaoluwa</a>
                </div>
            </div>
        </nav>
    </div>
  )
}

export default Nav;