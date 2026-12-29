import { NextResponse } from "next/server";

const GAME_ID = "107778070777162";

type RobloxServer = {
  id: string;
  playing: number;
  maxPlayers: number;
  ping?: number;
};

export async function GET() {
  try {
    const url = `https://games.roblox.com/v1/games/${GAME_ID}/servers/Public?sortOrder=Asc&limit=100`;
    const response = await fetch(url, {
      headers: { Accept: "application/json" },
      cache: "no-store",
    });

    if (!response.ok) {
      return NextResponse.json(
        { error: "Roblox API error", servers: [] },
        { status: response.status }
      );
    }

    const data = await response.json();
    const servers: RobloxServer[] = (data.data || [])
      .filter((server: RobloxServer) =>
        server.playing < server.maxPlayers &&
        server.maxPlayers > 0 &&
        server.maxPlayers - server.playing <= 7
      )
      .sort((a: RobloxServer, b: RobloxServer) =>
        (b.maxPlayers - b.playing) - (a.maxPlayers - a.playing)
      );

    return NextResponse.json({ servers });
  } catch {
    return NextResponse.json(
      { error: "サーバー取得に失敗しました", servers: [] },
      { status: 500 }
    );
  }
}
