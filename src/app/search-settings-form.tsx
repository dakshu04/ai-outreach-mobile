"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";

import {
  Form,
  FormField,
  FormItem,
  FormLabel,
  FormControl,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

import { Loader2, Sparkles } from "lucide-react";
import { toast } from "sonner";

const formSchema = z.object({
  niche: z.string().min(1, "Niche is required"),
  location: z.string().min(1, "Location is required"),
});

export function SearchSettingsForm() {
  const [loading, setLoading] = useState(false);
 

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      niche: "",
      location: "",
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    try {
      setLoading(true);

      const res = await fetch("/api/search-settings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data?.error || "Automation failed");
      }

      toast.success("Automation triggered 🚀", {
        description: "Your workflow has started successfully.",
      });

      form.reset();
    } catch (err: any) {
      toast.error("Automation failed", {
        description: err?.message || "Something went wrong while triggering your workflow.",
      });
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="rounded-xl border border-zinc-800 bg-zinc-900/60 p-6 shadow-sm">
      <Form {...form}>
        <form
          onSubmit={form.handleSubmit(onSubmit)}
          className="space-y-5"
        >
          <FormField
            control={form.control}
            name="niche"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="text-sm text-zinc-300">
                  Business Niche
                </FormLabel>
                <FormControl>
                  <Input
                    placeholder="Cafe, Gym, Dentist…"
                    className="bg-zinc-950 border-zinc-800 focus-visible:ring-zinc-700"
                    {...field}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="location"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="text-sm text-zinc-300">
                  Target Location
                </FormLabel>
                <FormControl>
                  <Input
                    placeholder="Thane, Mumbai"
                    className="bg-zinc-950 border-zinc-800 focus-visible:ring-zinc-700"
                    {...field}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <Button
            type="submit"
            disabled={loading}
            className="w-full gap-2 bg-zinc-100 text-zinc-950 hover:bg-zinc-200"
          >
            {loading ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" />
                Running automation…
              </>
            ) : (
              <>
                <Sparkles className="h-4 w-4" />
                Run Automation
              </>
            )}
          </Button>
        </form>
      </Form>
    </div>
  );
}
