import React from 'react'
import "../index.css"

const Navbar = () => {
  return (
	<nav className='flex py-1 justify-around bg-indigo-800 text-white'>
		<div className="logo">
			<span className='font-bold text-xl'>MiTodo</span>
		</div>
	  <ul className="flex gap-7">
		<li className='cursor-pointer hover:underline  t'>Home</li>
		<li className='cursor-pointer hover:underline  t'>Your Tasks</li>
	  </ul>
	</nav>
  )
}

export default Navbar
