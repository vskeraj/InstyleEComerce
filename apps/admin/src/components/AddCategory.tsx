"use client";

import {
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "./ui/form";
import { Input } from "./ui/input";
import { Button } from "./ui/button";
import { useRouter } from "next/navigation";
import { createCategory } from "@/api/categories";

const formSchema = z.object({
  name: z.string().min(1, { message: "Name is required!" }),
  slug: z
    .string()
    .min(1, { message: "Slug is required!" })
    .regex(/^[a-z0-9-]+$/, {
      message: "Slug must be lowercase letters, numbers, and hyphens only.",
    }),
});

type FormValues = z.infer<typeof formSchema>;

function nameToSlug(name: string): string {
  return name
    .toLowerCase()
    .trim()
    .replace(/\s+/g, "-")
    .replace(/[^a-z0-9-]/g, "");
}

const AddCategory = () => {
  const router = useRouter();
  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "",
      slug: "",
    },
  });

  const name = form.watch("name");
  const slugTouched = form.formState.dirtyFields.slug;

  async function onSubmit(values: FormValues) {
    const category = await createCategory({
      name: values.name,
      slug: values.slug,
    });
    if (category) {
      form.reset();
      router.refresh();
    } else {
      alert("Failed to create category.");
    }
  }

  return (
    <SheetContent>
      <SheetHeader>
        <SheetTitle className="mb-4">Add Category</SheetTitle>
        <SheetDescription asChild>
          <Form {...form}>
            <form
              onSubmit={form.handleSubmit(onSubmit)}
              className="space-y-8"
            >
              <FormField
                control={form.control}
                name="name"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Name</FormLabel>
                    <FormControl>
                      <Input
                        {...field}
                        onBlur={(e) => {
                          field.onBlur();
                          if (!slugTouched) {
                            form.setValue("slug", nameToSlug(e.target.value));
                          }
                        }}
                      />
                    </FormControl>
                    <FormDescription>
                      Display name for the category.
                    </FormDescription>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="slug"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Slug</FormLabel>
                    <FormControl>
                      <Input
                        {...field}
                        placeholder="e.g. clothing, shoes"
                      />
                    </FormControl>
                    <FormDescription>
                      URL-friendly identifier (lowercase, hyphens). Auto-filled from name.
                    </FormDescription>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <Button type="submit" disabled={form.formState.isSubmitting}>
                {form.formState.isSubmitting ? "Submitting…" : "Submit"}
              </Button>
            </form>
          </Form>
        </SheetDescription>
      </SheetHeader>
    </SheetContent>
  );
};

export default AddCategory;
