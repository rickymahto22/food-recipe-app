import React, { useContext } from 'react'
import { NavLink } from 'react-router-dom'
import { GlobalContext } from '../../context'

function NavBar() {
    const {searchParam, setSearchParam, handleSubmit} = useContext(GlobalContext)
    console.log(searchParam);
    
    return <nav className='flex justify-between items-center py-8 container mx-auto flex-col lg:flex-row gap-5 lg:gap-0'>
        <h2 className='text-3xl font-semibold'>
            <NavLink to={'/'} >Food Mania</NavLink>





        </h2>

        <form onSubmit={handleSubmit}>
            <input type="text"
                name='search'
                value={searchParam}
                onChange={(event)=> setSearchParam(event.target.value)}
        
                placeholder='🔍 Enter items..' className='bg-white/80 p-3 px-8 rounded-full  lg:w-96 shadow-lg shadow-red-100 focus:shadow-red-200 outline-1' />
        </form>
        <ul className='flex gap-5'>
            <li>
                <NavLink to={'/'} className='text-black hover:text-gray-700 duration-300 font-bold text-xl'>Home</NavLink>
            </li>
            <li>
                <NavLink to={'/favourites'} className='text-black hover:text-gray-700 duration-300 font-bold text-xl'>Favorites</NavLink>
            </li>

        </ul>
    </nav>
}

export default NavBar
