import { useMutation } from "@tanstack/react-query";
import { Plus, Trash2 } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { Textarea } from "@/components/ui/textarea";
import {
  saveProduct,
  useRefreshCatalogue,
  type AdminCategory,
  type ProductInput,
} from "@/lib/admin";

type Props = {
  id: string | null;
  initial: ProductInput;
  categories: AdminCategory[];
  onSaved: (id: string) => void;
};

export function ProductForm({ id, initial, categories, onSaved }: Props) {
  const [form, setForm] = useState(initial);
  const [specs, setSpecs] = useState(() =>
    initial.specifications.map((s, key) => ({ ...s, key: String(key) })),
  );
  const refresh = useRefreshCatalogue();
  const set = (change: Partial<ProductInput>) => setForm((prev) => ({ ...prev, ...change }));
  const setSpec = (key: string, change: { label?: string; value?: string }) =>
    setSpecs((prev) => prev.map((s) => (s.key === key ? { ...s, ...change } : s)));

  const save = useMutation({
    mutationFn: () => {
      const specifications = specs
        .map(({ label, value }) => ({ label: label.trim(), value: value.trim() }))
        .filter((s) => s.label || s.value);
      if (!form.name.trim()) throw new Error("Enter a product name.");
      if (!form.category_id) throw new Error("Choose a category.");
      if (specifications.some((s) => !s.label || !s.value)) {
        throw new Error("Give each specification both a name and a value.");
      }
      return saveProduct(id, {
        ...form,
        name: form.name.trim(),
        description: form.description.trim(),
        specifications,
      });
    },
    onSuccess: async (savedId) => {
      toast.success(id ? "Product saved" : "Product added");
      await refresh();
      onSaved(savedId);
    },
    onError: (error) => toast.error(error.message),
  });

  return (
    <form
      className="space-y-8 border border-border bg-card p-6 md:p-8"
      onSubmit={(event) => {
        event.preventDefault();
        save.mutate();
      }}
    >
      <div className="grid gap-6 md:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="name">Product name</Label>
          <Input
            id="name"
            required
            maxLength={160}
            value={form.name}
            onChange={(e) => set({ name: e.target.value })}
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="category">Category</Label>
          <Select value={form.category_id} onValueChange={(category_id) => set({ category_id })}>
            <SelectTrigger id="category">
              <SelectValue placeholder="Choose a category" />
            </SelectTrigger>
            <SelectContent>
              {categories.map((c) => (
                <SelectItem key={c.id} value={c.id}>
                  {c.name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>
      <div className="space-y-2">
        <Label htmlFor="description">Description</Label>
        <Textarea
          id="description"
          rows={6}
          maxLength={4000}
          value={form.description}
          onChange={(e) => set({ description: e.target.value })}
        />
      </div>
      <fieldset>
        <legend className="text-sm font-medium">Technical specifications (optional)</legend>
        <ul className="mt-3 space-y-3">
          {specs.map((spec, i) => (
            <li key={spec.key} className="grid grid-cols-[1fr_1fr_auto] gap-2">
              <Input
                aria-label={`Specification ${i + 1} name`}
                placeholder="Name"
                maxLength={120}
                value={spec.label}
                onChange={(e) => setSpec(spec.key, { label: e.target.value })}
              />
              <Input
                aria-label={`Specification ${i + 1} value`}
                placeholder="Value"
                maxLength={300}
                value={spec.value}
                onChange={(e) => setSpec(spec.key, { value: e.target.value })}
              />
              <Button
                type="button"
                variant="ghost"
                size="icon"
                aria-label={`Remove specification ${i + 1}`}
                onClick={() => setSpecs((prev) => prev.filter((s) => s.key !== spec.key))}
              >
                <Trash2 />
              </Button>
            </li>
          ))}
        </ul>
        <Button
          type="button"
          variant="outline"
          className="mt-3"
          onClick={() =>
            setSpecs((prev) => [...prev, { key: crypto.randomUUID(), label: "", value: "" }])
          }
        >
          <Plus /> Add specification
        </Button>
      </fieldset>
      <div className="flex flex-wrap gap-x-10 gap-y-4 border-t border-border pt-6">
        <div className="flex items-center gap-3">
          <Switch
            id="published"
            checked={form.is_published}
            onCheckedChange={(is_published) => set({ is_published })}
          />
          <Label htmlFor="published">Published</Label>
        </div>
        <div className="flex items-center gap-3">
          <Switch
            id="featured"
            checked={form.is_featured}
            onCheckedChange={(is_featured) => set({ is_featured })}
          />
          <Label htmlFor="featured">Featured on the homepage</Label>
        </div>
      </div>
      <Button type="submit" size="xl" disabled={save.isPending}>
        {save.isPending ? "Saving…" : id ? "Save product" : "Add product"}
      </Button>
    </form>
  );
}
