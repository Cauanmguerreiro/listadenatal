import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { UtensilsCrossed, CakeSlice, Users, User, Gift, Trash2 } from "lucide-react";
import type { GuestEntry } from "@/lib/types";
import { Separator } from "@/components/ui/separator";
import { Skeleton } from "./ui/skeleton";
import { Button } from "./ui/button";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";

type DishListProps = {
  guests: GuestEntry[];
  isLoading: boolean;
  currentUserId: string | null;
  onDeleteGuest: (guestId: string) => void;
};

export function DishList({ guests, isLoading, currentUserId, onDeleteGuest }: DishListProps) {
  
  if (isLoading) {
    return (
      <div className="space-y-8">
        <h2 className="text-4xl md:text-5xl font-bold font-headline text-foreground text-center lg:text-left drop-shadow-md">
          Ceia Coletiva
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <Skeleton className="h-64 w-full rounded-xl" />
          <Skeleton className="h-64 w-full rounded-xl" />
        </div>
      </div>
    );
  }
  
  if (guests.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center rounded-xl border-2 border-dashed border-muted-foreground/30 bg-card/70 p-12 text-center h-full min-h-[400px]">
        <Gift className="w-24 h-24 text-primary opacity-60 mb-6" strokeWidth={1} />
        <h3 className="text-2xl font-bold font-headline text-muted-foreground">
          A lista da ceia está vazia!
        </h3>
        <p className="text-muted-foreground mt-2 max-w-sm">
          Seja o primeiro a confirmar presença e adicione o que você vai levar!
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
              className="flex flex-col animate-in fade-in-0 zoom-in-95 bg-card/70 backdrop-blur-sm transition-all duration-300 hover:shadow-2xl shadow-lg border-white/20"
            >
              <div className="p-6 flex flex-col flex-grow">
                 <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <div className="flex-shrink-0 grid place-content-center bg-primary text-primary-foreground rounded-full h-16 w-16 shadow-lg border-4 border-card">
                        <User className="w-8 h-8" />
                    </div>
                    <CardTitle className="font-headline text-3xl text-foreground drop-shadow-md">{guest.name}</CardTitle>
                  </div>
                  {currentUserId === guest.id && (
                    <AlertDialog>
                      <AlertDialogTrigger asChild>
                        <Button variant="ghost" size="icon" className="h-8 w-8 flex-shrink-0 text-muted-foreground hover:bg-destructive/10 hover:text-destructive">
                          <Trash2 className="w-4 h-4" />
                          <span className="sr-only">Apagar</span>
                        </Button>
                      </AlertDialogTrigger>
                      <AlertDialogContent>
                        <AlertDialogHeader>
                          <AlertDialogTitle>Você tem certeza?</AlertDialogTitle>
                          <AlertDialogDescription>
                            Esta ação não pode ser desfeita. Isso removerá permanentemente sua confirmação e os pratos que você ia levar.
                          </AlertDialogDescription>
                        </AlertDialogHeader>
                        <AlertDialogFooter>
                          <AlertDialogCancel>Cancelar</AlertDialogCancel>
                          <AlertDialogAction onClick={() => onDeleteGuest(guest.id)} className="bg-destructive hover:bg-destructive/90">
                            Sim, apagar
                          </AlertDialogAction>
                        </AlertDialogFooter>
                      </AlertDialogContent>
                    </AlertDialog>
                  )}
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
