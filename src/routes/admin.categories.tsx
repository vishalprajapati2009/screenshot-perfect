import { useMutation, useQuery } from "@tanstack/react-query";
import { createFileRoute } from "@tanstack/react-router";
import { Pencil, Plus, Trash2 } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

import { ConfirmDelete } from "@/components/admin/confirm-delete";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Textarea } from "@/components/ui/textarea";
import {
  adminCategoriesQuery,
  deleteCategory,
  saveCategory,
  useRefreshCatalogue,
  type AdminCategory,
} from "@/lib/admin";

export const Route = createFileRoute("/admin/categories")({ component: AdminCategories });

type CategoryFormProps = { category: AdminCategory | null; nextOrder: number; onDone: () => void };

function CategoryForm({ category, nextOrder, onDone }: CategoryFormProps) {
  const [name, setName] = useState(category?.name ?? "");
  const [description, setDescription] = useState(category?.description ?? "");
  const [order, setOrder] = useState(String(category?.sort_order ?? nextOrder));
  const [active, setActive] = useState(category?.is_active ?? true);
  const refresh = useRefreshCatalogue();
  const save = useMutation({
    mutationFn: async () => {
      if (!name.trim()) throw new Error("Enter a category name.");
      await saveCategory(category?.id ?? null, {
        name: name.trim(),
        description: description.trim(),
        sort_order: Math.trunc(Number(order)) || 0,
        is_active: active,
      });
    },
    onSuccess: async () => {
      toast.success("Category saved");
      await refresh();
      onDone();
    },
    onError: (error) => toast.error(error.message),
  });
  return (
    <form
      className="space-y-5"
      onSubmit={(event) => {
        event.preventDefault();
        save.mutate();
      }}
    >
      <div className="space-y-2">
        <Label htmlFor="category-name">Name</Label>
        <Input
          id="category-name"
          required
          maxLength={120}
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
      </div>
      <div className="space-y-2">
        <Label htmlFor="category-description">Description</Label>
        <Textarea
          id="category-description"
          maxLength={500}
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />
      </div>
      <div className="space-y-2">
        <Label htmlFor="category-order">Position in the list</Label>
        <Input
          id="category-order"
          type="number"
          min={0}
          max={9999}
          value={order}
          onChange={(e) => setOrder(e.target.value)}
        />
      </div>
      <div className="flex items-start gap-3">
        <Switch id="category-active" checked={active} onCheckedChange={setActive} />
        <Label htmlFor="category-active" className="leading-normal">
          Visible on the website. Hiding a category also hides its products.
        </Label>
      </div>
      <Button type="submit" size="lg" disabled={save.isPending}>
        {save.isPending ? "Saving…" : "Save category"}
      </Button>
    </form>
  );
}

function AdminCategories() {
  const query = useQuery(adminCategoriesQuery);
  const [editing, setEditing] = useState<AdminCategory | "new" | null>(null);
  const refresh = useRefreshCatalogue();
  const remove = useMutation({
    mutationFn: deleteCategory,
    onSuccess: () => toast.success("Category deleted"),
    onError: (error) => toast.error(error.message),
    onSettled: () => refresh(),
  });
  const nextOrder = Math.max(0, ...(query.data ?? []).map((c) => c.sort_order)) + 1;

  return (
    <>
      <div className="flex flex-wrap items-center justify-between gap-4">
        <h1 className="text-3xl font-semibold">Categories</h1>
        <Button size="lg" onClick={() => setEditing("new")}>
          <Plus /> Add category
        </Button>
      </div>
      {query.isPending ? (
        <p role="status" className="mt-10 text-muted-foreground">
          Loading categories…
        </p>
      ) : query.isError ? (
        <div role="alert" className="mt-10">
          <p>The categories didn’t load.</p>
          <Button variant="outline" className="mt-3" onClick={() => void query.refetch()}>
            Try again
          </Button>
        </div>
      ) : (
        <ul className="mt-8 border border-border bg-card">
          {query.data.map((category) => {
            const count = category.products[0]?.count ?? 0;
            return (
              <li
                key={category.id}
                className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-4 border-b border-border p-5 last:border-0"
              >
                <div>
                  <p className="font-semibold">{category.name}</p>
                  <p className="mt-1 text-sm text-muted-foreground">
                    {count} {count === 1 ? "product" : "products"}
                    {!category.is_active && " · Hidden"}
                  </p>
                </div>
                <div className="flex">
                  <Button
                    variant="ghost"
                    size="icon"
                    aria-label={`Edit ${category.name}`}
                    onClick={() => setEditing(category)}
                  >
                    <Pencil />
                  </Button>
                  <ConfirmDelete
                    title={`Delete ${category.name}?`}
                    description="Only an empty category can be deleted. Move or delete its products first."
                    onConfirm={() => remove.mutate(category.id)}
                  >
                    <Button variant="ghost" size="icon" aria-label={`Delete ${category.name}`}>
                      <Trash2 />
                    </Button>
                  </ConfirmDelete>
                </div>
              </li>
            );
          })}
        </ul>
      )}
      <Dialog open={editing !== null} onOpenChange={(open) => !open && setEditing(null)}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>{editing === "new" ? "Add category" : "Edit category"}</DialogTitle>
            <DialogDescription>Categories group products in the catalogue.</DialogDescription>
          </DialogHeader>
          {editing && (
            <CategoryForm
              key={editing === "new" ? "new" : editing.id}
              category={editing === "new" ? null : editing}
              nextOrder={nextOrder}
              onDone={() => setEditing(null)}
            />
          )}
        </DialogContent>
      </Dialog>
    </>
  );
}
