"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import type { CSSProperties, PointerEvent as ReactPointerEvent } from "react";
import type { Product } from "../server/catalog";

type Direction = "next" | "prev";
type Slide = {
  title: string;
  label: string;
  image: string;
  tone: string;
  ink: string;
  eyebrow: string;
  product: Product | null;
};
type WordLayout = { size: number; top: number; tracking: number };

function makeSlides(products: Product[]): Slide[] {
  return products
    .filter((product) => product.highlight && product.image)
    .map((product) => ({
      title: product.name,
      label: product.id,
      image: product.image!,
      tone: "#f7f6f2",
      ink: "#171717",
      eyebrow: product.collection
        ? `${product.collection.toLocaleUpperCase("pt-BR")} · OFIR`
        : "FEITO À MÃO · OFIR",
      product,
    }));
}

function priceLabel(price: number) {
  return price.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
}

function getWordLayout(
  word: string,
  context: CanvasRenderingContext2D,
  mobileWidth?: number,
): WordLayout {
  context.font = '400 100px "The Seasons", Georgia, serif';
  const metrics = context.measureText(word);
  const inkAt100 =
    metrics.actualBoundingBoxLeft + metrics.actualBoundingBoxRight ||
    metrics.width;
  let tracking = -0.035;
  let size = 445;
  const widthPerEm = inkAt100 / 100 + tracking * (word.length - 1);
  if (widthPerEm * size > 1330) size = 1330 / widthPerEm;
  if (mobileWidth) size = Math.min(size, mobileWidth / widthPerEm);
  return { size, tracking, top: 403.5 + (0.698 * size) / 2 - 0.85 * size };
}

