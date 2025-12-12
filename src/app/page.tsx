"use client";

import { useState } from "react";
import type { GuestEntry } from "@/lib/types";
import { GuestForm } from "@/components/guest-form";
import { DishList } from "@/components/dish-list";
import { TreePine } from "lucide-react";

export default function Home() {
  const [guests, setGuests] = useState<GuestEntry[]>([]);

  const handleAddGuest = (guest: Omit<GuestEntry, "id">) => {
    setGuests((prevGuests) => [
      { ...guest, id: new Date().toISOString() },
      ...prevGuests,
    ]);
  };

  return (
    <div className="flex flex-col items-center min-h-screen w-full p-4 sm:p-8 bg-background/80 backdrop-blur-sm">
      <header className="w-full max-w-6xl mx-auto mb-8 text-center">
        <div className="flex items-center justify-center gap-4">
          <TreePine className="text-primary h-10 w-10 md:h-12 md:w-12" />
          <h1 className="text-5xl md:text-6xl font-bold font-headline text-foreground">
            Natal Chef
          </h1>
          <TreePine className="text-accent h-10 w-10 md:h-12 md:w-12" />
        </div>
        <p className="mt-2 text-lg text-muted-foreground max-w-xl mx-auto">
          Organize a ceia de Natal perfeita com seus amigos e família!
        </p>
      </header>

      <main className="w-full max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
        <div className="lg:col-span-1">
          <GuestForm onAddGuest={handleAddGuest} />
        </div>
        <div className="lg:col-span-2">
          <DishList guests={guests} />
        </div>
      </main>

      <footer className="w-full max-w-6xl mx-auto mt-12 text-center text-muted-foreground text-sm">
        <p>Feito com ❤️ para um Natal delicioso.</p>
      </footer>
    </div>
  );
}
