"use client";

import dynamic from "next/dynamic";

const Stack = dynamic(() => import("./Stack").then((mod) => mod.Stack), {
  ssr: false,
  loading: () => (
    <section className="w-full mt-10">
      <div className="flex flex-col space-y-6">
        <h2 className="font-bold text-foreground">Stack</h2>
        <div className="flex flex-col gap-2">
          {[0, 1].map((row) => (
            <div key={row} className="h-9 rounded-full bg-card" />
          ))}
        </div>
      </div>
    </section>
  ),
});

export function StackLoader() {
  return <Stack />;
}
