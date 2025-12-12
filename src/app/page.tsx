"use client";

import { useEffect, useMemo, useState } from "react";
import type { Guest, Dish } from "@/lib/types";
import { GuestForm } from "@/components/guest-form";
import { DishList } from "@/components/dish-list";
import { Snowflake } from "lucide-react";
import {
  useAuth,
  useCollection,
  useFirebase,
  useMemoFirebase,
  useUser,
} from "@/firebase";
import { setDocumentNonBlocking, deleteDocumentNonBlocking } from "@/firebase/non-blocking-updates";
import { collection, doc, query, where, getDocs } from "firebase/firestore";
import { initiateAnonymousSignIn } from "@/firebase/non-blocking-login";
import { Skeleton } from "@/components/ui/skeleton";
import { useToast } from "@/hooks/use-toast";

export default function Home() {
  const { firestore, isUserLoading } = useFirebase();
  const { user } = useUser();
  const auth = useAuth();
  const { toast } = useToast();
  const [isGenerating, setIsGenerating] = useState(false);

  const guestsRef = useMemoFirebase(
    () => (firestore ? collection(firestore, "guests") : null),
    [firestore]
  );
  const { data: guests, isLoading: isLoadingGuests } = useCollection<Guest>(guestsRef);

  const dishesRef = useMemoFirebase(
    () => (firestore ? collection(firestore, "dishes") : null),
    [firestore]
  );
  const { data: dishes, isLoading: isLoadingDishes } = useCollection<Dish>(dishesRef);

  useEffect(() => {
    if (!isUserLoading && !user) {
      initiateAnonymousSignIn(auth);
    }
  }, [isUserLoading, user, auth]);

  const handleAddGuest = async (
    guestData: Omit<Guest, "id">,
    savoryDishData: Omit<Dish, "id" | "guestId" | "type">,
    sweetDishData: Omit<Dish, "id" | "guestId" | "type">
  ) => {
    if (!firestore || !user) return;
    setIsGenerating(true);

    const guestRef = doc(firestore, "guests", user.uid);
    setDocumentNonBlocking(guestRef, { ...guestData, id: user.uid }, { merge: true });

    const savoryDishId = doc(collection(firestore, "dishes")).id;
    const savoryDishRef = doc(firestore, "dishes", savoryDishId);
    setDocumentNonBlocking(savoryDishRef, {
      ...savoryDishData,
      id: savoryDishId,
      guestId: user.uid,
      type: "savory",
    }, { merge: true });

    const sweetDishId = doc(collection(firestore, "dishes")).id;
    const sweetDishRef = doc(firestore, "dishes", sweetDishId);
    setDocumentNonBlocking(sweetDishRef, {
      ...sweetDishData,
      id: sweetDishId,
      guestId: user.uid,
      type: "sweet",
    }, { merge: true });
    
    setIsGenerating(false);
  };
  
  const handleDeleteGuest = async (guestId: string) => {
    if (!firestore) return;
  
    // Delete the guest document
    const guestRef = doc(firestore, "guests", guestId);
    deleteDocumentNonBlocking(guestRef);
  
    // Find and delete associated dishes
    const q = query(collection(firestore, "dishes"), where("guestId", "==", guestId));
    const querySnapshot = await getDocs(q);
    querySnapshot.forEach((document) => {
      const dishRef = doc(firestore, "dishes", document.id);
      deleteDocumentNonBlocking(dishRef);
    });

    toast({
      title: "Participação removida",
      description: "Sua confirmação e pratos foram removidos da lista.",
      variant: "destructive"
    });
  };

  const guestEntries = useMemo(() => {
    if (!guests || !dishes) return [];
    return guests.map((guest) => {
      const guestDishes = dishes.filter((dish) => dish.guestId === guest.id);
      const savoryDish = guestDishes.find((d) => d.type === 'savory');
      const sweetDish = guestDishes.find((d) => d.type === 'sweet');
      return {
        id: guest.id,
        name: guest.name,
        companions: guest.attendingWith?.join('\n') || '',
        savoryDish: savoryDish?.name || 'Não informado',
        sweetDish: sweetDish?.name || 'Não informado',
      };
    });
  }, [guests, dishes]);

  if (isUserLoading) {
     return (
      <div className="flex flex-col items-center justify-center min-h-screen w-full p-4 sm:p-8">
        <Snowflake className="text-primary h-16 w-16 animate-spin-slow" />
        <p className="text-white mt-4 text-lg">Carregando...</p>
      </div>
    );
  }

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
          {user ? (
            <GuestForm onAddGuest={handleAddGuest} isGenerating={isGenerating} />
          ) : (
             <Skeleton className="h-[580px] w-full rounded-xl" />
          )}
        </div>
        <div className="lg:col-span-2">
          <DishList 
            guests={guestEntries} 
            isLoading={isLoadingGuests || isLoadingDishes}
            currentUserId={user?.uid || null}
            onDeleteGuest={handleDeleteGuest}
          />
        </div>
      </main>

      <footer className="w-full max-w-6xl mx-auto mt-16 text-center text-muted-foreground text-sm">
        <p>Feito com ❤️ para um Natal delicioso e cheio de alegria.</p>
      </footer>
    </div>
  );
}
