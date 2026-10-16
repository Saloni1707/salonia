import { ObjectId } from "mongodb";
import { isOwner } from "@/lib/auth";
import { db } from "@/lib/mongodb";

export async function DELETE(_req: Request, { params }: { params: Promise<{ id: string }> }) {
    if (!(await isOwner())) return Response.json(
        { error: "Unauthorized" },
        { status: 401 }
    )
    const { id } = await params;
    if (!ObjectId.isValid(id)) return Response.json({ error: "Bad Id" }, { status: 400 })

    await (await db()).collection("items").deleteOne({
        _id: new ObjectId(id),
        type: "snap"
    });

    return Response.json({
        ok: true
    });
}