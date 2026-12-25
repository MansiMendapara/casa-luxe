import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import * as Accordion from '@radix-ui/react-accordion';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { ArrowLeft, CheckCircle2, ChevronDown, Mail, MapPin, Phone } from 'lucide-react';
import { BLOG_ARTICLES } from '@/data/blog';
import {
  FAQS,
  PRIVACY_POLICY,
  RETURN_POLICY,
  SHIPPING_POLICY,
  TERMS_CONDITIONS,
  type PolicySection,
} from '@/data/policies';
import { useCatalog } from '@/hooks/useCatalog';
import { Breadcrumbs } from '@/components/common/Breadcrumbs';
import { SmartImage } from '@/components/common/SmartImage';
import { ProductCard } from '@/components/products/ProductCard';
import { DemoNoticeBanner } from '@/components/common/DemoNoticeBanner';
import { formatShortDate } from '@/utils/format';
import { usePageMeta } from '@/utils/seo';

export function AboutPage() {
  usePageMeta({
    title: 'About CASA LUXE',
    description:
      'Discover the CASA LUXE design philosophy uniting Scandinavian warmth, Japandi restraint, and honest craftsmanship.',
    canonicalPath: '/about',
  });

  return (
    <div className="luxury-container py-10 lg:py-16">
      <Breadcrumbs items={[{ label: 'About CASA LUXE' }]} />
      <div className="grid items-center gap-12 lg:grid-cols-12">
        <div className="lg:col-span-6">
          <p className="editorial-kicker">Design Philosophy</p>
          <h1 className="mt-2 font-serif text-4xl text-charcoal sm:text-5xl">
            Quiet Architecture for Everyday Living
          </h1>
          <p className="mt-5 text-sm leading-relaxed text-charcoal/80">
            CASA LUXE — Home &amp; Living is an editorial furniture and home décor concept built
            around timeless materials: solid European oak, smoked American walnut, honed Roman
            travertine, Belgian flax linen, and hand-thrown stoneware.
          </p>
          <p className="mt-4 text-sm leading-relaxed text-charcoal/80">
            Conceived and engineered as a complete full-stack portfolio showcase by{' '}
            <strong>Mansi Mendapara</strong>, CASA LUXE demonstrates modern frontend architecture,
            interactive furniture customization, spatial room curation, and accessible e-commerce
            workflows tailored for the Indian luxury interiors landscape.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <Link to="/shop" className="btn-luxury-primary">
              Explore the Catalog
            </Link>
            <Link to="/consultation" className="btn-luxury-outline">
              Book Consultation (Demo)
            </Link>
          </div>
        </div>
        <div className="lg:col-span-6">
          <SmartImage
            src="/images/atelier-craft.webp"
            alt="CASA LUXE woodworking and linen atelier"
          />
        </div>
      </div>
    </div>
  );
}

const contactSchema = z.object({
  name: z.string().min(2, 'Enter your name.'),
  email: z.string().email('Enter a valid email address.'),
  subject: z.string().min(4, 'Enter a brief subject.'),
  message: z.string().min(10, 'Write a message of at least 10 characters.'),
});

