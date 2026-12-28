CREATE INDEX product_images_storage_path_idx ON public.product_images (storage_path);
CREATE POLICY "Visitors view published product photos" ON storage.objects FOR SELECT TO anon
  USING (bucket_id = 'product-images' AND name IN (SELECT storage_path FROM public.product_images));