import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { UtensilsCrossed, CakeSlice, Users, User, Gift } from "lucide-react";
import type { GuestEntry } from "@/lib/types";
import { Separator } from "@/components/ui/separator";
import Image from "next/image";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { Skeleton } from "./ui/skeleton";

type DishListProps = {
  guests: GuestEntry[];
};

export function DishList({ guests }: DishListProps) {
  const emptyStateImage = PlaceHolderImages.find(p => p.id === 'empty-state') || PlaceHolderImages[0];
  
  if (guests.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center rounded-xl border-2 border-dashed border-muted-foreground/30 bg-card/70 p-12 text-center h-full min-h-[400px]">
        <Gift className="w-24 h-24 text-primary opacity-60 mb-6" strokeWidth={1} />
        <h3 className="text-2xl font-bold font-headline text-muted-foreground">
          A lista da ceia está vazia!
        </h3>
        <p className="text-muted-foreground mt-2 max-w-sm">
          Adicione o primeiro convidado no formulário para começar a organizar a festa.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <h2 className="text-4xl md:text-5xl font-bold font-headline text-foreground text-center lg:text-left drop-shadow-md">
        Ceia Coletiva
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {guests.map((guest) => {
          return (
            <Card
              key={guest.id}
              className="group flex flex-col animate-in fade-in-0 zoom-in-95 bg-card/70 backdrop-blur-sm transition-all duration-300 hover:!scale-105 hover:shadow-2xl shadow-lg border-white/20"
            >
              <CardHeader className="relative h-48 w-full overflow-hidden p-0 rounded-t-lg">
                 {guest.imageUrl ? (
                    <Image
                      src={guest.imageUrl}
                      alt={`Imagem festiva para ${guest.name}`}
                      fill
                      style={{ objectFit: 'cover' }}
                      className="opacity-90 group-hover:opacity-100 transition-opacity"
                    />
                  ) : (
                    <Skeleton className="h-full w-full" />
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
              </CardHeader>
              <div className="p-6 pt-4 flex flex-col flex-grow">
                 <div className="flex items-center gap-3 -mt-16">
                  <div className="flex-shrink-0 grid place-content-center bg-primary text-primary-foreground rounded-full h-16 w-16 shadow-lg border-4 border-card">
                      <User className="w-8 h-8" />
                  </div>
                  <CardTitle className="font-headline text-3xl text-white drop-shadow-md pt-12">{guest.name}</CardTitle>
                </div>

                <CardContent className="flex flex-col flex-grow space-y-4 pt-6 px-0 pb-0">
                  {guest.companions && guest.companions.trim() !== "" && (
                    <>
                      <div className="space-y-2">
                        <div className="flex items-center gap-2 text-sm font-semibold text-muted-foreground">
                          <Users className="w-4 h-4" />
                          <span>Acompanhantes</span>
                        </div>
                        <p className="text-foreground whitespace-pre-wrap pl-6">
                          {guest.companions}
                        </p>
                      </div>
                      <Separator className="bg-border/50"/>
                    </>
                  )}

                  <div className="space-y-2">
                    <div className="flex items-center gap-2 text-sm font-semibold text-muted-foreground">
                      <UtensilsCrossed className="w-4 h-4 text-accent" />
                      <span>Prato Salgado</span>
                    </div>
                    <p className="text-lg font-semibold text-foreground pl-6">
                      {guest.savoryDish}
                    </p>
                  </div>

                   <Separator className="bg-border/50"/>

                  <div className="space-y-2">
                    <div className="flex items-center gap-2 text-sm font-semibold text-muted-foreground">
                      <CakeSlice className="w-4 h-4 text-accent" />
                      <span>Prato Doce</span>
                    </div>
                    <p className="text-lg font-semibold text-foreground pl-6">
                      {guest.sweetDish}
                    </p>
                  </div>
                </CardContent>
              </div>
            </Card>
          )
        })}
      </div>
    </div>
  );
}
