"use client";
import Link from 'next/link'
import React from 'react'
import Image from 'next/image'
import { usePathname } from "next/navigation";


const Navbar = () => {
    const pathname = usePathname();
    const showNavbar = ["/"].includes(pathname);


    return (
        <> {showNavbar && <div className="navcontainer  fixed top-12 left-20 right-20 z-10">
            <nav className='bg-white text-[#100f0f] flex justify-between items-center px-4 py-3  rounded-full shadow-md'>
                <div className="left flex items-center gap-15">
                    <div className="logo ml-8">
                        <img className='w-30' src="/logo.svg" alt="Logo" />
                    </div>
                    <div>
                        <ul className='flex gap-4 font-medium text-gray-700'>
                            <Link href="/"><li className='hover:bg-[#eff0ec] py-3 px-2 rounded-md'>Products</li></Link>
                            <Link href="/"><li className='hover:bg-[#eff0ec] py-3 px-2 rounded-md'>Templates</li></Link>
                            <Link href="/"><li className='hover:bg-[#eff0ec] py-3 px-2 rounded-md'>Marketplace</li></Link>
                            <Link href="/"><li className='hover:bg-[#eff0ec] py-3 px-2 rounded-md'>Learn</li></Link>
                            <Link href="/"><li className='hover:bg-[#eff0ec] py-3 px-2 rounded-md'>Pricing</li></Link>
                        </ul>
                    </div>
                </div>
                <div className="right flex gap-2">
                    <button className='bg-[#eff0ec] hover:bg-[#e1e1e0] text-black font-semibold p-5 px-7 rounded-lg'>Log in</button>
                    <button className='bg-[#1e2330] text-white font-semibold p-5 px-7 rounded-full'>Sign up free </button>
                </div>
            </nav>
        </div>}
        </>
    )
}

export default Navbar
