"use client";

import { useEffect, useState } from "react";

type Server = {
  id: string;
  playing: number;
  maxPlayers: number;
  ping?: number;
};

export default function Home() {
  const [servers, setServers] = useState<Server[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [visited, setVisited] = useState<string[]>([]);

  useEffect(() => {
    const saved = localStorage.getItem("egg-hop-visited");
    if (saved) setVisited(JSON.parse(saved));
  }, []);

  async function searchServers() {
    setLoading(true);
    setError("");
    try {
      const response = await fetch("/api/servers");
      if (!response.ok) throw new Error("サーバーを取得できませんでした");
      const data = await response.json();
      setServers(data.servers || []);
    } catch (e) {
      setError(e instanceof Error ? e.message : "エラーが発生しました");
    } finally {
      setLoading(false);
    }
  }

  function joinServer(server: Server) {
    const next = [server.id, ...visited.filter((id) => id !== server.id)];
    setVisited(next);
    localStorage.setItem("egg-hop-visited", JSON.stringify(next));
    window.open(`https://www.roblox.com/games/start?placeId=107778070777162&gameInstanceId=${server.id}`, "_blank");
  }

  const available = servers.filter((server) => server.maxPlayers - server.playing >= 1);

  return (
    <main className="container">
      <h1 className="title">🥚 Egg Server Hop</h1>
      <p className="subtitle">Robloxのサーバーを探して、空いているサーバーに移動しよう！</p>
      <section className="panel">
        <h2>サーバー検索</h2>
        <p className="muted">空き人数の多いサーバーを探します。</p>
        <button className="join" onClick={searchServers} disabled={loading}>{loading ? "検索中..." : "サーバーを検索"}</button>
        {error && <p>{error}</p>}
      </section>
      <section className="panel">
        <h2>検索結果（{available.length}件）</h2>
        {available.length === 0 && <p className="muted">まだ結果がありません。検索ボタンを押してね。</p>}
        {available.map((server) => (
          <div className="server" key={server.id}>
            <div>
              <strong>空き {server.maxPlayers - server.playing} 人</strong>
              <p className="muted">{server.playing} / {server.maxPlayers} 人{visited.includes(server.id) ? " ・訪問済み" : ""}</p>
            </div>
            <button className="join" onClick={() => joinServer(server)}>JOIN</button>
          </div>
        ))}
      </section>
      <p className="muted">訪問履歴：{visited.length} サーバー</p>
    </main>
  );
}
