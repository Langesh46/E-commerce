import { useState } from 'react'
import { ChevronDown } from 'lucide-react'
import { AnimatePresence, motion } from 'framer-motion'
import { MENS_CATEGORY_LABELS, OCCASION_LABELS } from '../utils/format'

const MENS_CATEGORIES = Object.entries(MENS_CATEGORY_LABELS)
const OCCASIONS = Object.entries(OCCASION_LABELS)

const POPULAR_COLORS = [
  { name: 'Jet Black', hex: '#141414' },
  { name: 'Warm White', hex: '#F5F3EE' },
  { name: 'Sand Beige', hex: '#D6C7B2' },
  { name: 'Charcoal', hex: '#2B2B2B' },
  { name: 'Midnight Navy', hex: '#1B2432' },
  { name: 'Olive', hex: '#4A5240' },
  { name: 'Deep Indigo', hex: '#1E293B' },
  { name: 'Camel', hex: '#B08968' },
  { name: 'Espresso', hex: '#3B312B' },
  { name: 'Stone', hex: '#B8B0A2' },
]

function FilterSection({ title, defaultOpen = true, children }) {
  const [open, setOpen] = useState(defaultOpen)

  return (
    <div className="border-b border-stone/10 pb-5 mb-5 last:border-0 last:pb-0 last:mb-0">
      <button
        onClick={() => setOpen(!open)}
        className="flex items-center justify-between w-full text-left group"
        aria-expanded={open}
      >
        <h3 className="text-xs tracking-widest2 uppercase text-stone group-hover:text-gold transition-colors">
          {title}
        </h3>
        <ChevronDown
          size={14}
          className={`text-stone transition-transform duration-200 ${open ? 'rotate-180' : ''}`}
        />
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2, ease: 'easeOut' }}
            className="overflow-hidden"
          >
            <div className="pt-3">{children}</div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

function FilterRadio({ name, value, checked, onChange, label }) {
  return (
    <label className="flex items-center gap-2.5 py-1 cursor-pointer group">
      <span
        className={`w-4 h-4 border flex items-center justify-center shrink-0 transition-all duration-150 ${
          checked ? 'border-gold bg-gold-gradient shadow-gold-glow' : 'border-stone/40 group-hover:border-gold'
        }`}
      >
        {checked && (
          <svg width="10" height="8" viewBox="0 0 10 8" fill="none">
            <path d="M1 4L3.5 6.5L9 1" stroke="#14120F" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        )}
      </span>
      <input
        type="radio"
        name={name}
        checked={checked}
        onChange={onChange}
        className="sr-only"
      />
      <span className={`text-sm transition-colors ${checked ? 'text-ink font-medium' : 'text-ink/70 group-hover:text-ink'}`}>
        {label}
      </span>
    </label>
  )
}

export function ShopFilters({ filters, onChange }) {
  const toggleValue = (key, value) => {
    onChange({ ...filters, [key]: filters[key] === value ? undefined : value })
  }

  const activeCount = Object.values(filters).filter(Boolean).length

  return (
    <aside className="w-full md:w-56 shrink-0">
      <div className="flex items-center justify-between mb-5">
        <h2 className="text-xs tracking-widest2 uppercase text-ink">
          Filters
          {activeCount > 0 && (
            <span className="ml-2 inline-flex items-center justify-center bg-gold-gradient text-ink-deep text-[10px] w-4 h-4 leading-none font-bold">
              {activeCount}
            </span>
          )}
        </h2>
        {activeCount > 0 && (
          <button
            onClick={() => onChange({})}
            className="text-[11px] tracking-widest2 uppercase text-oxblood hover:text-gold transition-colors cursor-pointer"
          >
            Clear
          </button>
        )}
      </div>

      <FilterSection title="Category">
        <div className="space-y-0.5">
          {MENS_CATEGORIES.map(([value, label]) => (
            <FilterRadio
              key={value}
              name="category"
              value={value}
              checked={filters.category === value}
              onChange={() => toggleValue('category', value)}
              label={label}
            />
          ))}
        </div>
      </FilterSection>

      <FilterSection title="Occasion">
        <div className="space-y-0.5">
          {OCCASIONS.map(([value, label]) => (
            <FilterRadio
              key={value}
              name="occasion"
              value={value}
              checked={filters.occasion === value}
              onChange={() => toggleValue('occasion', value)}
              label={label}
            />
          ))}
        </div>
      </FilterSection>

      <FilterSection title="Color" defaultOpen={false}>
        <div className="flex flex-wrap gap-2">
          {POPULAR_COLORS.map(({ name, hex }) => {
            const isSelected = filters.color === name
            return (
              <button
                key={name}
                type="button"
                onClick={() => toggleValue('color', name)}
                title={name}
                className={`flex items-center gap-1.5 px-2.5 py-1 text-xs border rounded transition-all cursor-pointer ${
                  isSelected
                    ? 'border-gold bg-gold/10 text-ink font-medium shadow-sm'
                    : 'border-stone/20 text-stone hover:border-stone/40'
                }`}
              >
                <span
                  className="w-3 h-3 rounded-full border border-stone/20 shrink-0"
                  style={{ backgroundColor: hex }}
                />
                <span>{name}</span>
              </button>
            )
          })}
        </div>
      </FilterSection>

      <FilterSection title="Price Range" defaultOpen={false}>
        <div className="flex items-center gap-2">
          <input
            type="number"
            placeholder="Min"
            value={filters.min_price || ''}
            onChange={(e) => onChange({ ...filters, min_price: e.target.value || undefined })}
            className="input !py-2 !px-3 text-center"
          />
          <span className="text-stone text-sm">–</span>
          <input
            type="number"
            placeholder="Max"
            value={filters.max_price || ''}
            onChange={(e) => onChange({ ...filters, max_price: e.target.value || undefined })}
            className="input !py-2 !px-3 text-center"
          />
        </div>
      </FilterSection>

      <label className="flex items-center gap-2.5 cursor-pointer group mt-1">
        <span
          className={`w-4 h-4 border flex items-center justify-center shrink-0 transition-all duration-150 ${
            filters.in_stock_only ? 'border-gold bg-gold-gradient shadow-gold-glow' : 'border-stone/40 group-hover:border-gold'
          }`}
        >
          {filters.in_stock_only && (
            <svg width="10" height="8" viewBox="0 0 10 8" fill="none">
              <path d="M1 4L3.5 6.5L9 1" stroke="#14120F" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          )}
        </span>
        <input
          type="checkbox"
          checked={Boolean(filters.in_stock_only)}
          onChange={(e) => onChange({ ...filters, in_stock_only: e.target.checked || undefined })}
          className="sr-only"
        />
        <span className="text-sm text-ink/70 group-hover:text-ink transition-colors">In Stock Only</span>
      </label>
    </aside>
  )
}
