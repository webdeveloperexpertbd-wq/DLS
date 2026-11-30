"use client";

import Link from "next/link";
import { useState } from "react";

export default function ContentEditor() {
  const [heading, setHeading] = useState("A helping hand for everyday life.");
  const [description, setDescription] = useState(
    "Find trusted people for personal assistance, companionship, errands and family support."
  );

  return (
    <main className="container section max-w-3xl">
      <Link href="/admin" className="text-sm font-bold text-emerald-700">
        ← CMS Dashboard
      </Link>
      <h1 className="mt-4 text-3xl font-black">Homepage content</h1>
      <p className="mt-2 text-slate-600">
        Editor preview. Persist changes to a protected Supabase CMS table in the next integration stage.
      </p>
      <div className="card mt-7 space-y-4">
        <label className="block text-sm font-bold">
          Hero heading
          <input
            value={heading}
            onChange={(event) => setHeading(event.target.value)}
            className="mt-2 w-full rounded-xl border p-3 font-normal"
          />
        </label>
        <label className="block text-sm font-bold">
          Hero description
          <textarea
            value={description}
            onChange={(event) => setDescription(event.target.value)}
            rows={4}
            className="mt-2 w-full rounded-xl border p-3 font-normal"
          />
        </label>
        <div className="rounded-xl bg-emerald-50 p-4">
          <p className="font-bold">{heading}</p>
          <p className="mt-2 text-sm">{description}</p>
        </div>
      </div>
    </main>
  );
}
