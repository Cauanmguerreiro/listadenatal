"use client";

import { useState } from "react";
import type { GuestEntry } from "@/lib/types";
import { GuestForm } from "@/components/guest-form";
import { DishList } from "@/components/dish-list";
import { Snowflake } from "lucide-react";
import { generateDishImage } from "@/ai/flows/generate-dish-image-flow";

export default function Home() {
  const [guests, setGuests] = useState<GuestEntry[]>([]);
  const [isGenerating, setIsGenerating] = useState(false);

  const handleAddGuest = async (guest: Omit<GuestEntry, "id" | "imageUrl">) => {
    setIsGenerating(true);
    try {
      const { imageUrl } = await generateDishImage({
        savoryDish: guest.savoryDish,
        sweetDish: guest.sweetDish,
      });

      setGuests((prevGuests) => [
        { ...guest, id: new Date().toISOString(), imageUrl },
        ...prevGuests,
      ]);
    } catch (error) {
      console.error("Erro ao gerar imagem:", error);
      // Adicionar o convidado mesmo se a geração da imagem falhar, com uma imagem padrão
      setGuests((prevGuests) => [
        { ...guest, id: new Date().toISOString(), imageUrl: "/placeholder-image.jpg" }, // Adicione uma imagem padrão no public
        ...prevGuests,
      ]);
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <div className="flex flex-col items-center min-h-screen w-full p-4 sm:p-8 bg-background/80 dark:bg-background/80 backdrop-blur-md">
      <header className="w-full max-w-6xl mx-auto mb-12 text-center">
        <div className="flex items-center justify-center gap-4">
          <Snowflake className="text-primary h-10 w-10 md:h-12 md:w-12 animate-spin-slow" />
          <h1 className="text-6xl md:text-8xl font-bold font-headline text-foreground drop-shadow-[0_2px_3px_rgba(0,0,0,0.4)]">
            Lista de Natal
          </h1>
          <Snowflake className="text-accent h-10 w-10 md:h-12 md:w-12 animate-spin-slow-reverse" />
        </div>
        <p className="mt-4 text-xl text-muted-foreground max-w-2xl mx-auto">
          A magia do Natal está no ar! Vamos celebrar juntos em família e criar memórias inesquecíveis. Nosso encontro será no dia 24/12, na Rua Bagé, 54.
        </p>
      </header>

      <main className="w-full max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-12 items-start">
        <div className="lg:col-span-1">
          <GuestForm onAddGuest={handleAddGuest} isGenerating={isGenerating} />
        </div>
        <div className="lg:col-span-2">
          <DishList guests={guests} />
        </div>
      </main>

      <footer className="w-full max-w-6xl mx-auto mt-16 text-center text-muted-foreground text-sm">
        <p>Feito com ❤️ para um Natal delicioso e cheio de alegria.</p>
      </footer>
    </div>
  );
}
