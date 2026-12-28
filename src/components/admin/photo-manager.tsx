import { useMutation, useQuery } from "@tanstack/react-query";
import { ArrowLeft, ArrowRight, ImagePlus, RefreshCw, Star, Trash2 } from "lucide-react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import {
  addPhotos,
  adminPhotosQuery,
  deletePhoto,
  reorderPhotos,
  replacePhoto,
  setMainPhoto,
  useRefreshCatalogue,
} from "@/lib/admin";

import { ConfirmDelete } from "./confirm-delete";

const ACCEPT = "image/jpeg,image/png,image/webp";

function pickedFiles(input: HTMLInputElement): File[] {
  const files = [...(input.files ?? [])];
  input.value = "";
  return files;
}

export function PhotoManager({ productId }: { productId: string }) {
  const { data: photos = [], isPending, isError, refetch } = useQuery(adminPhotosQuery(productId));
  const refresh = useRefreshCatalogue();
  const action = useMutation({
    mutationFn: ({ run }: { run: () => Promise<void>; done: string }) => run(),
    onSuccess: (_, { done }) => toast.success(done),
    onError: (error) => toast.error(error.message),
    onSettled: () => refresh(),
  });
  const busy = action.isPending;

  const move = (index: number, step: number) => {
    const ids = photos.map((p) => p.id);
    const [id] = ids.splice(index, 1);
    if (!id) return;
    ids.splice(index + step, 0, id);
    action.mutate({ run: () => reorderPhotos(productId, ids), done: "Order updated" });
  };

  return (
    <section className="border border-border bg-card p-6 md:p-8" aria-busy={busy}>
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-semibold">Photographs</h2>
          <p className="mt-1 text-sm text-muted-foreground">
            Upload your own product photographs: JPG, PNG or WebP.
          </p>
        </div>
        <Button asChild variant="outline" size="lg">
          <label
            className="focus-within:ring-2 focus-within:ring-ring aria-disabled:opacity-50"
            aria-disabled={busy}
          >
            <ImagePlus /> {busy ? "Working…" : "Upload photographs"}
            <input
              type="file"
              multiple
              accept={ACCEPT}
              className="sr-only"
              disabled={busy}
              onChange={(event) => {
                const files = pickedFiles(event.target);
                if (files.length === 0) return;
                action.mutate({
                  run: () => addPhotos(productId, files, photos),
                  done:
                    files.length === 1 ? "Photograph added" : `${files.length} photographs added`,
                });
              }}
            />
          </label>
        </Button>
      </div>
      {isPending ? (
        <p role="status" className="mt-8 text-muted-foreground">
          Loading photographs…
        </p>
      ) : isError ? (
        <div role="alert" className="mt-8">
          <p>The photographs didn’t load.</p>
          <Button variant="outline" className="mt-3" onClick={() => void refetch()}>
            Try again
          </Button>
        </div>
      ) : photos.length === 0 ? (
        <p className="mt-8 border border-dashed border-input px-6 py-12 text-center text-muted-foreground">
          No photographs yet. Visitors see “Product image coming soon.”
        </p>
      ) : (
        <ul className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {photos.map((photo, i) => (
            <li key={photo.id} className="border border-border bg-background">
              <img
                src={photo.url}
                alt={`Photograph ${i + 1}`}
                className="aspect-[4/3] w-full bg-plate object-contain"
              />
              <div className="flex flex-wrap items-center justify-between gap-1 border-t border-border p-2">
                {photo.is_main ? (
                  <span className="flex h-9 items-center gap-2 px-2 text-sm font-semibold text-signal">
                    <Star className="size-4 fill-current" /> Main
                  </span>
                ) : (
                  <Button
                    variant="ghost"
                    className="px-2"
                    disabled={busy}
                    onClick={() =>
                      action.mutate({
                        run: () => setMainPhoto(productId, photo.id),
                        done: "Main photograph updated",
                      })
                    }
                  >
                    <Star /> Set as main
                  </Button>
                )}
                <div className="flex">
                  <Button
                    variant="ghost"
                    size="icon"
                    aria-label={`Move photograph ${i + 1} earlier`}
                    disabled={busy || i === 0}
                    onClick={() => move(i, -1)}
                  >
                    <ArrowLeft />
                  </Button>
                  <Button
                    variant="ghost"
                    size="icon"
                    aria-label={`Move photograph ${i + 1} later`}
                    disabled={busy || i === photos.length - 1}
                    onClick={() => move(i, 1)}
                  >
                    <ArrowRight />
                  </Button>
                  <Button asChild variant="ghost" size="icon">
                    <label title="Replace" className="focus-within:ring-2 focus-within:ring-ring">
                      <RefreshCw />
                      <input
                        type="file"
                        accept={ACCEPT}
                        aria-label={`Replace photograph ${i + 1}`}
                        className="sr-only"
                        disabled={busy}
                        onChange={(event) => {
                          const [file] = pickedFiles(event.target);
                          if (!file) return;
                          action.mutate({
                            run: () => replacePhoto(productId, photo, file),
                            done: "Photograph replaced",
                          });
                        }}
                      />
                    </label>
                  </Button>
                  <ConfirmDelete
                    title="Delete this photograph?"
                    description="It will be removed from the product page. This can’t be undone."
                    onConfirm={() =>
                      action.mutate({
                        run: () =>
                          deletePhoto(
                            productId,
                            photo,
                            photos.filter((p) => p.id !== photo.id),
                          ),
                        done: "Photograph deleted",
                      })
                    }
                  >
                    <Button
                      variant="ghost"
                      size="icon"
                      aria-label={`Delete photograph ${i + 1}`}
                      disabled={busy}
                    >
                      <Trash2 />
                    </Button>
                  </ConfirmDelete>
                </div>
              </div>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
