import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Compass, RotateCcw } from 'lucide-react';
import { useCatalog } from '@/hooks/useCatalog';
import { COLLECTIONS_META } from '@/data/collections';
import { Breadcrumbs } from '@/components/common/Breadcrumbs';
import { ProductCard } from '@/components/products/ProductCard';
import { DemoNoticeBanner } from '@/components/common/DemoNoticeBanner';
import { getEffectivePrice } from '@/utils/format';
import { usePageMeta } from '@/utils/seo';
import type { InteriorStyle, RoomType } from '@/types';
import { cn } from '@/lib/cn';

interface QuizAnswers {
  room: RoomType;
  style: InteriorStyle;
  palette: 'Warm Neutrals' | 'Earthy Olive & Walnut' | 'Crisp Ivory & Charcoal';
  budgetMax: number;
  material: 'Linen & Oak' | 'Smoked Walnut & Velvet' | 'Travertine & Stoneware';
  spaceSize: 'Compact Apartment' | 'Mid-Size Residence' | 'Spacious Villa';
}

const STYLE_PALETTES: Record<InteriorStyle, { name: string; hex: string }[]> = {
  Modern: [
    { name: 'Warm Ivory', hex: '#F8F5EF' },
    { name: 'Honed Travertine', hex: '#D8C8B6' },
    { name: 'Charcoal', hex: '#252525' },
  ],
  Minimalist: [
    { name: 'Chalk Ivory', hex: '#F5F2EB' },
    { name: 'Bleached Ash', hex: '#DDD0BC' },
    { name: 'Graphite', hex: '#303030' },
  ],
  Scandinavian: [
    { name: 'Oatmeal Linen', hex: '#E5DDD0' },
    { name: 'European Oak', hex: '#C9AD88' },
    { name: 'Olive Moss', hex: '#626B50' },
  ],
  Japandi: [
    { name: 'Warm Sand', hex: '#D8C8B6' },
    { name: 'Smoked Walnut', hex: '#795548' },
    { name: 'Charcoal Ink', hex: '#252525' },
  ],
  Contemporary: [
    { name: 'Alabaster', hex: '#F8F5EF' },
    { name: 'Olive Velvet', hex: '#626B50' },
    { name: 'Aged Brass', hex: '#B4935E' },
  ],
  Classic: [
    { name: 'Ivory Plaster', hex: '#F3EFE6' },
    { name: 'Walnut', hex: '#795548' },
    { name: 'Brushed Brass', hex: '#B4935E' },
  ],
  Bohemian: [
    { name: 'Sandstone', hex: '#D8C8B6' },
    { name: 'Raw Terracotta', hex: '#A96D54' },
    { name: 'Sage Olive', hex: '#626B50' },
  ],
};

