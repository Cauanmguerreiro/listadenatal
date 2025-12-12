"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import * as z from "zod";
import { useToast } from "@/hooks/use-toast";
import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import type { Guest, Dish } from "@/lib/types";
import { Loader2 } from "lucide-react";

const formSchema = z.object({
  name: z.string().min(2, {
    message: "O nome deve ter pelo menos 2 caracteres.",
  }),
  companions: z.string().optional(),
  savoryDish: z.string().min(3, {
    message: "O prato salgado deve ter pelo menos 3 caracteres.",
  }),
  sweetDish: z.string().min(3, {
    message: "O prato doce deve ter pelo menos 3 caracteres.",
  }),
});

type GuestFormProps = {
  onAddGuest: (
    guestData: Omit<Guest, "id">,
    savoryDishData: Omit<Dish, "id" | "guestId" | "type">,
    sweetDishData: Omit<Dish, "id" | "guestId" | "type">
  ) => void;
  isGenerating: boolean;
};

export function GuestForm({ onAddGuest, isGenerating }: GuestFormProps) {
  const { toast } = useToast();
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "",
      companions: "",
      savoryDish: "",
      sweetDish: "",
    },
  });

  function onSubmit(values: z.infer<typeof formSchema>) {
    const guestData = {
      name: values.name,
      attendingWith: values.companions ? values.companions.split('\n').filter(name => name.trim() !== '') : [],
    };
    const savoryDishData = { name: values.savoryDish };
    const sweetDishData = { name: values.sweetDish };
    
    onAddGuest(guestData, savoryDishData, sweetDishData);

    toast({
      title: "Presença confirmada!",
      description: `${values.name}, sua participação e seus pratos foram adicionados à lista.`,
      className: "bg-accent text-accent-foreground border-accent shadow-lg",
    });
    form.reset();
  }

  return (
    <Card className="sticky top-8 bg-card/70 backdrop-blur-sm shadow-xl border-white/20">
      <CardHeader>
        <CardTitle className="font-headline text-3xl">
          Confirmar Presença
        </CardTitle>
        <CardDescription>
          Preencha seus dados e o que você levará para a nossa ceia de Natal.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
            <FormField
              control={form.control}
              name="name"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Seu Nome</FormLabel>
                  <FormControl>
                    <Input placeholder="Ex: Maria" {...field} disabled={isGenerating} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="companions"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Acompanhantes</FormLabel>
                  <FormControl>
                    <Textarea
                      placeholder="Liste os nomes, um por linha..."
                      {...field}
                      disabled={isGenerating}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="savoryDish"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Prato Salgado</FormLabel>
                  <FormControl>
                    <Input placeholder="Ex: Peru assado com farofa" {...field} disabled={isGenerating}/>
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="sweetDish"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Prato Doce</FormLabel>
                  <FormControl>
                    <Input placeholder="Ex: Rabanada com doce de leite" {...field} disabled={isGenerating}/>
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <Button
              type="submit"
              className="w-full transition-transform hover:scale-105 shadow-lg"
              size="lg"
              disabled={isGenerating}
            >
              {isGenerating ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Salvando...
                </>
              ) : (
                "Confirmar na Ceia"
              )}
            </Button>
          </form>
        </Form>
      </CardContent>
    </Card>
  );
}
