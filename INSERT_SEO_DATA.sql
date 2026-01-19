-- SQL Script to insert optimized SEO data for printlet.shop
-- Paste this into your Supabase SQL Editor

DO $$ 
DECLARE 
    v_website_id uuid;
BEGIN
    -- Update domain if it's still cartrix.shop
    UPDATE public.websites SET domain_name = 'https://printlet.shop', name = 'Printlet' WHERE domain_name ILIKE '%cartrix.shop%';

    -- 1. Find the website ID for printlet.shop (or whichever is your main domain)
    SELECT id INTO v_website_id FROM public.websites WHERE domain_name ILIKE '%printlet.shop%' LIMIT 1;

    -- If website_id is found, proceed with upserts
    IF v_website_id IS NOT NULL THEN
        
        -- SEO for HOME Page
        INSERT INTO public.seo_metadata (website_id, entity_type, entity_id, meta_title, meta_description, meta_keywords)
        VALUES (
            v_website_id, 'page', 'home', 
            'Printlet - Best Office Printers, Ink & Toner Cartridges Online USA', 
            'Buy high-quality laser printers, genuine ink cartridges, and office toner at Printlet. Free shipping across USA. Authorized dealer for HP, Canon, Brother & Epson.',
            'buy printers online usa, cheap toner cartridges, hp laserjet pro, office supplies store, discount ink, brother printer ink, canon toner'
        )
        ON CONFLICT (website_id, entity_type, entity_id) 
        DO UPDATE SET 
            meta_title = EXCLUDED.meta_title,
            meta_description = EXCLUDED.meta_description,
            meta_keywords = EXCLUDED.meta_keywords,
            updated_at = now();

        -- SEO for SHOP Page
        INSERT INTO public.seo_metadata (website_id, entity_type, entity_id, meta_title, meta_description, meta_keywords)
        VALUES (
            v_website_id, 'page', 'shop', 
            'Shop Premium Office Equipment & Supplies | Printlet Store', 
            'Browse our extensive catalog of professional printers, scanners, and printing supplies. Guaranteed lowest prices on OEM and compatible cartridges.',
            'online printer shop, buy office electronics, wireless printers for sale, color laser printer deals, cartridge replacement store'
        )
        ON CONFLICT (website_id, entity_type, entity_id) 
        DO UPDATE SET 
            meta_title = EXCLUDED.meta_title,
            meta_description = EXCLUDED.meta_description,
            meta_keywords = EXCLUDED.meta_keywords,
            updated_at = now();

        -- SEO for ABOUT Page
        INSERT INTO public.seo_metadata (website_id, entity_type, entity_id, meta_title, meta_description, meta_keywords)
        VALUES (
            v_website_id, 'page', 'about', 
            'About Printlet - Your Trusted Printing Solutions Partner', 
            'Printlet is USA''s leading provider of modern workspace solutions. We specialize in high-efficiency printing equipment and eco-friendly supplies for businesses.',
            'printer supplier usa, office equipment distributor, corporate printing solutions, eco friendly toner'
        )
        ON CONFLICT (website_id, entity_type, entity_id) 
        DO UPDATE SET 
            meta_title = EXCLUDED.meta_title,
            meta_description = EXCLUDED.meta_description,
            meta_keywords = EXCLUDED.meta_keywords,
            updated_at = now();

        RAISE NOTICE 'SEO Data successfully updated for website ID: %', v_website_id;
    ELSE
        RAISE NOTICE 'Website with domain printlet.shop not found. Please check your websites table.';
    END IF;
END $$;