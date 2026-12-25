import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Calendar, CheckCircle2 } from 'lucide-react';
import { Breadcrumbs } from '@/components/common/Breadcrumbs';
import { DemoNoticeBanner } from '@/components/common/DemoNoticeBanner';
import { isSupabaseConfigured, supabase } from '@/lib/supabase';
import { usePageMeta } from '@/utils/seo';

const consultationSchema = z.object({
  name: z.string().min(2, 'Please enter your name.'),
  email: z.string().email('Please enter a valid email address.'),
  phone: z.string().regex(/^[+\d\s-]{10,15}$/, 'Please enter a valid phone number.'),
  roomType: z.enum([
    'Living Room',
    'Bedroom',
    'Dining Room',
    'Home Office',
    'Outdoor Spaces',
    'Entryway',
  ]),
  preferredStyle: z.enum([
    'Modern',
    'Minimalist',
    'Scandinavian',
    'Japandi',
    'Contemporary',
    'Classic',
    'Bohemian',
  ]),
  budgetRange: z.string().min(1, 'Select a budget range.'),
  preferredDate: z.string().min(1, 'Choose a preferred date.'),
  requirements: z.string().min(15, 'Share at least a brief note about your space and requirements.'),
});

type ConsultationValues = z.infer<typeof consultationSchema>;

