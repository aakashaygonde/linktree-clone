import Link from "next/link";
import clientPromise from "@/lib/mongodb";
import { notFound } from "next/navigation";

export default async function Page({ params }) {
    const { handle } = await params
    const client = await clientPromise
    const db = client.db("bittree")
    const collection = db.collection("links")

    // If the handle already exists, return error
    
    const doc = await collection.findOne({ handle: handle })
    if (!doc) {
        return notFound()
    }


    const item = {
        "_id": {
            "$oid": "6952ad5e465bbeab69ef3121"
        },
        "links": [
            {
                "link": "Insta",
                "linktext": "https://www.instagram.com/aakashhaygonde/"
            },
            {
                "link": "Linkedin",
                "linktext": "https://www.linkedin.com/in/aakash-haygonde/?originalSubdomain=in"
            },
            {
                "link": "Facebook",
                "linktext": "https://www.facebook.com/aakash.haygonde/"
            }
        ],
        "handle": "aakashhaygonde",
        "pic": "https://media.licdn.com/dms/image/v2/D4D03AQH3HtQ4XqmVCw/profile-displayphoto-shrink_400_400/B4DZa6qnGfGYAg-/0/1746888455428?e=1768435200&v=beta&t=TuFC8qsFzuNPvT8vdVbKapcyIrep92jKOZV5XcV3TeU",
        "desc": "Hey, here's all links to my stuff."
    }

    return <div className="flex min-h-screen bg-purple-400 justify-center items-start py-20">
       {item && <div className="w-40 flex flex-col justify-center items-center gap-5 p-5 rounded-3xl">
            <img className="photo rounded-full" src={item.pic} alt="profile" />
            <span className="font-bold text-xl ">@{item.handle}</span>
            <span className="desc min-w-xs text-center">{item.desc}</span>
            <div className="links">
                {item.links.map((item, index) => {
                    return <Link key={index}  href={item.linktext}><div className="bg-purple-100 py-4 shadow-lg flex justify-center px-2 min-w-96 rounded-md my-4">
                        {item.link}
                        
                    </div></Link>
                })}
            </div>
        </div>}
    </div>
}