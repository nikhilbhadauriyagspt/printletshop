-- Create SEO Metadata table for multi-website support
CREATE TABLE IF NOT EXISTS public.seo_metadata (
    id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
    website_id uuid REFERENCES public.websites(id) ON DELETE CASCADE,
    entity_type text NOT NULL CHECK (entity_type IN ('product', 'category', 'page', 'blog')),
    entity_id text NOT NULL, -- Can be UUID (for product) or Slug (for pages like 'home')
    meta_title text,
    meta_description text,
    meta_keywords text,
    og_image text,
    created_at timestamptz DEFAULT now(),
    updated_at timestamptz DEFAULT now(),
    
    -- Ensure one SEO entry per entity per website
    UNIQUE(website_id, entity_type, entity_id)
);

-- Enable RLS
ALTER TABLE public.seo_metadata ENABLE ROW LEVEL SECURITY;

-- Policies

-- 1. Public can VIEW SEO data (Essential for users/bots)
CREATE POLICY "Public can view seo_metadata"
ON public.seo_metadata FOR SELECT
USING (true);

-- 2. Admins can MANAGE (Insert/Update/Delete) SEO data
CREATE POLICY "Admins can manage seo_metadata"
ON public.seo_metadata FOR ALL
TO authenticated
USING (
  EXISTS (
    SELECT 1 FROM public.admins
    WHERE email = (SELECT current_setting('request.jwt.claims', true)::json->>'email')
  )
)
WITH CHECK (
  EXISTS (
    SELECT 1 FROM public.admins
    WHERE email = (SELECT current_setting('request.jwt.claims', true)::json->>'email')
  )
);

-- Indexes for fast lookup
CREATE INDEX idx_seo_lookup ON public.seo_metadata(website_id, entity_type, entity_id);
