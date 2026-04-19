// <!-- CUSTOMIZE --> replace "ENTITY" + fields with customer's real entity
"use client";
import { useEffect, useState } from "react";
import { createClient } from "@supabase/supabase-js";

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
);

type Row = { id: string; name: string; created_at: string };

export default function Home() {
  const [rows, setRows] = useState<Row[]>([]);
  useEffect(() => {
    supabase.from("entity").select("*").order("created_at", { ascending: false })
      .then(({ data }) => setRows((data ?? []) as Row[]));
  }, []);
  return (
    <main className="min-h-screen bg-[#fafafa] p-10">
      <h1 className="font-serif text-4xl text-[#09090b]">ENTITY 管理</h1>
      <ul className="mt-8 space-y-2">
        {rows.map((r) => (
          <li key={r.id} className="rounded-lg border border-[#e4e4e7] bg-white p-4">
            {r.name}
          </li>
        ))}
      </ul>
    </main>
  );
}
