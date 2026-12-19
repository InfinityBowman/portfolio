import Phrases from '@/components/Phrases';
import ParticleText from '@/components/ParticleText';

export default function Hero() {
  return (
    <section
      id='hero'
      className='relative flex min-h-svh flex-col items-center justify-center gap-8'
    >
      <h1 className='sr-only'>Jacob Maynard's Portfolio Website</h1>
      <div className='animate-fade-in -mb-4 w-full max-w-2xl text-center [animation-delay:200ms] sm:mb-0 xl:max-w-4xl'>
        <ParticleText text='Jacob Maynard' colorScheme='dark' />
      </div>
      <div className='animate-fade-up opacity-0 [animation-delay:1200ms] [animation-fill-mode:forwards]'>
        <Phrases startDelay={1200} />
      </div>
    </section>
  );
}
