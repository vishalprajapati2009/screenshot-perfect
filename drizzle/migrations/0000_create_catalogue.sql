
CREATE TABLE public.profiles (
  id uuid PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  email text,
  display_name text,
  created_at timestamptz NOT NULL DEFAULT now()
);
GRANT SELECT ON public.profiles TO authenticated;
GRANT ALL ON public.profiles TO service_role;
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Users read own profile" ON public.profiles FOR SELECT TO authenticated USING (id = (select auth.uid()));

CREATE FUNCTION public.handle_new_user() RETURNS trigger LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
BEGIN
  INSERT INTO public.profiles (id, email, display_name)
  VALUES (NEW.id, NEW.email, NEW.raw_user_meta_data->>'full_name')
  ON CONFLICT (id) DO NOTHING;
  RETURN NEW;
END $$;
REVOKE EXECUTE ON FUNCTION public.handle_new_user() FROM public, anon, authenticated;
CREATE TRIGGER on_auth_user_created AFTER INSERT ON auth.users FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();

CREATE TABLE public.admin_emails (
  email text PRIMARY KEY CHECK (email = lower(trim(email))),
  created_at timestamptz NOT NULL DEFAULT now()
);
GRANT ALL ON public.admin_emails TO service_role;
ALTER TABLE public.admin_emails ENABLE ROW LEVEL SECURITY;
CREATE POLICY "No client access" ON public.admin_emails FOR SELECT TO authenticated USING (false);

CREATE FUNCTION public.is_admin() RETURNS boolean LANGUAGE sql STABLE SECURITY DEFINER SET search_path = public AS $$
  SELECT EXISTS (
    SELECT 1 FROM auth.users u JOIN public.admin_emails a ON a.email = lower(u.email)
    WHERE u.id = auth.uid() AND u.email_confirmed_at IS NOT NULL
  )
$$;
REVOKE EXECUTE ON FUNCTION public.is_admin() FROM public, anon;
GRANT EXECUTE ON FUNCTION public.is_admin() TO authenticated, service_role;

CREATE FUNCTION public.touch_updated_at() RETURNS trigger LANGUAGE plpgsql SET search_path = public AS $$
BEGIN NEW.updated_at = now(); RETURN NEW; END $$;

