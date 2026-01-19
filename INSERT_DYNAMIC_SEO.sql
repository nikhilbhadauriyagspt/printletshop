-- SQL Script to Auto-Generate SEO for ALL Existing Products & Categories
-- Uses logic to create smart Titles and Descriptions based on existing data

DO $$ 
DECLARE 
    v_website_id uuid;
    r_product record;
    r_category record;
BEGIN
    -- 1. Find the website ID for printlet.shop
    SELECT id INTO v_website_id FROM public.websites WHERE domain_name ILIKE '%printlet.shop%' LIMIT 1;

    IF v_website_id IS NOT NULL THEN
        
        -- ==========================================
        -- A. PROCESS PRODUCTS
        -- ==========================================
        FOR r_product IN SELECT p.id, p.name, p.description, c.name as category_name 
                         FROM public.products p
                         LEFT JOIN public.categories c ON p.category_id = c.id
        LOOP
            INSERT INTO public.seo_metadata (website_id, entity_type, entity_id, meta_title, meta_description, meta_keywords)
            VALUES (
                v_website_id, 
                'product', 
                r_product.id,
                
                -- Dynamic Title
                substring(r_product.name || ' - Buy Online at Best Price | Printlet USA' from 1 for 60),
                
                -- Dynamic Description (First 150 chars of desc or generic text)
                COALESCE(
                    substring(r_product.description from 1 for 155), 
                    'Buy ' || r_product.name || ' at Printlet. Best prices on ' || COALESCE(r_product.category_name, 'office supplies') || ' with fast shipping across USA.'
                ),
                
                -- Dynamic Keywords
                r_product.name || ', buy ' || r_product.name || ', ' || COALESCE(r_product.category_name, 'printer') || ', cheap office supplies'
            )
            ON CONFLICT (website_id, entity_type, entity_id) DO NOTHING; -- Skip if already exists
        END LOOP;

        -- ==========================================
        -- B. PROCESS CATEGORIES
        -- ==========================================
        FOR r_category IN SELECT id, name, description FROM public.categories
        LOOP
            INSERT INTO public.seo_metadata (website_id, entity_type, entity_id, meta_title, meta_description, meta_keywords)
            VALUES (
                v_website_id, 
                'category', 
                r_category.id, -- Storing UUID as text
                
                -- Dynamic Title
                r_category.name || ' - Shop Best ' || r_category.name || ' Online | Printlet',
                
                -- Dynamic Description
                COALESCE(
                    substring(r_category.description from 1 for 155), 
                    'Explore our wide range of ' || r_category.name || '. High quality, affordable prices and fast delivery for all ' || r_category.name || ' needs.'
                ),
                
                -- Dynamic Keywords
                r_category.name || ', buy ' || r_category.name || ', ' || r_category.name || ' suppliers, office equipment'
            )
            ON CONFLICT (website_id, entity_type, entity_id) DO NOTHING;
        END LOOP;

        RAISE NOTICE 'Auto-Generated SEO Data for all Products and Categories!';
    ELSE
        RAISE NOTICE 'Website printlet.shop not found.';
    END IF;
END $$;