export function ConsultationPage() {
  usePageMeta({
    title: 'Interior Design Consultation',
    description:
      'Schedule a complimentary interior styling consultation with CASA LUXE design specialists.',
    canonicalPath: '/consultation',
  });

  const [submittedRef, setSubmittedRef] = useState<string | null>(null);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ConsultationValues>({
    resolver: zodResolver(consultationSchema),
    defaultValues: {
      roomType: 'Living Room',
      preferredStyle: 'Japandi',
      budgetRange: '₹1,50,000 – ₹3,50,000',
    },
  });

  const onSubmit = async (values: ConsultationValues) => {
    setSubmitError(null);
    if (isSupabaseConfigured && supabase) {
      const { error } = await supabase.from('consultation_requests').insert({
        name: values.name,
        email: values.email,
        phone: values.phone,
        room_type: values.roomType,
        preferred_style: values.preferredStyle,
        budget_range: values.budgetRange,
        preferred_date: values.preferredDate,
        requirements: values.requirements,
      });
      if (error) {
        setSubmitError(error.message);
        return;
      }
      setSubmittedRef(`CON-${Date.now().toString().slice(-6)}`);
      reset();
      return;
    }

    // Demonstration mode: do NOT persist personal contact details to LocalStorage
    setSubmittedRef(`DEMO-CON-${Math.floor(1000 + Math.random() * 9000)}`);
    reset();
  };

  return (
    <div className="luxury-container py-10 lg:py-14">
      <Breadcrumbs items={[{ label: 'Interior Consultation' }]} />

      <div className="grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <p className="editorial-kicker">Private Design Advisory</p>
          <h1 className="mt-2 font-serif text-3xl text-charcoal sm:text-4xl">
            Book an Interior Consultation
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-charcoal/75">
            Collaborate with our design stylists on room layouts, custom upholstery pairings,
            lighting plans, and material palettes tailored to your residence.
          </p>

          <img
            src="/images/atelier-craft.webp"
            alt="CASA LUXE design consultation material samples"
            className="mt-6 aspect-[4/3] w-full border border-sand object-cover"
          />

          <DemoNoticeBanner
            className="mt-6"
            message={
              isSupabaseConfigured
                ? 'Supabase is configured — consultation submissions persist securely in PostgreSQL.'
                : 'No backend is configured: this form runs as a validated demonstration and does not store personal contact information locally.'
            }
          />
        </div>

        <div className="border border-sand bg-white p-6 sm:p-10 lg:col-span-7">
          {submittedRef ? (
            <div className="py-10 text-center">
              <CheckCircle2 className="mx-auto h-10 w-10 text-olive" aria-hidden="true" />
              <h2 className="mt-4 font-serif text-2xl text-charcoal">
                Consultation Request Received
              </h2>
              <p className="mx-auto mt-2 max-w-md text-xs leading-relaxed text-charcoal/70">
                Reference ID: <strong>{submittedRef}</strong>.{' '}
                {isSupabaseConfigured
                  ? 'Your request has been saved to the studio schedule.'
                  : 'Demonstration confirmation only — no personal details were stored.'}
              </p>
              <button
                type="button"
                onClick={() => setSubmittedRef(null)}
                className="btn-luxury-outline mt-6"
              >
                Submit Another Inquiry
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-5">
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="sm:col-span-2">
                  <label htmlFor="con-name" className="mb-1.5 block text-xs font-medium">
                    Full Name
                  </label>
                  <input
                    id="con-name"
                    type="text"
                    {...register('name')}
                    placeholder="Your name"
                    className="w-full border border-sand px-3.5 py-2.5 text-sm focus:border-olive focus:outline-none"
                  />
                  {errors.name && (
                    <p className="mt-1 text-xs text-destructive">{errors.name.message}</p>
                  )}
                </div>

                <div>
                  <label htmlFor="con-email" className="mb-1.5 block text-xs font-medium">
                    Email Address
                  </label>
                  <input
                    id="con-email"
                    type="email"
                    {...register('email')}
                    placeholder="you@example.com"
                    className="w-full border border-sand px-3.5 py-2.5 text-sm focus:border-olive focus:outline-none"
                  />
                  {errors.email && (
                    <p className="mt-1 text-xs text-destructive">{errors.email.message}</p>
                  )}
                </div>

                <div>
                  <label htmlFor="con-phone" className="mb-1.5 block text-xs font-medium">
                    Phone Number
                  </label>
                  <input
                    id="con-phone"
                    type="tel"
                    {...register('phone')}
                    placeholder="+91 98000 00000"
                    className="w-full border border-sand px-3.5 py-2.5 text-sm focus:border-olive focus:outline-none"
                  />
                  {errors.phone && (
                    <p className="mt-1 text-xs text-destructive">{errors.phone.message}</p>
                  )}
                </div>

                <div>
                  <label htmlFor="con-room" className="mb-1.5 block text-xs font-medium">
                    Room Type
                  </label>
                  <select
                    id="con-room"
                    {...register('roomType')}
                    className="w-full border border-sand bg-white px-3.5 py-2.5 text-sm focus:border-olive focus:outline-none"
                  >
                    <option value="Living Room">Living Room</option>
                    <option value="Bedroom">Bedroom</option>
                    <option value="Dining Room">Dining Room</option>
                    <option value="Home Office">Home Office</option>
                    <option value="Outdoor Spaces">Outdoor Spaces</option>
                    <option value="Entryway">Entryway</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="con-style" className="mb-1.5 block text-xs font-medium">
                    Preferred Style
                  </label>
                  <select
                    id="con-style"
                    {...register('preferredStyle')}
                    className="w-full border border-sand bg-white px-3.5 py-2.5 text-sm focus:border-olive focus:outline-none"
                  >
                    <option value="Japandi">Japandi</option>
                    <option value="Scandinavian">Scandinavian</option>
                    <option value="Modern">Modern</option>
                    <option value="Minimalist">Minimalist</option>
                    <option value="Contemporary">Contemporary</option>
                    <option value="Classic">Classic</option>
                    <option value="Bohemian">Bohemian</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="con-budget" className="mb-1.5 block text-xs font-medium">
                    Estimated Budget Range
                  </label>
                  <select
                    id="con-budget"
                    {...register('budgetRange')}
                    className="w-full border border-sand bg-white px-3.5 py-2.5 text-sm focus:border-olive focus:outline-none"
                  >
                    <option value="Under ₹1,50,000">Under ₹1,50,000</option>
                    <option value="₹1,50,000 – ₹3,50,000">₹1,50,000 – ₹3,50,000</option>
                    <option value="₹3,50,000 – ₹7,50,000">₹3,50,000 – ₹7,50,000</option>
                    <option value="₹7,50,000+">₹7,50,000+</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="con-date" className="mb-1.5 block text-xs font-medium">
                    Preferred Date
                  </label>
                  <input
                    id="con-date"
                    type="date"
                    {...register('preferredDate')}
                    className="w-full border border-sand px-3.5 py-2.5 text-sm focus:border-olive focus:outline-none"
                  />
                  {errors.preferredDate && (
                    <p className="mt-1 text-xs text-destructive">{errors.preferredDate.message}</p>
                  )}
                </div>

                <div className="sm:col-span-2">
                  <label htmlFor="con-req" className="mb-1.5 block text-xs font-medium">
                    Project Requirements &amp; Room Notes
                  </label>
                  <textarea
                    id="con-req"
                    rows={4}
                    {...register('requirements')}
                    placeholder="Share room dimensions, natural light direction, or pieces you already own..."
                    className="w-full border border-sand px-3.5 py-2.5 text-sm focus:border-olive focus:outline-none"
                  />
                  {errors.requirements && (
                    <p className="mt-1 text-xs text-destructive">{errors.requirements.message}</p>
                  )}
                </div>
              </div>

              {submitError && <p className="text-xs text-destructive">{submitError}</p>}

              <button type="submit" disabled={isSubmitting} className="btn-luxury-primary w-full">
                <Calendar className="h-4 w-4" aria-hidden="true" />
                Request Consultation (Demo)
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
