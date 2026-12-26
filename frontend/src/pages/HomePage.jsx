import { useState, useMemo } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowRight, Truck, ShieldCheck, RotateCcw, Check } from 'lucide-react'
import { useProducts, useCategories } from '../hooks/useProducts'
import { useBanners } from '../hooks/useBanners'
import { ProductCard } from '../components/ProductCard'
import { useDocumentMeta } from '../hooks/useDocumentMeta'
import { HeroBannerSlideshow, PromotionBannerSlideshow } from '../components/BannerSlideshow'
import CurtainIntro, { useIntroReady } from '../components/CurtainIntro'
import { luxuryEase, staggerGridContainer, staggerGridItem } from '../utils/motion'

const MENS_CATEGORIES = [
  {
    slug: 't-shirts',
    label: 'T-Shirts',
    image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=800&q=80',
  },
  {
    slug: 'shirts',
    label: 'Shirts',
    image: 'https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?auto=format&fit=crop&w=800&q=80',
  },
  {
    slug: 'jeans',
    label: 'Jeans',
    image: 'https://images.unsplash.com/photo-1542272604-787c3835535d?auto=format&fit=crop&w=800&q=80',
  },
  {
    slug: 'trousers',
    label: 'Trousers',
    image: 'https://images.unsplash.com/photo-1473966968600-fa801b869a1a?auto=format&fit=crop&w=800&q=80',
  },
  {
    slug: 'hoodies-sweatshirts',
    label: 'Hoodies & Sweatshirts',
    image: 'https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&w=800&q=80',
  },
  {
    slug: 'jackets',
    label: 'Jackets',
    image: 'https://images.unsplash.com/photo-1551028719-00167b16eac5?auto=format&fit=crop&w=800&q=80',
  },
  {
    slug: 'ethnic-wear',
    label: 'Ethnic Wear',
    image: 'https://images.unsplash.com/photo-1597983073493-88cd35cf93b0?auto=format&fit=crop&w=800&q=80',
  },
  {
    slug: 'shorts',
    label: 'Shorts',
    image: 'https://images.unsplash.com/photo-1591195853828-11db59a44f6b?auto=format&fit=crop&w=800&q=80',
  },
  {
    slug: 'accessories',
    label: 'Accessories',
    image: 'https://images.unsplash.com/photo-1523170335258-f5ed11844a49?auto=format&fit=crop&w=800&q=80',
  },
  {
    slug: 'footwear',
    label: 'Footwear',
    image: 'https://images.unsplash.com/photo-1549298916-b41d501d3772?auto=format&fit=crop&w=800&q=80',
  },
]

const TRUST_ITEMS = [
  { icon: Truck, label: 'Free Shipping Above ₹999' },
  { icon: RotateCcw, label: '14-Day Easy Returns' },
  { icon: ShieldCheck, label: 'Premium Craftsmanship' },
]

function SkeletonCard() {
  return (
    <div>
      <div className="aspect-[3/4] skeleton mb-3 rounded-xl" />
      <div className="h-3 skeleton w-1/2 mb-2" />
      <div className="h-3 skeleton w-2/3 mb-2" />
      <div className="h-3 skeleton w-1/3" />
    </div>
  )
}

function ProductGridSection({ eyebrow, title, viewAllTo, viewAllLabel, queryParams, bgClass = '' }) {
  const { data, isLoading, isError } = useProducts(queryParams, {
    staleTime: 60 * 1000,
    refetchOnMount: true,
  })

  return (
    <section className={`py-14 sm:py-20 ${bgClass}`}>
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="flex items-end justify-between mb-8 sm:mb-12">
          <div>
            <p className="text-[11px] tracking-widest2 uppercase text-stone mb-2">{eyebrow}</p>
            <h2 className="font-display text-3xl sm:text-4xl text-ink">{title}</h2>
          </div>
          <Link
            to={viewAllTo}
            className="hidden sm:inline-flex items-center gap-2 text-xs tracking-widest2 uppercase text-ink hover:text-gold transition-colors group"
          >
            {viewAllLabel}
            <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        {isLoading && (
          <div className="grid grid-cols-2 md:grid-cols-4 gap-x-4 sm:gap-x-6 gap-y-8">
            {Array.from({ length: 4 }).map((_, i) => (
              <SkeletonCard key={i} />
            ))}
          </div>
        )}

        {isError && (
          <div className="text-center py-10 border border-stone/15 rounded-xl">
            <p className="text-sm text-stone">Unable to load products right now. Please refresh.</p>
          </div>
        )}

        {!isLoading && !isError && data?.items?.length > 0 && (
          <motion.div
            className="grid grid-cols-2 md:grid-cols-4 gap-x-4 sm:gap-x-6 gap-y-10"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-40px' }}
            variants={staggerGridContainer}
          >
            {data.items.map((product, i) => (
              <motion.div key={product.id} variants={staggerGridItem}>
                <ProductCard product={product} priority={i < 4} glow={false} />
              </motion.div>
            ))}
          </motion.div>
        )}

        <div className="sm:hidden text-center mt-8">
          <Link to={viewAllTo} className="btn-secondary text-xs">
            {viewAllLabel}
            <ArrowRight size={14} />
          </Link>
        </div>
      </div>
    </section>
  )
}

