import {ObjectId} from "mongodb";
import { isOwner } from "@/lib/auth";
import {db} from "@/lib/mongodb";
import { articleImageUrls, deleteCloudinaryImages } from "@/lib/cloudinary-images";

type Ctx = {params:Promise<{id:string}>};

export async function PATCH(req:Request,{params}:Ctx){
    if (!(await isOwner())) return Response.json({error:"Unauthorized"},{status:401});
    const{id} = await params;
    if (!ObjectId.isValid(id)) return Response.json({error:"Bad id"},{status:400});

    const b = await req.json().catch(()=> null);
    const set: Record<string,string | boolean> = {};
    if(typeof b?.title === "string" && b.title.trim()) set.title = b.title.trim().slice(0,150);
    if (typeof b?.body === "string" && b.body.trim()) set.body = b.body.slice(0,50000);
    if (typeof b?.imageUrl === "string" && b.imageUrl.startsWith("https://res.cloudinary.com/")) set.imageUrl = b.imageUrl;
    if (typeof b?.personal === "boolean") set.personal = b.personal;
    if (!Object.keys(set).length) return Response.json({error:"Nothing to update"},{status:400});

    const col = (await db()).collection("items");
    const existing = await col.findOne({_id:new ObjectId(id),type:"article"});
    if (!existing) return Response.json({error:"Article not found"},{status:404});
    await col.updateOne({_id:new ObjectId(id),type:"article"},{$set: set });
    const oldImages = articleImageUrls({ imageUrl: existing.imageUrl, body: existing.body });
    const newImages = articleImageUrls({
        imageUrl: typeof set.imageUrl === "string" ? set.imageUrl : existing.imageUrl,
        body: typeof set.body === "string" ? set.body : existing.body,
    });
    for (const url of newImages) oldImages.delete(url);
    if (oldImages.size) await deleteCloudinaryImages(oldImages);
    return Response.json({ok:true});
}

export async function DELETE(_req:Request,{params}:{params:Promise<{id:string}>}){
    if (!(await isOwner())) return Response.json({error:"Unauthorized"},{status:401});
    const {id} = await params;
    if(!(ObjectId.isValid(id))) return Response.json({error:"Bad id"},{status:400});

    const col = (await db()).collection("items");
    const article = await col.findOne({_id:new ObjectId(id),type:"article"});
    if (!article) return Response.json({error:"Article not found"},{status:404});
    await col.deleteOne({_id:new ObjectId(id),type:"article"});
    await deleteCloudinaryImages(articleImageUrls({ imageUrl: article.imageUrl, body: article.body }));

    return Response.json({ok:true});
}
