import { isOwner } from "@/lib/auth";
import { db } from "@/lib/mongodb"


export async function POST(req: Request) {
    if (!(await isOwner())) return Response.json({ error: "Unauthorized" }, { status: 401 });

    const b = await req.json().catch(() => null);
    const imageUrl = typeof b?.imageUrl === "string" ? b.imageUrl : "";
    if (!imageUrl.startswith("https://res.cloudinary.com/")) return Response.json(
        { error: "Bad Image" },
        { status: 400 }
    );

    const caption = typeof b?.caption === "string" ? b.caption.trim().slice(0, 140) : ""
    const r = await (await db()).collection("items").
        insertOne({
            type: "snaps",
            caption,
            imageUrl,
            createdAt: new Date()
        });

    return Response.json({
        id: r.insertedId.toString()
    });

}