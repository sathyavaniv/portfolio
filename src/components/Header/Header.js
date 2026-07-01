import { Bars3Icon } from '@heroicons/react/24/solid'
import { useState } from 'react'

export default function Header() {
    const[toggleMenu, setToggleMenu]=useState(false)
    return (
        <header className="flex justify-between px-5 py-2 bg-purple-600">
            <a href="#" className="font-bold">Sathyavani</a>
            <nav className="hidden md:block">
                <ul className="flex ">
                    <li className="text-white"><a href='#hero'>Home</a></li>
                    <li className="text-white">About</li>
                    <li className="text-white"><a href='#projects'>Projects</a></li>
                    <li className="text-white">Contact</li>
                </ul>
            </nav>
            {toggleMenu && <nav className="block md:hidden">
                <ul className="flex flex-col text-white mobile-nav">
                    <li>Home</li>
                    <li>About</li>
                    <li>Projects</li>
                    <li>Contact</li>
                </ul>
            </nav>}
            <button onClick={()=>setToggleMenu(!toggleMenu)}className='block md:hidden'><Bars3Icon className='text-white h-5'/></button>
        </header>
    )
}