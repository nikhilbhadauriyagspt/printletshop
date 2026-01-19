-- SQL Script to insert optimized SEO data for ALL remaining static pages
-- Paste this into your Supabase SQL Editor

DO $$ 
DECLARE 
    v_website_id uuid;
BEGIN
    -- 1. Find the website ID for printlet.shop
    SELECT id INTO v_website_id FROM public.websites WHERE domain_name ILIKE '%printlet.shop%' LIMIT 1;

    IF v_website_id IS NOT NULL THEN
        
        -- CONTACT Page
        INSERT INTO public.seo_metadata (website_id, entity_type, entity_id, meta_title, meta_description, meta_keywords)
        VALUES (
            v_website_id, 'page', 'contact', 
            'Contact Printlet Support | Customer Service & Sales Inquiry', 
            'Get in touch with Printlet. 24/7 expert support for printer selection, technical issues, and order tracking. Call or email us today.',
            'printer support number, contact office supplies store, customer service printlet, technical support'
        )
        ON CONFLICT (website_id, entity_type, entity_id) DO UPDATE SET 
            meta_title = EXCLUDED.meta_title, meta_description = EXCLUDED.meta_description, meta_keywords = EXCLUDED.meta_keywords;

        -- FAQ Page
        INSERT INTO public.seo_metadata (website_id, entity_type, entity_id, meta_title, meta_description, meta_keywords)
        VALUES (
            v_website_id, 'page', 'faq', 
            'Frequently Asked Questions | Shipping, Returns & Warranty - Printlet', 
            'Find answers to common questions about shipping, returns, warranty, and product compatibility. Printlet Help Center.',
            'shipping policy, return policy printer, warranty information, printlet help, faqs'
        )
        ON CONFLICT (website_id, entity_type, entity_id) DO UPDATE SET 
            meta_title = EXCLUDED.meta_title, meta_description = EXCLUDED.meta_description, meta_keywords = EXCLUDED.meta_keywords;

        -- CATEGORIES Page
        INSERT INTO public.seo_metadata (website_id, entity_type, entity_id, meta_title, meta_description, meta_keywords)
        VALUES (
            v_website_id, 'page', 'categories', 
            'Browse All Categories | Printers, Ink, Toner & Paper', 
            'Explore our complete range of printing categories. Laser printers, inkjet, toner cartridges, paper, and maintenance kits found in one place.',
            'printer categories, browse office supplies, toner types, ink varieties, office equipment'
        )
        ON CONFLICT (website_id, entity_type, entity_id) DO UPDATE SET 
            meta_title = EXCLUDED.meta_title, meta_description = EXCLUDED.meta_description, meta_keywords = EXCLUDED.meta_keywords;

        -- CART Page
        INSERT INTO public.seo_metadata (website_id, entity_type, entity_id, meta_title, meta_description, meta_keywords)
        VALUES (
            v_website_id, 'page', 'cart', 
            'Your Shopping Cart | Printlet', 
            'Review your selected office supplies and proceed to secure checkout. Free shipping available on qualifying orders.',
            'shopping cart, checkout, buy printer ink, basket'
        )
        ON CONFLICT (website_id, entity_type, entity_id) DO UPDATE SET 
            meta_title = EXCLUDED.meta_title, meta_description = EXCLUDED.meta_description, meta_keywords = EXCLUDED.meta_keywords;

        -- CHECKOUT Page
        INSERT INTO public.seo_metadata (website_id, entity_type, entity_id, meta_title, meta_description, meta_keywords)
        VALUES (
            v_website_id, 'page', 'checkout', 
            'Secure Checkout - Complete Your Purchase | Printlet', 
            'Fast and secure checkout. We accept major credit cards and PayPal. Guaranteed safe transaction with SSL encryption.',
            'secure payment, buy now, order completion, safe checkout'
        )
        ON CONFLICT (website_id, entity_type, entity_id) DO UPDATE SET 
            meta_title = EXCLUDED.meta_title, meta_description = EXCLUDED.meta_description, meta_keywords = EXCLUDED.meta_keywords;

        -- LOGIN Page
        INSERT INTO public.seo_metadata (website_id, entity_type, entity_id, meta_title, meta_description, meta_keywords)
        VALUES (
            v_website_id, 'page', 'login', 
            'Customer Login | Access Your Printlet Account', 
            'Sign in to track orders, manage addresses, and view purchase history. Access your professional workspace dashboard.',
            'login, account access, order tracking, sign in'
        )
        ON CONFLICT (website_id, entity_type, entity_id) DO UPDATE SET 
            meta_title = EXCLUDED.meta_title, meta_description = EXCLUDED.meta_description, meta_keywords = EXCLUDED.meta_keywords;

        -- SIGNUP Page
        INSERT INTO public.seo_metadata (website_id, entity_type, entity_id, meta_title, meta_description, meta_keywords)
        VALUES (
            v_website_id, 'page', 'signup', 
            'Create Account | Join Printlet for Exclusive Deals', 
            'Register today for faster checkout, exclusive member discounts, and detailed order tracking. Join the Printlet community.',
            'register, sign up, create account, member benefits, new user'
        )
        ON CONFLICT (website_id, entity_type, entity_id) DO UPDATE SET 
            meta_title = EXCLUDED.meta_title, meta_description = EXCLUDED.meta_description, meta_keywords = EXCLUDED.meta_keywords;

        -- WISHLIST Page
        INSERT INTO public.seo_metadata (website_id, entity_type, entity_id, meta_title, meta_description, meta_keywords)
        VALUES (
            v_website_id, 'page', 'wishlist', 
            'My Wishlist | Saved Products - Printlet', 
            'View your saved printers and supplies. Keep track of products you want to purchase later or monitor for price drops.',
            'wishlist, saved items, favorite products, save for later'
        )
        ON CONFLICT (website_id, entity_type, entity_id) DO UPDATE SET 
            meta_title = EXCLUDED.meta_title, meta_description = EXCLUDED.meta_description, meta_keywords = EXCLUDED.meta_keywords;

        -- ORDERS Page
        INSERT INTO public.seo_metadata (website_id, entity_type, entity_id, meta_title, meta_description, meta_keywords)
        VALUES (
            v_website_id, 'page', 'orders', 
            'Order History | Track Your Shipments - Printlet', 
            'View your past orders, download invoices, and track current shipments in real-time.',
            'order history, tracking, invoices, past purchases, shipment status'
        )
        ON CONFLICT (website_id, entity_type, entity_id) DO UPDATE SET 
            meta_title = EXCLUDED.meta_title, meta_description = EXCLUDED.meta_description, meta_keywords = EXCLUDED.meta_keywords;

        -- PROFILE Page
        INSERT INTO public.seo_metadata (website_id, entity_type, entity_id, meta_title, meta_description, meta_keywords)
        VALUES (
            v_website_id, 'page', 'profile', 
            'My Profile | Manage Account Settings - Printlet', 
            'Update your personal information, shipping addresses, and password. Manage your Printlet account preferences.',
            'account settings, profile management, change password, user details'
        )
        ON CONFLICT (website_id, entity_type, entity_id) DO UPDATE SET 
            meta_title = EXCLUDED.meta_title, meta_description = EXCLUDED.meta_description, meta_keywords = EXCLUDED.meta_keywords;

        RAISE NOTICE 'SEO Data successfully updated for ALL pages for website ID: %', v_website_id;
    ELSE
        RAISE NOTICE 'Website with domain printlet.shop not found. Please check your websites table.';
    END IF;
END $$;