CREATE TABLE public.categories (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL CHECK (length(trim(name)) > 0),
  slug text NOT NULL UNIQUE,
  description text NOT NULL DEFAULT '',
  sort_order integer NOT NULL DEFAULT 0,
  is_active boolean NOT NULL DEFAULT true,
  created_at timestamptz NOT NULL DEFAULT now()
);
CREATE TABLE public.products (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  category_id uuid NOT NULL REFERENCES public.categories(id) ON DELETE RESTRICT,
  name text NOT NULL CHECK (length(trim(name)) > 0),
  slug text NOT NULL UNIQUE,
  description text NOT NULL DEFAULT '',
  sort_order integer NOT NULL DEFAULT 0,
  is_published boolean NOT NULL DEFAULT false,
  is_featured boolean NOT NULL DEFAULT false,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX products_category_id_idx ON public.products (category_id);
CREATE INDEX products_sort_idx ON public.products (sort_order, name);
CREATE TRIGGER products_touch BEFORE UPDATE ON public.products FOR EACH ROW EXECUTE FUNCTION public.touch_updated_at();
CREATE TABLE public.product_images (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  product_id uuid NOT NULL REFERENCES public.products(id) ON DELETE CASCADE,
  storage_path text NOT NULL,
  sort_order integer NOT NULL DEFAULT 0,
  is_main boolean NOT NULL DEFAULT false,
  created_at timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX product_images_product_idx ON public.product_images (product_id, sort_order);
CREATE UNIQUE INDEX product_images_one_main ON public.product_images (product_id) WHERE is_main;
CREATE TABLE public.product_specifications (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  product_id uuid NOT NULL REFERENCES public.products(id) ON DELETE CASCADE,
  label text NOT NULL,
  value text NOT NULL,
  sort_order integer NOT NULL DEFAULT 0
);
CREATE INDEX product_specifications_product_idx ON public.product_specifications (product_id, sort_order);

GRANT SELECT ON public.categories, public.products, public.product_images, public.product_specifications TO anon;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.categories, public.products, public.product_images, public.product_specifications TO authenticated;
GRANT ALL ON public.categories, public.products, public.product_images, public.product_specifications TO service_role;
ALTER TABLE public.categories ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.products ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.product_images ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.product_specifications ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Visitors read active categories" ON public.categories FOR SELECT TO anon USING (is_active);
CREATE POLICY "Signed in read categories" ON public.categories FOR SELECT TO authenticated USING (is_active OR (select public.is_admin()));
CREATE POLICY "Visitors read published products" ON public.products FOR SELECT TO anon
  USING (is_published AND category_id IN (SELECT id FROM public.categories WHERE is_active));
CREATE POLICY "Signed in read products" ON public.products FOR SELECT TO authenticated
  USING ((is_published AND category_id IN (SELECT id FROM public.categories WHERE is_active)) OR (select public.is_admin()));
CREATE POLICY "Visitors read images" ON public.product_images FOR SELECT TO anon USING (product_id IN (SELECT id FROM public.products));
CREATE POLICY "Signed in read images" ON public.product_images FOR SELECT TO authenticated USING (product_id IN (SELECT id FROM public.products));
CREATE POLICY "Visitors read specifications" ON public.product_specifications FOR SELECT TO anon USING (product_id IN (SELECT id FROM public.products));
CREATE POLICY "Signed in read specifications" ON public.product_specifications FOR SELECT TO authenticated USING (product_id IN (SELECT id FROM public.products));

DO $$ DECLARE t text; BEGIN
  FOREACH t IN ARRAY ARRAY['categories','products','product_images','product_specifications'] LOOP
    EXECUTE format('CREATE POLICY "Admins insert" ON public.%I FOR INSERT TO authenticated WITH CHECK ((select public.is_admin()))', t);
    EXECUTE format('CREATE POLICY "Admins update" ON public.%I FOR UPDATE TO authenticated USING ((select public.is_admin())) WITH CHECK ((select public.is_admin()))', t);
    EXECUTE format('CREATE POLICY "Admins delete" ON public.%I FOR DELETE TO authenticated USING ((select public.is_admin()))', t);
  END LOOP;
END $$;

CREATE POLICY "Admins read product photos" ON storage.objects FOR SELECT TO authenticated USING (bucket_id = 'product-images' AND (select public.is_admin()));
CREATE POLICY "Admins upload product photos" ON storage.objects FOR INSERT TO authenticated WITH CHECK (bucket_id = 'product-images' AND (select public.is_admin()));
CREATE POLICY "Admins update product photos" ON storage.objects FOR UPDATE TO authenticated USING (bucket_id = 'product-images' AND (select public.is_admin())) WITH CHECK (bucket_id = 'product-images' AND (select public.is_admin()));
CREATE POLICY "Admins delete product photos" ON storage.objects FOR DELETE TO authenticated USING (bucket_id = 'product-images' AND (select public.is_admin()));

-- Atomic admin operations; they run with the caller's own access rules.
CREATE FUNCTION public.set_main_image(_product_id uuid, _image_id uuid) RETURNS void LANGUAGE plpgsql SECURITY INVOKER SET search_path = public AS $$
BEGIN
  UPDATE public.product_images SET is_main = false WHERE product_id = _product_id AND is_main;
  UPDATE public.product_images SET is_main = true WHERE product_id = _product_id AND id = _image_id;
END $$;
CREATE FUNCTION public.reorder_images(_product_id uuid, _ids uuid[]) RETURNS void LANGUAGE sql SECURITY INVOKER SET search_path = public AS $$
  UPDATE public.product_images i SET sort_order = o.n FROM unnest(_ids) WITH ORDINALITY AS o(id, n)
  WHERE i.id = o.id AND i.product_id = _product_id;
$$;
CREATE FUNCTION public.replace_specifications(_product_id uuid, _specs jsonb) RETURNS void LANGUAGE plpgsql SECURITY INVOKER SET search_path = public AS $$
BEGIN
  DELETE FROM public.product_specifications WHERE product_id = _product_id;
  INSERT INTO public.product_specifications (product_id, label, value, sort_order)
  SELECT _product_id, s.v->>'label', s.v->>'value', s.n FROM jsonb_array_elements(_specs) WITH ORDINALITY AS s(v, n);
END $$;
REVOKE EXECUTE ON FUNCTION public.set_main_image(uuid, uuid), public.reorder_images(uuid, uuid[]), public.replace_specifications(uuid, jsonb) FROM public, anon;
GRANT EXECUTE ON FUNCTION public.set_main_image(uuid, uuid), public.reorder_images(uuid, uuid[]), public.replace_specifications(uuid, jsonb) TO authenticated;

INSERT INTO public.categories (id, name, slug, description, sort_order) VALUES
 ('00000000-0000-4000-8000-000000000001','Pharmaceutical Products','pharmaceutical-products','Pumps and nozzles for liquid filling applications.',1),
 ('00000000-0000-4000-8000-000000000002','Precision Machined Components','precision-machined-components','Volume blocks, flanges and holders machined for accurate assembly.',2),
 ('00000000-0000-4000-8000-000000000003','Labeling Machine Components','labeling-machine-components','Support and adjustment assemblies for labeling machines.',3),
 ('00000000-0000-4000-8000-000000000004','Other Precision Components','other-precision-components','Fittings and specialised parts for industrial equipment.',4);
INSERT INTO public.products (id, category_id, name, slug, description, sort_order, is_published, is_featured) VALUES
 ('00000000-0000-4000-9000-000000000001','00000000-0000-4000-8000-000000000001','Pharmaceutical Liquid Filling Pump','pharmaceutical-liquid-filling-pump','A liquid filling pump for pharmaceutical filling applications, with a filling range of 2 ml to 1 litre. Contact us to discuss the fill volume and machine it is needed for.',1,true,true),
 ('00000000-0000-4000-9000-000000000002','00000000-0000-4000-8000-000000000002','Precision Volume Block','precision-volume-block','A precision-machined volume block for use in filling equipment assemblies. Contact us with your drawing or sample to discuss the version you need.',2,true,true),
 ('00000000-0000-4000-9000-000000000003','00000000-0000-4000-8000-000000000002','Precision Nozzle Holder','precision-nozzle-holder','A machined holder for locating and securing nozzles within a filling assembly. Contact us to discuss the nozzle and mounting arrangement.',3,true,false),
 ('00000000-0000-4000-9000-000000000004','00000000-0000-4000-8000-000000000001','Filling Nozzle','filling-nozzle','A nozzle for dispensing liquid in filling equipment. Contact us to discuss your container and filling application.',4,true,true),
 ('00000000-0000-4000-9000-000000000005','00000000-0000-4000-8000-000000000002','Volume Block Flange – Type 1','volume-block-flange-type-1','A machined flange for volume block assemblies, in the Type 1 configuration. Contact us to confirm which type suits your assembly.',5,true,false),
 ('00000000-0000-4000-9000-000000000006','00000000-0000-4000-8000-000000000002','Volume Block Flange – Type 2','volume-block-flange-type-2','A machined flange for volume block assemblies, in the Type 2 configuration. Contact us to confirm which type suits your assembly.',6,true,false),
 ('00000000-0000-4000-9000-000000000007','00000000-0000-4000-8000-000000000003','Labeling Machine Support Assembly – Type 1','labeling-machine-support-assembly-type-1','A support assembly for labeling machines, in the Type 1 configuration. Contact us with your machine details to discuss fit.',7,true,true),
 ('00000000-0000-4000-9000-000000000008','00000000-0000-4000-8000-000000000003','Labeling Machine Support Assembly – Type 2','labeling-machine-support-assembly-type-2','A support assembly for labeling machines, in the Type 2 configuration. Contact us with your machine details to discuss fit.',8,true,false),
 ('00000000-0000-4000-9000-000000000009','00000000-0000-4000-8000-000000000003','Labeling Machine Adjustment Assembly – Type 1','labeling-machine-adjustment-assembly-type-1','An adjustment assembly for setting position on labeling machines, in the Type 1 configuration. Contact us with your machine details to discuss fit.',9,true,false),
 ('00000000-0000-4000-9000-000000000010','00000000-0000-4000-8000-000000000003','Labeling Machine Adjustment Assembly – Type 2','labeling-machine-adjustment-assembly-type-2','An adjustment assembly for setting position on labeling machines, in the Type 2 configuration. Contact us with your machine details to discuss fit.',10,true,false),
 ('00000000-0000-4000-9000-000000000011','00000000-0000-4000-8000-000000000004','Syringe Fitting Stud','syringe-fitting-stud','A machined stud for syringe fitting arrangements. Contact us with your drawing or sample to discuss the version you need.',11,true,false);
INSERT INTO public.product_specifications (product_id, label, value, sort_order) VALUES
 ('00000000-0000-4000-9000-000000000001','Filling range','2 ml to 1 litre',1);
