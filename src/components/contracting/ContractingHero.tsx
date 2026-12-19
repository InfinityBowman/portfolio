import { useLenis } from 'lenis/react';
import ParticleText from '@/components/ParticleText';

export default function ContractingHero() {
  const lenis = useLenis();

  const scrollToContact = (e: React.MouseEvent) => {
    e.preventDefault();
    window.plausible('CTA Click');
    const el = document.getElementById('contact');
    if (el) {
      if (lenis) lenis.scrollTo(el);
      else el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      id='hero'
      className='relative flex min-h-[85vh] flex-col items-center justify-center gap-6 text-center'
    >
      <h1 className='sr-only'>Jacob Maynard - Web Development and AI Solutions</h1>

      <div className='animate-fade-in -mb-2 w-full max-w-2xl [animation-delay:200ms] sm:mb-0 xl:max-w-4xl'>
        <ParticleText text='Jacob Maynard' />
      </div>

      <p className='text-muted-foreground animate-fade-up max-w-2xl text-lg opacity-0 [animation-delay:1000ms] [animation-fill-mode:forwards] sm:text-xl'>
        I turn your ideas into software that works.
      </p>

      <button
        className='bg-ring hover:shadow-glow animate-fade-up mt-2 rounded-lg px-8 py-3 font-medium text-white opacity-0 transition-all duration-200 [animation-delay:1300ms] [animation-fill-mode:forwards] hover:brightness-110'
        onClick={scrollToContact}
      >
        Let's Talk
      </button>
    </section>
  );
}
