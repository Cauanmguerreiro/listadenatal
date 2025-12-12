import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { UtensilsCrossed, CakeSlice, Users, Gift, User } from "lucide-react";
import type { GuestEntry } from "@/lib/types";
import { Separator } from "@/components/ui/separator";

type DishListProps = {
  guests: GuestEntry[];
};

export function DishList({ guests }: DishListProps) {
  if (guests.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center rounded-xl border-2 border-dashed border-muted-foreground/30 bg-card/50 p-12 text-center h-full min-h-[400px]">
        <Gift className="h-16 w-16 text-muted-foreground/50 mb-4" />
        <h3 className="text-2xl font-bold font-headline text-muted-foreground">
          A lista da ceia está vazia!
        </h3>
        <p className="text-muted-foreground mt-2">
          Adicione o primeiro convidado no formulário para começar a organizar.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <h2 className="text-3xl md:text-4xl font-bold font-headline text-foreground">
        Ceia Coletiva
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {guests.map((guest) => (
          <Card
            key={guest.id}
            className="flex flex-col animate-in fade-in-0 zoom-in-95"
          >
            <CardHeader>
              <div className="flex items-center gap-3">
                <div className="flex-shrink-0 grid place-content-center bg-primary/10 text-primary rounded-full h-10 w-10">
                    <User className="w-5 h-5" />
                </div>
                <CardTitle className="font-headline text-2xl">{guest.name}</CardTitle>
              </div>
            </CardHeader>
            <CardContent className="flex flex-col flex-grow space-y-4 pt-0">
              {guest.companions && guest.companions.trim() !== "" && (
                <>
                  <div className="space-y-2">
                    <div className="flex items-center gap-2 text-sm font-semibold text-muted-foreground">
                      <Users className="w-4 h-4" />
                      <span>Acompanhantes</span>
                    </div>
                    <p className="text-sm text-foreground whitespace-pre-wrap pl-6">
                      {guest.companions}
                    </p>
                  </div>
                  <Separator />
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
          </Card>
        ))}
      </div>
    </div>
  );
}
