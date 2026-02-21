import { NextResponse } from "next/server";
import { readFile } from "fs/promises";
import { join } from "path";

export async function GET() {
  try {
    const filePath = join(process.cwd(), "bins.json");
    const data = await readFile(filePath, "utf-8");
    return NextResponse.json(JSON.parse(data));
  } catch {
    // bins.json 不存在时返回空数组，功能正常但无推荐卡头
    return NextResponse.json([]);
  }
}
