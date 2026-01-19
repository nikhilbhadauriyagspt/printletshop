import { useEffect, useState } from 'react'
import { Helmet } from 'react-helmet-async'
import { supabase } from '../lib/supabase'
import { useWebsite } from '../contexts/WebsiteContext'

/**
 * SEO Component for dynamic metadata management
 * @param {string} entityType - 'product', 'category', 'page', or 'blog'
 * @param {string} entityId - The ID of the product or slug of the page
 * @param {object} defaultMeta - Fallback metadata if DB entry is missing
 */
export default function SEO({ entityType, entityId, defaultMeta = {} }) {
  const { websiteId } = useWebsite()
  const [meta, setMeta] = useState({
    title: defaultMeta.title || 'Modern Workspace',
    description: defaultMeta.description || 'Premium Printing Solutions',
    keywords: defaultMeta.keywords || 'printer, ink, toner, office supplies',
    ogImage: defaultMeta.ogImage || '/logo.png'
  })

  useEffect(() => {
    if (websiteId && entityType && entityId) {
      fetchMetaData()
    }
  }, [websiteId, entityType, entityId])

  const fetchMetaData = async () => {
    try {
      const { data, error } = await supabase
        .from('seo_metadata')
        .select('*')
        .eq('website_id', websiteId)
        .eq('entity_type', entityType)
        .eq('entity_id', entityId)
        .maybeSingle()

      if (error) throw error

      if (data) {
        setMeta({
          title: data.meta_title || defaultMeta.title,
          description: data.meta_description || defaultMeta.description,
          keywords: data.meta_keywords || defaultMeta.keywords,
          ogImage: data.og_image || defaultMeta.ogImage
        })
      }
    } catch (error) {
      console.error('Error fetching SEO metadata:', error)
    }
  }

  return (
    <Helmet>
      {/* Standard Metadata */}
      <title>{meta.title}</title>
      <meta name="description" content={meta.description} />
      <meta name="keywords" content={meta.keywords} />

      {/* Open Graph / Facebook */}
      <meta property="og:type" content="website" />
      <meta property="og:title" content={meta.title} />
      <meta property="og:description" content={meta.description} />
      <meta property="og:image" content={meta.ogImage} />

      {/* Twitter */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={meta.title} />
      <meta name="twitter:description" content={meta.description} />
      <meta name="twitter:image" content={meta.ogImage} />
      
      {/* Canonicals can be added here if needed */}
    </Helmet>
  )
}