export function OfirHomeHero({ products }: { products: Product[] }) {
  const slides = useMemo(() => makeSlides(products), [products]);
  const [active, setActive] = useState(0);
  const [transition, setTransition] = useState<{
    from: number;
    to: number;
    direction: Direction;
  } | null>(null);
  const [frameScale, setFrameScale] = useState(1);
  const [frameOffset, setFrameOffset] = useState(0);
  const [uiScale, setUiScale] = useState(1);
  const [mobileLayout, setMobileLayout] = useState(false);
  const [ready, setReady] = useState(false);
  const [opening, setOpening] = useState(false);
  const [autoplayActive, setAutoplayActive] = useState(true);
  const [wordLayouts, setWordLayouts] = useState<WordLayout[]>([]);
  const slideIndex = useRef(active);
  const transitioning = useRef(false);
  const pointerStart = useRef<{ x: number; y: number } | null>(null);

  const measureScene = useCallback(() => {
    const { innerWidth: width, innerHeight: height } = window;
    const mobile = width <= 820 || height > width;
    const scale = mobile
      ? Math.min(width / 640, Math.max(0.1, (height - 200) / 620))
      : Math.min(width / 1440, height / 900);
    setUiScale(
      Math.max(0.5, Math.min(Math.min(width / 1440, height / 900), 1.3)),
    );
    setFrameScale(scale);
    setFrameOffset(mobile ? 8 : 0);
    setMobileLayout(mobile);
    const context = document.createElement("canvas").getContext("2d");
    if (!context) return;
    const visibleWidth = mobile
      ? Math.min(1440, width / scale) * 0.92
      : undefined;
    setWordLayouts(
      slides.map((slide) => getWordLayout(slide.title, context, visibleWidth)),
    );
  }, [slides]);

  useEffect(() => {
    let cancelled = false;
    let revealed = false;
    let openingTimer = 0;
    const reveal = () => {
      if (cancelled || revealed) return;
      revealed = true;
      measureScene();
      setReady(true);
      setOpening(true);
      openingTimer = window.setTimeout(() => setOpening(false), 950);
    };
    measureScene();
    window.addEventListener("resize", measureScene);
    document.fonts.ready.then(reveal);
    const failsafe = window.setTimeout(reveal, 3000);
    return () => {
      cancelled = true;
      window.clearTimeout(failsafe);
      window.clearTimeout(openingTimer);
      window.removeEventListener("resize", measureScene);
    };
  }, [measureScene]);

  const goTo = useCallback(
    (target: number, direction?: Direction, userAction = true) => {
      if (userAction) setAutoplayActive(false);
      if (transitioning.current) return;
      const from = slideIndex.current;
      const to = (target + slides.length) % slides.length;
      if (to === from) return;
      slideIndex.current = to;
      setActive(to);
      if (!userAction && to === slides.length - 1) setAutoplayActive(false);
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      const travel = direction ?? (to > from ? "next" : "prev");
      transitioning.current = true;
      setTransition({ from, to, direction: travel });
      window.setTimeout(() => {
        setTransition(null);
        transitioning.current = false;
      }, 1400);
    },
    [slides.length],
  );

  const goToRef = useRef(goTo);
  goToRef.current = goTo;

  useEffect(() => {
    const timer = window.setInterval(() => {
      if (
        !autoplayActive ||
        document.visibilityState !== "visible" ||
        transitioning.current
      )
        return;
      if (slideIndex.current >= slides.length - 1) {
        setAutoplayActive(false);
        return;
      }
      goToRef.current(slideIndex.current + 1, "next", false);
    }, 2600);
    return () => window.clearInterval(timer);
  }, [autoplayActive, slides.length]);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement | null;
      if (
        target?.isContentEditable ||
        ["INPUT", "TEXTAREA", "SELECT"].includes(target?.tagName ?? "")
      )
        return;
      if (event.key === "ArrowLeft") {
        event.preventDefault();
        goToRef.current(slideIndex.current - 1, "prev");
      } else if (event.key === "ArrowRight") {
        event.preventDefault();
        goToRef.current(slideIndex.current + 1, "next");
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  function onPointerDown(event: ReactPointerEvent<HTMLElement>) {
    if ((event.target as HTMLElement).closest("button, a")) return;
    pointerStart.current = { x: event.clientX, y: event.clientY };
    try {
      event.currentTarget.setPointerCapture(event.pointerId);
    } catch {
      /* Pointer capture can be unavailable in embedded browsers. */
    }
  }

  function onPointerUp(event: ReactPointerEvent<HTMLElement>) {
    const start = pointerStart.current;
    pointerStart.current = null;
    if (!start) return;
    const dx = event.clientX - start.x;
    const dy = event.clientY - start.y;
    if (Math.abs(dx) <= 45 || Math.abs(dx) <= Math.abs(dy)) return;
    goToRef.current(
      slideIndex.current + (dx < 0 ? 1 : -1),
      dx < 0 ? "next" : "prev",
    );
  }

  const uiStyle = {
    "--nav-edge": `${50 * uiScale}px`,
    "--nav-top": `${26 * uiScale}px`,
    "--nav-height": `${50 * uiScale}px`,
    "--nav-center-y": `${51 * uiScale}px`,
    "--logo-size": `${51 * uiScale}px`,
    "--nav-font": `${21 * uiScale}px`,
    "--nav-gap": `${32 * uiScale}px`,
    "--nav-tab-pad": `${6 * uiScale}px`,
    "--account-gap": `${22 * uiScale}px`,
    "--shop-bottom": `${36 * uiScale}px`,
    "--shop-font": `${15 * uiScale}px`,
    "--shop-pad-y": `${10 * uiScale}px`,
    "--shop-pad-x": `${16 * uiScale}px`,
    "--arrow-edge": `${36 * uiScale}px`,
    "--arrow-bottom": `${30 * uiScale}px`,
    "--arrow-size": `${52 * uiScale}px`,
    "--arrow-icon": `${28 * uiScale}px`,
    "--ui-ink": slides[active].ink,
  } as CSSProperties;

  return (
    <section
      className="ofir-stage"
      aria-label="Produtos Ofir"
      onPointerDown={onPointerDown}
      onPointerUp={onPointerUp}
      onPointerCancel={() => {
        pointerStart.current = null;
      }}
    >
      <div className="sr-only" aria-live="polite" aria-atomic="true">
        {slides[active].title}
      </div>
      {slides.map((slide, index) => {
        const isFrom = transition?.from === index;
        const isTo = transition?.to === index;
        const visible = transition ? isFrom || isTo : active === index;
        const direction = transition?.direction;
        const slideClasses = ["ofir-slide"];
        if (isFrom) slideClasses.push(`ofir-slide--exiting-${direction}`);
        const frameClasses = ["ofir-frame"];
        if (isFrom) frameClasses.push(`ofir-frame--drifting-${direction}`);
        if (isTo) frameClasses.push(`ofir-frame--entering-${direction}`);
        if (opening && index === 0 && !transition)
          frameClasses.push("ofir-frame--opening");
        const word = wordLayouts[index] ?? {
          size: 400,
          top: 190,
          tracking: -0.035,
        };
        return (
          <div
            className={slideClasses.join(" ")}
            key={slide.label}
            style={{
              backgroundColor: slide.tone,
              color: slide.ink,
              visibility: visible ? "visible" : "hidden",
              zIndex: isFrom ? 2 : isTo ? 1 : active === index ? 2 : 0,
              animationDuration: "970ms",
            }}
            aria-hidden={!visible}
          >
            <div
              className={frameClasses.join(" ")}
              style={
                {
                  "--frame-scale": frameScale,
                  transform: `translate(-50%, -50%) scale(${frameScale})`,
                  top: `calc(50% + ${frameOffset}px)`,
                } as CSSProperties
              }
            >
              <div className="ofir-layer ofir-word-layer" aria-hidden="true">
                <div
                  className="ofir-word"
                  style={{
                    top: `${word.top}px`,
                    fontSize: `${word.size}px`,
                    letterSpacing: `${word.tracking}em`,
                  }}
                >
                  {slide.title}
                </div>
              </div>
              <div className="ofir-layer ofir-shadow-layer" aria-hidden="true">
                <span className="ofir-shadow" />
              </div>
              <div className="ofir-layer ofir-product-layer">
                <img
                  className="ofir-product-image"
                  src={slide.image}
                  alt={slide.title}
                />
              </div>
              <div className="ofir-layer ofir-orbit-layer" aria-hidden="true">
                <span className="ofir-orbit ofir-orbit--one" />
                <span className="ofir-orbit ofir-orbit--two" />
              </div>
              <div
                className="ofir-layer ofir-atmosphere-layer"
                aria-hidden="true"
              >
                <span className="ofir-glow" />
              </div>
              <div className="ofir-layer ofir-copy-layer">
                <span className="ofir-eyebrow">{slide.eyebrow}</span>
                <span className="ofir-price">
                  {slide.product
                    ? priceLabel(slide.product.price)
                    : "Pequenos hábitos, feitos à mão."}
                </span>
              </div>
            </div>
          </div>
        );
      })}

      <div
        className={`ofir-ui ${ready ? "is-ready" : ""} ${mobileLayout ? "is-mobile" : ""}`}
        style={uiStyle}
      >
        <button
          type="button"
          className="ofir-arrow ofir-arrow--prev ofir-reveal"
          aria-label="Produto anterior"
          onClick={() => goTo(active - 1, "prev")}
        >
          <svg viewBox="0 0 28 28" aria-hidden="true">
            <path d="M24 14H4M12 6l-8 8 8 8" />
          </svg>
        </button>
        <a
          className="ofir-shop ofir-reveal"
          href={
            slides[active].product
              ? `/velas/${slides[active].product.slug}`
              : "/loja"
          }
        >
          CONHEÇA A OFIR <span aria-hidden="true">↗</span>
        </a>
        <button
          type="button"
          className="ofir-arrow ofir-arrow--next ofir-reveal"
          aria-label="Próximo produto"
          onClick={() => goTo(active + 1, "next")}
        >
          <svg viewBox="0 0 28 28" aria-hidden="true">
            <path d="M4 14h20m-8-8 8 8-8 8" />
          </svg>
        </button>
      </div>
    </section>
  );
}
