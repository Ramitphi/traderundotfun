import { NextResponse } from "next/server";
import { env } from "~/env";
import { syncAllSolanaTokens } from "~/server/api/services/token.service";

export const maxDuration = 300;

export async function GET(request: Request) {
  const cronToken = request.headers.get("Authorization");

  if (!cronToken) {
    return NextResponse.json({ message: "UNAUTHORIZED" }, { status: 401 });
  }

  const hasBearerPrefix = cronToken?.startsWith("Bearer ");

  if (!hasBearerPrefix) {
    return NextResponse.json({ message: "UNAUTHORIZED" }, { status: 401 });
  }

  const token = cronToken.slice(7);

  if (token !== env.CRON_SECRET) {
    return NextResponse.json({ message: "UNAUTHORIZED" }, { status: 401 });
  }

  try {
    const { totalSnapshots, totalSynced } = await syncAllSolanaTokens();

    return NextResponse.json({ totalSnapshots, totalSynced }, { status: 200 });
  } catch (error) {
    console.error(error);

    return NextResponse.json(
      { message: "Token synchronization failed" },
      { status: 500 },
    );
  }
}
