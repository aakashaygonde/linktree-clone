"use client"
import Image from 'next/image'
import React, { useState } from 'react'
import { ToastContainer, toast } from 'react-toastify';
import { useSearchParams } from 'next/navigation';

const page = () => {

    const searchParams = useSearchParams();
    // const [link, setLink] = useState("")
    // const [linktext, setLinktext] = useState("")
    const [links, setLinks] = useState([{ link: "", linktext: "" }])
    const [handle, sethandle] = useState( searchParams.get('handle') ?? "")
    const [pic, setpic] = useState("")
    const [desc, setdesc] = useState("")

    const handleChange = (index, link, linktext) => {
        setLinks((initialLinks) => {
            return initialLinks.map((item, i) => {
                if (i == index) { 
                    return { link, linktext };
                }
                else {
                    return item;
                }   
            })
        })
    }

    const addLink = () => {
        setLinks(links.concat([{ link: "", linktext: "" }]))
    }

    const submitLinks = async () => {
        const myHeaders = new Headers();
        myHeaders.append("Content-Type", "application/json");

        const raw = JSON.stringify({
            "links": links,
            "handle": handle,
            "pic": pic,
            "desc": desc
        });

        const requestOptions = {
            method: "POST",
            headers: myHeaders,
            body: raw,
            redirect: "follow"
        };

        console.log({ handle, links, pic });

        const r = await fetch("http://localhost:3000/api/add", requestOptions)
        const result = await r.json()
        if (result.success) {
            toast.success(result.message)
            setLinks([])
            setpic("")
            sethandle("")
            setdesc("")
        }
        else {  
            toast.error(result.message)
        }
    }

    return (

        <div className='bg-[#225ac0] min-h-screen grid grid-cols-2 '>
            <div className="col1 flex flex-col justify-center ml-[5vw] gap-5">
                <h1 className='text-4xl font-extrabold text-white text-shadow-md'>Create your Linktree</h1>
                <div className="flex flex-col justify-center gap-5">
                    <div className='item flex flex-col gap-5'>
                        <h2 className='font-semibold text-white text-xl'>Step 1 : Claim your Handle</h2>
                        <div className='mx-4 flex flex-col gap-3'>
                            <input type="text" value={handle } onChange={e => { sethandle(e.target.value) }} className='bg-white p-2 px-5 rounded-full shadow-lg focus:outline-blue-950 border border-blue-950' placeholder='Choose a handle' />
                        </div>
                    </div>
                    <div className="item flex flex-col gap-5">
                        <h2 className='font-semibold text-white text-xl'>Step 2 : Add Links</h2>
                        {links && links.map((item, index) => {
                            return <div key={index} className='mx-4 flex items-center gap-3'>
                                <input type="text" value={ item.link || ""} onChange={e => { handleChange(index, e.target.value, item.linktext) }} className='bg-white p-2 w-10/12 px-5 rounded-full shadow-lg focus:outline-blue-950 border border-blue-950' placeholder='Enter Link ' />
                                <input type="text" value={item.linktext || ""} onChange={e => { handleChange(index , item.link , e.target.value ) }} className='bg-white p-2 w-10/12 px-5 rounded-full shadow-lg focus:outline-blue-950 border border-blue-950' placeholder='Enter Link Text' />
                            </div>
                        })}
                        <button onClick={() => addLink()} className="bg-[#05133ae2] text-lg w-1/3 text-white hover:bg-[#020a21] px-4 py-2 rounded-full font-bold">
                            + Add Link
                        </button>
                    </div>

                    <div className="item flex flex-col gap-5">
                        <h2 className='font-semibold text-white text-xl'>Step 3 : Add a Picture</h2>
                        <div className='mx-4 flex flex-col items-center gap-3'>
                            <input type="text" value={pic || ""} onChange={e => { setpic(e.target.value) }} className='bg-white p-2 px-5 w-full rounded-full shadow-lg focus:outline-blue-950 border border-blue-950' placeholder='Enter Link' />
                            <input type="text" value={desc || ""} onChange={e => { setdesc(e.target.value) }} className='bg-white p-2 px-5 w-full rounded-full shadow-lg focus:outline-blue-950 border border-blue-950' placeholder='Enter Description' />
                            <button disabled={pic =="" || handle =="" || links[0].linktext =="" || desc ==""} onClick={() => { submitLinks() }} className="disabled:bg-[#32394be2] bg-[#05133ae2] text-lg w-fit text-white hover:bg-[#020a21] px-4 py-2 rounded-full font-bold">
                                Create your Linktree
                            </button>
                        </div>
                    </div>
                </div>
            </div>
            <div className="col2 w-full min-h-screen relative">
                <Image src="/banner-login.webp" fill
                    className="object-cover" alt="Banner Login"
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            loading="eager" />
            </div>
            <ToastContainer />
        </div>
    )
}

export default page
