"use client";
import Image from "next/image";
import { useState } from "react";
import { useRouter } from "next/navigation";

export default function Home() {
  const router = useRouter()
  const [text, setText] = useState("")  
  const createTree = () => {
    router.push(`/generate?handle=${text}`)
  }  
  return (
    <main>
      <section className="bg-[#d2e823] min-h-screen grid grid-cols-2 gap-6">

        <div className="flex flex-col justify-center ml-[5vw]">
          <h1 className="text-7xl text-[#254f1a] font-black mt-40 ">
            A link in bio built for you.
          </h1>
          <p className="text-xl text-[#254f1a] mt-8 ">
            Join 70M+ people using Linktree for their link in bio. One link to help you share everything you create, curate and sell from your Instagram, TikTok, Twitter, YouTube and other social media profiles.
          </p>
          <div className="mt-8 flex gap-3">
            <input
            value={text}
            onChange={e => setText(e.target.value)}
              type="text"
              placeholder="linkt.ree/yourname"
              className="p-5 w-2/5 bg-white font-bold rounded-lg"
            />
            <button onClick={()=>createTree()} className="bg-[#254f1a]  w-2/5 text-white px-9 p-5 rounded-full font-semibold">
              Get Started for Free
            </button>
          </div>
        </div>
        <div className="flex flex-col justify-center items-center mr-[5vw] mt-40 max-h-9/12 relative rounded-4xl overflow-clip">
          <Image
            src="/hero-image.webp"
            alt="Hero Image"
            fill
            className="object-cover"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            loading="eager"
          />
        </div>
      </section>
      <section className="bg-[#2665d6] flex py-32 px-10 justify-between items-center w-full min-h-full">
        <div className="video w-2/5">
          <video autoPlay loop muted className="" src="https://assets.production.linktr.ee/static/curate/customise_your_linktree.webm"></video>
        </div>
           <div className="text max-w-1/2 flex flex-col gap-6 justify-start items-start">
            <h2 className="text-6xl text-[#d2e823] font-black mt-10 ">Create and customize your Linktree in minutes</h2>
            <p className="text-white text-lg font-semibold">Connect all your content across social media, websites, stores and more in one link in bio. Customize every detail or let Linktree automatically enhance it to match your brand and drive more clicks.</p>
            <button onClick={()=>createTree()} className="bg-[#d2e823]  w-2/5 px-9 p-5 rounded-full font-semibold">
              Get Started for Free
            </button>
           </div>
      </section>
      <section className="bg-[#780016] min-h-screen">
        <h1>Welcome to the Home Page</h1>
      </section>
      <section className="bg-[#e8efd6] min-h-screen">
        <h1>Welcome to the Home Page</h1>
      </section>
      <section className="bg-[#f3f3f1] min-h-screen">
        <h1>Welcome to the Home Page</h1>
      </section>
      <section className="bg-[#780016] min-h-screen">
        <h1>Welcome to the Home Page</h1>
      </section>
      <section className="bg-[#502274] min-h-screen">
        <h1>Welcome to the Home Page</h1>
      </section>
    </main>
  );
}