export function ContactPage() {
  usePageMeta({
    title: 'Contact Us',
    description: 'Reach the CASA LUXE demonstration studio in Mumbai & Bengaluru.',
    canonicalPath: '/contact',
  });

  const [sent, setSent] = useState(false);
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<z.infer<typeof contactSchema>>({
    resolver: zodResolver(contactSchema),
  });

  return (
    <div className="luxury-container py-10 lg:py-16">
      <Breadcrumbs items={[{ label: 'Contact Us' }]} />
      <div className="grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <p className="editorial-kicker">Client Concierge</p>
          <h1 className="mt-2 font-serif text-3xl text-charcoal sm:text-4xl">Get in Touch</h1>
          <p className="mt-3 text-sm leading-relaxed text-charcoal/70">
            Questions about product dimensions, fabric swatches, or architectural trade inquiries?
            Send a note through our demonstration studio form.
          </p>

          <div className="mt-8 space-y-4 text-xs text-charcoal/80">
            <p className="flex items-start gap-3">
              <MapPin className="mt-0.5 h-4 w-4 text-olive" />
              <span>
                <strong>Mumbai Showroom (Demo):</strong> 14 Kala Ghoda Precinct, Fort, Mumbai
                400001
              </span>
            </p>
            <p className="flex items-start gap-3">
              <Mail className="mt-0.5 h-4 w-4 text-olive" />
              <span>studio@casaluxe.example</span>
            </p>
            <p className="flex items-start gap-3">
              <Phone className="mt-0.5 h-4 w-4 text-olive" />
              <span>+91 22 4000 0000 (Illustrative Portfolio Line)</span>
            </p>
          </div>
        </div>

        <div className="border border-sand bg-white p-6 sm:p-8 lg:col-span-7">
          {sent ? (
            <div className="py-10 text-center">
              <CheckCircle2 className="mx-auto h-9 w-9 text-olive" />
              <h2 className="mt-3 font-serif text-2xl">Message Received (Demo)</h2>
              <p className="mt-2 text-xs text-charcoal/70">
                Thank you for testing the CASA LUXE contact workflow. No personal contact details
                were persisted.
              </p>
              <button
                type="button"
                onClick={() => setSent(false)}
                className="btn-luxury-outline mt-6"
              >
                Send Another Note
              </button>
            </div>
          ) : (
            <form
              onSubmit={handleSubmit(() => {
                setSent(true);
                reset();
              })}
              noValidate
              className="space-y-4"
            >
              <div>
                <label htmlFor="cnt-name" className="mb-1 block text-xs font-medium">
                  Name
                </label>
                <input
                  id="cnt-name"
                  type="text"
                  {...register('name')}
                  className="w-full border border-sand px-3.5 py-2.5 text-sm"
                />
                {errors.name && <p className="mt-1 text-xs text-destructive">{errors.name.message}</p>}
              </div>
              <div>
                <label htmlFor="cnt-email" className="mb-1 block text-xs font-medium">
                  Email
                </label>
                <input
                  id="cnt-email"
                  type="email"
                  {...register('email')}
                  className="w-full border border-sand px-3.5 py-2.5 text-sm"
                />
                {errors.email && (
                  <p className="mt-1 text-xs text-destructive">{errors.email.message}</p>
                )}
              </div>
              <div>
                <label htmlFor="cnt-sub" className="mb-1 block text-xs font-medium">
                  Subject
                </label>
                <input
                  id="cnt-sub"
                  type="text"
                  {...register('subject')}
                  className="w-full border border-sand px-3.5 py-2.5 text-sm"
                />
                {errors.subject && (
                  <p className="mt-1 text-xs text-destructive">{errors.subject.message}</p>
                )}
              </div>
              <div>
                <label htmlFor="cnt-msg" className="mb-1 block text-xs font-medium">
                  Message
                </label>
                <textarea
                  id="cnt-msg"
                  rows={4}
                  {...register('message')}
                  className="w-full border border-sand px-3.5 py-2.5 text-sm"
                />
                {errors.message && (
                  <p className="mt-1 text-xs text-destructive">{errors.message.message}</p>
                )}
              </div>
              <button type="submit" className="btn-luxury-primary w-full">
                Send Inquiry (Demo)
              </button>
            </form>
          )}
          <DemoNoticeBanner
            className="mt-5"
            message="Demonstration contact form — inquiries are validated in-browser without storing personal data."
          />
        </div>
      </div>
    </div>
  );
}

