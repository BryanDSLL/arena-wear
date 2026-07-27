import { useRef, useLayoutEffect } from 'react';
import { ArrowRight } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import styles from './Hero.module.css';

gsap.registerPlugin(ScrollTrigger);

export const Hero = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const titleOutlineRef = useRef<HTMLSpanElement>(null);
  const titleFilledRef = useRef<HTMLSpanElement>(null);
  const subtitleRef = useRef<HTMLParagraphElement>(null);
  const ctaRef = useRef<HTMLButtonElement>(null);
  const overlayRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: 1,
          pin: true,
          anticipatePin: 1,
        },
      });

      tl.fromTo(
        overlayRef.current,
        { opacity: 0.15 },
        { opacity: 1, duration: 0.4 }
      );

      tl.fromTo(
        titleOutlineRef.current,
        { y: 80, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.3 },
        0.15
      );

      tl.fromTo(
        titleFilledRef.current,
        { y: 80, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.3 },
        0.25
      );

      tl.fromTo(
        subtitleRef.current,
        { y: 40, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.3 },
        0.4
      );

      tl.fromTo(
        ctaRef.current,
        { y: 30, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.25 },
        0.55
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className={styles.hero}>
      <div className={styles.background}>
        <div ref={overlayRef} className={styles.overlay} />
      </div>

      <div ref={contentRef} className={styles.content}>
        <h1 className={styles.title}>
          <span ref={titleOutlineRef} className={styles.titleOutline}>ASSUMA</span>
          <br />
          <span ref={titleFilledRef} className={styles.titleFilled}>O CONTROLE.</span>
        </h1>
        <p ref={subtitleRef} className={styles.subtitle}>
          Modo stealth ativado. Conforto oversized para o ambiente urbano.
        </p>
        <button ref={ctaRef} className={styles.cta}>
          <span>Ver Coleção</span>
          <ArrowRight size={20} className={styles.ctaIcon} />
        </button>
      </div>
    </section>
  );
};
