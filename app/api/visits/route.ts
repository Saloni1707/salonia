import { db } from "@/lib/mongodb";

export async function POST() {
  const stats = (await db()).collection("site_stats");
  await stats.updateOne(
    { _id: "site-visits" },
    { $inc: { count: 1 }, $setOnInsert: { createdAt: new Date() } },
    { upsert: true }
  );
  const record = await stats.findOne({ _id: "site-visits" });
  return Response.json({ visits: record?.count ?? 0 }, { headers: { "Cache-Control": "no-store" } });
}
