"use client";
import { useState } from "react";
import { createClient } from "@supabase/supabase-js";

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
);

export default function Page() {
  const [name, setName] = useState("");
  const [code, setCode] = useState("");
  const [freitag, setFreitag] = useState(false);
  const [samstag, setSamstag] = useState(false);
  const [sonntag, setSonntag] = useState(true);
  const [feiertag, setFeiertag] = useState(true);
  const [freunde, setFreunde] = useState("");
  const [ferienStart, setFerienStart] = useState("");
  const [ferienEnde, setFerienEnde] = useState("");
  const [message, setMessage] = useState("");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();

    const { data: user, error } = await supabase
      .from("users")
      .select("*")
      .eq("username", name)
      .eq("code", code)
      .maybeSingle();

    if (error || !user) {
      setMessage("Name oder Code ungültig!");
      return;
    }

    await supabase.from("availabilities").upsert({
      user_id: user.id,
      friday: freitag,
      saturday: samstag,
      sunday: sonntag,
      feiertag: feiertag
    });

    if (freunde.trim()) {
      const friendList = freunde.split(",").map(f => f.trim());
      await supabase.from("friends").insert(
        friendList.map(f => ({ user_id: user.id, friend_name: f }))
      );
    }

    if (ferienStart && ferienEnde) {
      await supabase.from("vacations").insert({
        user_id: user.id,
        start_date: ferienStart,
        end_date: ferienEnde
      });
    }

    setMessage("Daten erfolgreich gespeichert!");
  }

  return (
    <div className="p-6 max-w-md mx-auto">
      <h1 className="text-xl font-bold mb-4">Ministranten-Einstellungen</h1>
      <form onSubmit={handleSubmit}>
        <input placeholder="Name" value={name} onChange={e => setName(e.target.value)} className="border p-2 w-full mb-2" />
        <input placeholder="Zugangscode" value={code} onChange={e => setCode(e.target.value)} className="border p-2 w-full mb-2" />
        <label><input type="checkbox" checked={freitag} onChange={e => setFreitag(e.target.checked)} /> Freitag</label><br />
        <label><input type="checkbox" checked={samstag} onChange={e => setSamstag(e.target.checked)} /> Samstag</label><br />
        <label><input type="checkbox" checked={sonntag} onChange={e => setSonntag(e.target.checked)} /> Sonntag</label><br />
        <label><input type="checkbox" checked={feiertag} onChange={e => setFeiertag(e.target.checked)} /> Feiertag</label><br />
        <input placeholder="Freunde (Kommagetrennt)" value={freunde} onChange={e => setFreunde(e.target.value)} className="border p-2 w-full mb-2" />
        <label>Urlaub von:</label>
        <input type="date" value={ferienStart} onChange={e => setFerienStart(e.target.value)} className="border p-2 w-full mb-2" />
        <label>bis:</label>
        <input type="date" value={ferienEnde} onChange={e => setFerienEnde(e.target.value)} className="border p-2 w-full mb-2" />
        <button className="bg-blue-500 text-white p-2 w-full rounded">Speichern</button>
      </form>
      {message && <p className="mt-4 text-green-600">{message}</p>}
    </div>
  );
}