export function StyleFinderPage() {
  usePageMeta({
    title: 'Interior Style Finder',
    description:
      'Interactive rule-based interior style quiz recommending tailored furniture, décor, and color palettes.',
    canonicalPath: '/style-finder',
  });

  const catalog = useCatalog();
  const [step, setStep] = useState(0);
  const [showResults, setShowResults] = useState(false);

  const [answers, setAnswers] = useState<QuizAnswers>({
    room: 'Living Room',
    style: 'Japandi',
    palette: 'Warm Neutrals',
    budgetMax: 150000,
    material: 'Linen & Oak',
    spaceSize: 'Mid-Size Residence',
  });

  const recommendations = useMemo(() => {
    const scored = catalog.map((p) => {
      let score = 0;
      if (p.roomType === answers.room) score += 4;
      if (p.interiorStyle === answers.style) score += 4;
      const price = getEffectivePrice(p.price, p.discountedPrice);
      if (price <= answers.budgetMax) score += 2;
      if (
        answers.material === 'Linen & Oak' &&
        (p.material.includes('Linen') || p.material.includes('Oak'))
      ) {
        score += 3;
      }
      if (
        answers.material === 'Smoked Walnut & Velvet' &&
        (p.material.includes('Walnut') || p.material.includes('Velvet'))
      ) {
        score += 3;
      }
      if (
        answers.material === 'Travertine & Stoneware' &&
        (p.material.includes('Travertine') || p.material.includes('Stoneware'))
      ) {
        score += 3;
      }
      if (answers.spaceSize === 'Compact Apartment' && p.subcategory !== 'Sectional Sofas') {
        score += 1;
      }
      return { product: p, score };
    });

    const sorted = scored.sort((a, b) => b.score - a.score).map((s) => s.product);
    const furniture = sorted.filter((p) => p.category === 'Furniture').slice(0, 4);
    const decorAndLight = sorted.filter((p) => p.category !== 'Furniture').slice(0, 4);

    const matchingCollection =
      COLLECTIONS_META.find((c) =>
        c.name.toLowerCase().includes(answers.style.toLowerCase()),
      ) ?? COLLECTIONS_META[0];

    return { furniture, decorAndLight, matchingCollection };
  }, [catalog, answers]);

  const questions = [
    {
      title: 'Which room are you furnishing?',
      options: (
        ['Living Room', 'Bedroom', 'Dining Room', 'Home Office', 'Outdoor Spaces', 'Entryway'] as RoomType[]
      ).map((r) => ({ label: r, active: answers.room === r, onClick: () => setAnswers({ ...answers, room: r }) })),
    },
    {
      title: 'Which interior style resonates with you?',
      options: (
        ['Modern', 'Minimalist', 'Scandinavian', 'Japandi', 'Contemporary', 'Classic', 'Bohemian'] as InteriorStyle[]
      ).map((s) => ({
        label: s,
        active: answers.style === s,
        onClick: () => setAnswers({ ...answers, style: s }),
      })),
    },
    {
      title: 'Select your preferred color mood',
      options: (
        ['Warm Neutrals', 'Earthy Olive & Walnut', 'Crisp Ivory & Charcoal'] as QuizAnswers['palette'][]
      ).map((p) => ({
        label: p,
        active: answers.palette === p,
        onClick: () => setAnswers({ ...answers, palette: p }),
      })),
    },
    {
      title: 'Target per-piece investment range',
      options: [
        { label: 'Up to ₹35,000', value: 35000 },
        { label: 'Up to ₹85,000', value: 85000 },
        { label: 'Up to ₹1,50,000', value: 150000 },
        { label: '₹1,50,000+ (All Pieces)', value: 300000 },
      ].map((b) => ({
        label: b.label,
        active: answers.budgetMax === b.value,
        onClick: () => setAnswers({ ...answers, budgetMax: b.value }),
      })),
    },
    {
      title: 'Preferred tactile material pairing',
      options: (
        ['Linen & Oak', 'Smoked Walnut & Velvet', 'Travertine & Stoneware'] as QuizAnswers['material'][]
      ).map((m) => ({
        label: m,
        active: answers.material === m,
        onClick: () => setAnswers({ ...answers, material: m }),
      })),
    },
    {
      title: 'Describe your available room footprint',
      options: (
        ['Compact Apartment', 'Mid-Size Residence', 'Spacious Villa'] as QuizAnswers['spaceSize'][]
      ).map((sz) => ({
        label: sz,
        active: answers.spaceSize === sz,
        onClick: () => setAnswers({ ...answers, spaceSize: sz }),
      })),
    },
  ];

  const currentQ = questions[step];

  return (
    <div className="luxury-container py-10 lg:py-14">
      <Breadcrumbs items={[{ label: 'Interior Style Finder' }]} />

      <div className="mb-8 max-w-2xl">
        <p className="editorial-kicker">Rule-Based Curation Quiz</p>
        <h1 className="mt-2 font-serif text-3xl text-charcoal sm:text-4xl">
          Interior Style Finder
        </h1>
        <p className="mt-2 text-sm text-charcoal/70">
          A six-step rule-based matching guide designed to narrow our 46-piece catalog to your room,
          material preferences, and budget.
        </p>
      </div>

      {!showResults ? (
        <div className="mx-auto max-w-2xl border border-sand bg-white p-6 sm:p-10">
          <div className="mb-6 flex items-center justify-between text-xs text-charcoal/60">
            <span>
              Step {step + 1} of {questions.length}
            </span>
            <Compass className="h-4 w-4 text-olive" aria-hidden="true" />
          </div>
          <div className="mb-8 h-1.5 w-full bg-sand/35">
            <div
              className="h-full bg-olive transition-all"
              style={{ width: `${Math.round(((step + 1) / questions.length) * 100)}%` }}
            />
          </div>

          <h2 className="font-serif text-2xl text-charcoal">{currentQ.title}</h2>
          <div className="mt-6 grid gap-3 sm:grid-cols-2">
            {currentQ.options.map((opt) => (
              <button
                key={opt.label}
                type="button"
                onClick={opt.onClick}
                className={cn(
                  'border px-4 py-4 text-left text-sm transition-colors',
                  opt.active
                    ? 'border-charcoal bg-charcoal text-ivory'
                    : 'border-sand bg-ivory/40 text-charcoal hover:border-charcoal',
                )}
              >
                {opt.label}
              </button>
            ))}
          </div>

          <div className="mt-8 flex items-center justify-between">
            <button
              type="button"
              disabled={step === 0}
              onClick={() => setStep((s) => Math.max(0, s - 1))}
              className="btn-luxury-outline px-4 py-2.5 disabled:opacity-40"
            >
              <ArrowLeft className="h-4 w-4" /> Previous
            </button>

            {step < questions.length - 1 ? (
              <button
                type="button"
                onClick={() => setStep((s) => s + 1)}
                className="btn-luxury-primary"
              >
                Next Step <ArrowRight className="h-4 w-4" />
              </button>
            ) : (
              <button
                type="button"
                onClick={() => setShowResults(true)}
                className="btn-luxury-primary"
              >
                Reveal Recommendations
              </button>
            )}
          </div>
        </div>
      ) : (
        <div className="space-y-12">
          <div className="grid gap-8 border border-sand bg-white p-6 lg:grid-cols-12 lg:p-10">
            <div className="lg:col-span-7">
              <p className="editorial-kicker">Your Personalized Direction</p>
              <h2 className="mt-2 font-serif text-3xl text-charcoal">
                {answers.style} {answers.room}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-charcoal/75">
                Based on your preference for <strong>{answers.palette}</strong> and{' '}
                <strong>{answers.material}</strong> within a{' '}
                <strong>{answers.spaceSize}</strong>, we recommend centering your space around our{' '}
                <strong>{recommendations.matchingCollection.name}</strong> collection.
              </p>

              <div className="mt-6">
                <p className="mb-2 text-xs font-semibold uppercase tracking-[0.16em] text-charcoal/65">
                  Suggested Material &amp; Color Palette
                </p>
                <div className="flex flex-wrap gap-4">
                  {STYLE_PALETTES[answers.style].map((swatch) => (
                    <div key={swatch.name} className="flex items-center gap-2 text-xs">
                      <span
                        className="h-7 w-7 rounded-full border border-charcoal/20"
                        style={{ backgroundColor: swatch.hex }}
                      />
                      <span>{swatch.name}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-8 flex flex-wrap gap-3">
                <Link
                  to={`/shop?room=${encodeURIComponent(answers.room)}&style=${encodeURIComponent(answers.style)}`}
                  className="btn-luxury-primary"
                >
                  Shop Recommendations
                </Link>
                <button
                  type="button"
                  onClick={() => {
                    setShowResults(false);
                    setStep(0);
                  }}
                  className="btn-luxury-outline"
                >
                  <RotateCcw className="h-4 w-4" /> Retake Quiz
                </button>
              </div>
            </div>

            <div className="border border-sand/60 bg-ivory p-5 lg:col-span-5">
              <p className="editorial-kicker">Matching Collection</p>
              <img
                src={recommendations.matchingCollection.image}
                alt={recommendations.matchingCollection.name}
                className="mt-3 aspect-[4/3] w-full object-cover"
              />
              <h3 className="mt-3 font-serif text-xl text-charcoal">
                {recommendations.matchingCollection.name}
              </h3>
              <p className="mt-1 text-xs text-charcoal/70">
                {recommendations.matchingCollection.tagline}
              </p>
              <Link
                to={`/collections/${recommendations.matchingCollection.slug}`}
                className="mt-3 inline-block text-xs uppercase tracking-[0.16em] text-olive underline underline-offset-4"
              >
                Explore Collection
              </Link>
            </div>
          </div>

          <section>
            <h3 className="mb-6 font-serif text-2xl text-charcoal">Recommended Furniture</h3>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {recommendations.furniture.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </section>

          <section>
            <h3 className="mb-6 font-serif text-2xl text-charcoal">
              Recommended Décor, Lighting &amp; Textiles
            </h3>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {recommendations.decorAndLight.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </section>

          <DemoNoticeBanner message="Recommendations are calculated via transparent client-side rule matching across room, style, material, and price attributes." />
        </div>
      )}
    </div>
  );
}