export function HomePage() {
  const { data: dbCategories } = useCategories()
  const { data: banners } = useBanners()
  const isIntroReady = useIntroReady()
  const [newsletterEmail, setNewsletterEmail] = useState('')
  const [subscribed, setSubscribed] = useState(false)

  const heroBanners = banners?.filter((b) => b.placement === 'hero' && b.is_active) || []
  const promoBanners = banners?.filter((b) => b.placement === 'promo' && b.is_active) || []
  const saleBanners = banners?.filter((b) => b.placement === 'sale' && b.is_active) || []

  const categories = useMemo(() => {
    return MENS_CATEGORIES.map((cat) => {
      const match = dbCategories?.find((c) => c.slug?.toLowerCase() === cat.slug)
      return {
        ...cat,
        label: match?.name || cat.label,
        image: match?.image_url || cat.image,
      }
    })
  }, [dbCategories])

  useDocumentMeta({
    title: 'Any day | Modern Men\'s Fashion',
    description: 'Discover the latest in modern men\'s fashion — tailored shirts, heavyweight tees, selvedge denim, outerwear, and everyday essentials.',
  })

  const handleNewsletterSubmit = (e) => {
    e.preventDefault()
    if (newsletterEmail.trim()) {
      setSubscribed(true)
      setNewsletterEmail('')
    }
  }

  return (
    <div>
      <CurtainIntro />

      {/* ─── Hero Banner ─── */}
      {heroBanners.length > 0 ? (
        <section className="relative w-full bg-ink-deep overflow-hidden">
          <HeroBannerSlideshow banners={heroBanners} />
        </section>
      ) : (
        <section className="relative min-h-[78vh] sm:min-h-[86vh] w-full flex items-end overflow-hidden bg-ink-deep text-paper">
          <img
            src="https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&w=1800&q=85"
            alt="Any day Men's Fashion Editorial"
            className="absolute inset-0 w-full h-full object-cover object-top"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/35 to-black/15" />

          <div className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 pb-16 sm:pb-24 pt-28">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isIntroReady ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ duration: 0.7, ease: luxuryEase }}
              className="max-w-2xl"
            >
              <p className="text-[11px] tracking-widest2 uppercase text-paper/75 mb-4">
                Any day · Season Collection
              </p>
              <h1 className="font-display text-4xl sm:text-6xl md:text-7xl tracking-tight text-paper leading-[1.02]">
                DEFINE YOUR STYLE.
              </h1>
              <p className="mt-4 sm:mt-5 text-base sm:text-lg text-paper/80 max-w-md leading-relaxed">
                Discover the latest in modern men&apos;s fashion.
              </p>
              <div className="mt-8 flex flex-wrap items-center gap-4">
                <Link
                  to="/shop"
                  className="inline-flex items-center gap-2.5 bg-paper text-ink px-7 py-3.5 text-xs font-semibold tracking-widest2 uppercase hover:bg-beige transition-colors"
                >
                  Shop Now
                  <ArrowRight size={15} strokeWidth={1.75} />
                </Link>
                <Link
                  to="/shop?filter=new-arrivals"
                  className="btn-secondary-dark !py-3.5"
                >
                  New Arrivals
                </Link>
              </div>
            </motion.div>
          </div>
        </section>
      )}

      {/* ─── Minimalist Trust Strip ─── */}
      <section className="border-y border-stone/15 bg-paper-warm">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 py-5">
          <div className="flex flex-wrap items-center justify-center gap-6 sm:gap-16">
            {TRUST_ITEMS.map(({ icon: Icon, label }) => (
              <div key={label} className="flex items-center gap-2.5 text-ink/80">
                <Icon size={16} strokeWidth={1.5} className="text-ink" />
                <span className="text-[11px] tracking-widest2 uppercase font-medium">{label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── Shop by Category (10 Men's Categories) ─── */}
      <section className="py-14 sm:py-20 bg-paper">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="flex items-end justify-between mb-8 sm:mb-12">
            <div>
              <p className="text-[11px] tracking-widest2 uppercase text-stone mb-2">Curated Wardrobe</p>
              <h2 className="font-display text-3xl sm:text-4xl text-ink">Shop by Category</h2>
            </div>
            <Link
              to="/shop"
              className="hidden sm:inline-flex items-center gap-2 text-xs tracking-widest2 uppercase text-ink hover:text-gold transition-colors group"
            >
              Browse All
              <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4 sm:gap-5">
            {categories.map((cat) => (
              <Link
                key={cat.slug}
                to={`/shop?category=${cat.slug}`}
                className="group relative aspect-[3/4] overflow-hidden rounded-xl bg-beige shadow-card"
              >
                <img
                  src={cat.image}
                  alt={cat.label}
                  className="w-full h-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-105"
                  loading="lazy"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-4 flex items-center justify-between">
                  <span className="text-sm font-medium tracking-wide text-paper">
                    {cat.label}
                  </span>
                  <ArrowRight
                    size={14}
                    className="text-paper/80 -translate-x-1 opacity-0 group-hover:translate-x-0 group-hover:opacity-100 transition-all duration-300"
                  />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ─── New Arrivals ─── */}
      <ProductGridSection
        eyebrow="Just Landed"
        title="New Arrivals"
        viewAllTo="/shop?filter=new-arrivals"
        viewAllLabel="View All Arrivals"
        queryParams={{ filter: 'new-arrivals', page_size: 4 }}
        bgClass="bg-paper-warm"
      />

      {/* ─── Admin Promo Banners (if configured) or Editorial Menswear Banner ─── */}
      {promoBanners.length > 0 ? (
        <PromotionBannerSlideshow banners={promoBanners} />
      ) : (
        <section className="mx-auto max-w-7xl px-4 sm:px-6 py-8 sm:py-12">
          <div className="grid md:grid-cols-2 gap-5">
            <Link
              to="/shop?category=jackets"
              className="group relative aspect-[16/10] overflow-hidden rounded-xl bg-ink-deep"
            >
              <img
                src="https://images.unsplash.com/photo-1520975954732-35dd22299614?auto=format&fit=crop&w=1200&q=80"
                alt="Outerwear & Jackets Edit"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/25 to-transparent" />
              <div className="absolute bottom-6 left-6 right-6 text-paper">
                <p className="text-[10px] tracking-widest2 uppercase text-paper/75 mb-1.5">Outerwear Edit</p>
                <h3 className="font-display text-2xl sm:text-3xl mb-2">Structured Jackets &amp; Layers</h3>
                <span className="inline-flex items-center gap-1.5 text-xs tracking-widest2 uppercase border-b border-paper/50 pb-0.5">
                  Explore Outerwear <ArrowRight size={13} />
                </span>
              </div>
            </Link>

            <Link
              to="/shop?filter=sale"
              className="group relative aspect-[16/10] overflow-hidden rounded-xl bg-ink-deep"
            >
              <img
                src="https://images.unsplash.com/photo-1490578474895-699cd4e2cf59?auto=format&fit=crop&w=1200&q=80"
                alt="Seasonal Menswear Offers"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/25 to-transparent" />
              <div className="absolute bottom-6 left-6 right-6 text-paper">
                <p className="text-[10px] tracking-widest2 uppercase text-paper/75 mb-1.5">Limited Time</p>
                <h3 className="font-display text-2xl sm:text-3xl mb-2">Season Archive Sale</h3>
                <span className="inline-flex items-center gap-1.5 text-xs tracking-widest2 uppercase border-b border-paper/50 pb-0.5">
                  Shop Sale <ArrowRight size={13} />
                </span>
              </div>
            </Link>
          </div>
        </section>
      )}

      {/* ─── Trending Products ─── */}
      <ProductGridSection
        eyebrow="Most Wanted"
        title="Trending Now"
        viewAllTo="/shop?filter=trending"
        viewAllLabel="Explore Trending"
        queryParams={{ filter: 'trending', page_size: 4 }}
        bgClass="bg-paper"
      />

      {/* ─── Seasonal Sale Banner Slideshow (if admin configured) ─── */}
      <PromotionBannerSlideshow banners={saleBanners} />

      {/* ─── Best Sellers ─── */}
      <ProductGridSection
        eyebrow="Customer Favorites"
        title="Best Sellers"
        viewAllTo="/shop?filter=best-sellers"
        viewAllLabel="Shop Best Sellers"
        queryParams={{ filter: 'best-sellers', page_size: 4 }}
        bgClass="bg-paper-warm"
      />

      {/* ─── Newsletter Subscription Section ─── */}
      <section className="py-16 sm:py-20 bg-paper border-t border-stone/15">
        <div className="mx-auto max-w-2xl px-4 sm:px-6 text-center">
          <p className="text-[11px] tracking-widest2 uppercase text-stone mb-2">The Any day Journal</p>
          <h2 className="font-display text-3xl sm:text-4xl text-ink mb-3">
            Join the Inner Circle
          </h2>
          <p className="text-sm text-stone mb-7 leading-relaxed">
            Get early access to new seasonal drops, limited capsules, and private member offers.
          </p>
          {subscribed ? (
            <div className="inline-flex items-center gap-2 bg-ink text-paper px-6 py-3 text-xs tracking-widest2 uppercase">
              <Check size={15} />
              You&apos;re subscribed
            </div>
          ) : (
            <form
              onSubmit={handleNewsletterSubmit}
              className="flex flex-col sm:flex-row gap-2.5 max-w-md mx-auto"
            >
              <input
                type="email"
                required
                value={newsletterEmail}
                onChange={(e) => setNewsletterEmail(e.target.value)}
                placeholder="Enter your email address"
                className="flex-1 bg-paper-warm border border-stone/30 px-4 py-3 text-sm text-ink placeholder:text-stone focus:border-ink focus:outline-none"
              />
              <button type="submit" className="btn-primary !py-3">
                Subscribe
              </button>
            </form>
          )}
        </div>
      </section>
    </div>
  )
}