export function BlogListPage() {
  usePageMeta({
    title: 'Interior Inspiration Journal',
    description: 'Design essays, material pairings, and room styling guides from CASA LUXE.',
    canonicalPath: '/journal',
  });

  return (
    <div className="luxury-container py-10 lg:py-16">
      <Breadcrumbs items={[{ label: 'Interior Inspiration' }]} />
      <div className="mb-10 max-w-2xl">
        <p className="editorial-kicker">The Journal</p>
        <h1 className="mt-2 font-serif text-3xl text-charcoal sm:text-4xl">
          Interior Inspiration &amp; Material Studies
        </h1>
      </div>

      <div className="grid gap-8 md:grid-cols-2">
        {BLOG_ARTICLES.map((post) => (
          <Link
            key={post.id}
            to={`/journal/${post.slug}`}
            className="group border border-sand bg-white"
          >
            <SmartImage src={post.coverImage} alt={post.title} className="group-hover:scale-105" />
            <div className="p-6">
              <p className="text-[11px] uppercase tracking-[0.18em] text-walnut">
                {post.category} · {post.readTime} · {formatShortDate(post.publishedAt)}
              </p>
              <h2 className="mt-2 font-serif text-2xl text-charcoal group-hover:text-olive">
                {post.title}
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-charcoal/70">{post.excerpt}</p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}

export function BlogDetailsPage() {
  const { slug } = useParams();
  const catalog = useCatalog();
  const post = BLOG_ARTICLES.find((a) => a.slug === slug);

  usePageMeta({
    title: post ? post.title : 'Article',
    description: post?.excerpt ?? 'CASA LUXE editorial article.',
    canonicalPath: `/journal/${slug ?? ''}`,
  });

  if (!post) {
    return (
      <div className="luxury-container py-20 text-center">
        <h1 className="font-serif text-3xl">Article Not Found</h1>
        <Link to="/journal" className="btn-luxury-primary mt-6">
          Back to Journal
        </Link>
      </div>
    );
  }

  const featured = catalog.filter((p) => post.featuredProductIds.includes(p.id));

  return (
    <article className="luxury-container max-w-4xl py-10 lg:py-16">
      <Breadcrumbs items={[{ label: 'Journal', href: '/journal' }, { label: post.title }]} />
      <p className="editorial-kicker">
        {post.category} · {post.readTime}
      </p>
      <h1 className="mt-2 font-serif text-3xl leading-tight text-charcoal sm:text-5xl">
        {post.title}
      </h1>
      <p className="mt-3 text-xs text-charcoal/60">
        By {post.author} · Published {formatShortDate(post.publishedAt)}
      </p>

      <div className="mt-8 overflow-hidden border border-sand">
        <img src={post.coverImage} alt={post.title} className="aspect-[16/9] w-full object-cover" />
      </div>

      <div className="mt-8 space-y-5 text-base leading-relaxed text-charcoal/85">
        {post.content.map((para, idx) => (
          <p key={idx}>{para}</p>
        ))}
      </div>

      {featured.length > 0 && (
        <section className="mt-16 border-t border-sand pt-10">
          <h2 className="mb-6 font-serif text-2xl text-charcoal">Featured in This Essay</h2>
          <div className="grid gap-6 sm:grid-cols-3">
            {featured.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </section>
      )}

      <div className="mt-10">
        <Link
          to="/journal"
          className="inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.16em] text-charcoal/75 hover:text-olive"
        >
          <ArrowLeft className="h-3.5 w-3.5" /> Back to Journal
        </Link>
      </div>
    </article>
  );
}

export function FaqsPage() {
  usePageMeta({
    title: 'Frequently Asked Questions',
    description: 'Answers regarding CASA LUXE materials, delivery demonstrations, and customization.',
    canonicalPath: '/faqs',
  });

  return (
    <div className="luxury-container max-w-3xl py-10 lg:py-16">
      <Breadcrumbs items={[{ label: 'FAQs' }]} />
      <p className="editorial-kicker">Client Care</p>
      <h1 className="mt-2 font-serif text-3xl text-charcoal sm:text-4xl">
        Frequently Asked Questions
      </h1>

      <Accordion.Root
        type="single"
        collapsible
        defaultValue="faq-0"
        className="mt-8 divide-y divide-sand border-y border-sand bg-white px-6"
      >
        {FAQS.map((faq, idx) => (
          <Accordion.Item key={faq.question} value={`faq-${idx}`}>
            <Accordion.Header>
              <Accordion.Trigger className="flex w-full items-center justify-between py-5 text-left font-serif text-lg text-charcoal">
                <span>{faq.question}</span>
                <ChevronDown className="h-4 w-4 shrink-0 text-charcoal/60" />
              </Accordion.Trigger>
            </Accordion.Header>
            <Accordion.Content className="pb-5 text-sm leading-relaxed text-charcoal/75">
              {faq.answer}
            </Accordion.Content>
          </Accordion.Item>
        ))}
      </Accordion.Root>
    </div>
  );
}

function PolicyTemplate({
  title,
  path,
  sections,
}: {
  title: string;
  path: string;
  sections: PolicySection[];
}) {
  usePageMeta({
    title,
    description: `${title} — sample portfolio documentation for CASA LUXE.`,
    canonicalPath: path,
  });

  return (
    <div className="luxury-container max-w-3xl py-10 lg:py-16">
      <Breadcrumbs items={[{ label: title }]} />
      <p className="editorial-kicker">Sample Policy Documentation</p>
      <h1 className="mt-2 font-serif text-3xl text-charcoal sm:text-4xl">{title}</h1>

      <DemoNoticeBanner
        className="mt-6"
        message="This policy page is sample portfolio content for demonstration purposes and is not intended for commercial legal use without review."
      />

      <div className="mt-8 space-y-8 border border-sand bg-white p-6 sm:p-8">
        {sections.map((sec) => (
          <section key={sec.heading}>
            <h2 className="font-serif text-xl text-charcoal">{sec.heading}</h2>
            <div className="mt-2 space-y-2 text-sm leading-relaxed text-charcoal/75">
              {sec.body.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}

export const ShippingPolicyPage = () => (
  <PolicyTemplate title="Shipping Policy" path="/shipping-policy" sections={SHIPPING_POLICY} />
);
export const ReturnPolicyPage = () => (
  <PolicyTemplate
    title="Return and Refund Policy"
    path="/return-policy"
    sections={RETURN_POLICY}
  />
);
export const PrivacyPolicyPage = () => (
  <PolicyTemplate title="Privacy Policy" path="/privacy-policy" sections={PRIVACY_POLICY} />
);
export const TermsPage = () => (
  <PolicyTemplate title="Terms and Conditions" path="/terms" sections={TERMS_CONDITIONS} />
);

export function NotFoundPage() {
  usePageMeta({
    title: 'Page Not Found',
    description: 'The requested page could not be found on CASA LUXE.',
    canonicalPath: '/404',
    noIndex: true,
  });

  return (
    <div className="luxury-container py-24 text-center">
      <p className="editorial-kicker">404 · Page Not Found</p>
      <h1 className="mt-3 font-serif text-4xl text-charcoal sm:text-5xl">
        This Space Remains Unfurnished
      </h1>
      <p className="mx-auto mt-3 max-w-md text-sm text-charcoal/70">
        The page you are looking for may have moved or does not exist in our catalog.
      </p>
      <div className="mt-8 flex justify-center gap-4">
        <Link to="/" className="btn-luxury-primary">
          Return Home
        </Link>
        <Link to="/shop" className="btn-luxury-outline">
          Browse Shop
        </Link>
      </div>
    </div>
  );
}
