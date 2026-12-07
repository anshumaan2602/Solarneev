import { useEffect, useId, useRef, useState } from "react";
import review1 from "@/assets/review-1.jpg";
import review2 from "@/assets/review-2.jpg";
import review3 from "@/assets/review-3.jpg";
import review4 from "@/assets/review-4.jpg";
import review5 from "@/assets/review-5.jpg";
import review6 from "@/assets/review-6.jpg";
import { site } from "@/config/site";
import { shared } from "@/content";
import { fmt, fmtNum } from "@/lib/format";
import { useLang } from "../providers/LangProvider";
import { ArrowIcon, QuoteIcon } from "../ui/icons";
import ui from "../ui/section.module.css";
import s from "./Reviews.module.css";

/** Customer photos in src/assets, by the `photo` key in shared.reviews. Add one line per new customer. */
const REVIEW_PHOTOS: Record<string, { src: string; width: number; height: number }> = {
  "review-1": review1,
  "review-2": review2,
  "review-3": review3,
  "review-4": review4,
  "review-5": review5,
  "review-6": review6,
};

/** Customers with their photo, their words and their bill before and after, in a row that scrolls sideways. */
export function Reviews() {
  const { c } = useLang();
  const id = useId();
  const rowId = useId();
  const r = c.reviews;
  const rating = site.googleRating;
  const rowRef = useRef<HTMLDivElement>(null);
  // Whether the row is scrolled to its start or its end. Both at once means every card fits.
  const [ends, setEnds] = useState({ start: true, end: false });

  useEffect(() => {
    const row = rowRef.current;
    if (!row) return;
    let frame = 0;
    const measure = () => {
      frame = 0;
      const start = row.scrollLeft <= 1;
      const end = row.scrollLeft >= row.scrollWidth - row.clientWidth - 1;
      setEnds((was) => (was.start === start && was.end === end ? was : { start, end }));
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(measure);
    };
    measure();
    row.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      row.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      cancelAnimationFrame(frame);
    };
  }, []);

  /** Moves the row by the number of cards that fit in view. */
  const page = (dir: 1 | -1) => {
    const row = rowRef.current;
    const cards = row?.querySelectorAll("li");
    if (!row || !cards || cards.length < 2) return;
    const width = cards[0].getBoundingClientRect().width;
    const step = cards[1].offsetLeft - cards[0].offsetLeft;
    const inView = Math.max(1, 1 + Math.floor((row.clientWidth - width) / step));
    const smooth = !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    row.scrollBy({ left: dir * inView * step, behavior: smooth ? "smooth" : "auto" });
  };

  return (
    <section id="reviews" aria-labelledby={id} className={s.section}>
      <div className={ui.container}>
        <div className={s.top}>
          <div className={s.intro}>
            <h2 id={id} className={`${ui.h2} ${s.title}`}>{r.h2}</h2>
            <p className={s.lead}>{r.p}</p>
          </div>
          <div className={s.aside}>
            {rating && (
              <p className={s.rating}>
                <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M12 2.8l2.8 5.7 6.3.9-4.6 4.4 1.1 6.2L12 17l-5.6 3 1.1-6.2L2.9 9.4l6.3-.9z" fill="#E57A00" />
                </svg>
                <span>{fmt(r.rating, { stars: fmtNum(rating.stars, 1), n: fmtNum(rating.reviews) })}</span>
              </p>
            )}
            {!(ends.start && ends.end) && (
              <div className={s.nav}>
                {/* aria-disabled rather than disabled, so a button keeps focus when the row reaches its end. */}
                <button type="button" className={s.navButton} aria-label={r.prev} aria-controls={rowId} aria-disabled={ends.start} onClick={() => !ends.start && page(-1)}>
                  <span className={s.flip}>
                    <ArrowIcon size={20} />
                  </span>
                </button>
                <button type="button" className={s.navButton} aria-label={r.next} aria-controls={rowId} aria-disabled={ends.end} onClick={() => !ends.end && page(1)}>
                  <ArrowIcon size={20} />
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Focusable so the arrow keys scroll it. */}
        <div ref={rowRef} id={rowId} className={s.row} role="region" aria-label={r.list} tabIndex={0}>
          <ul className={s.track}>
            {r.quotes.map((q, i) => {
              const person = shared.reviews[i];
              const photo = REVIEW_PHOTOS[person.photo];
              return (
                <li key={i} className={s.card}>
                  {photo ? (
                    // eslint-disable-next-line @next/next/no-img-element -- static export: no image optimiser
                    <img src={photo.src} alt={r.alt.replace("{name}", person.name)} width={photo.width} height={photo.height} loading="lazy" className={s.photo} />
                  ) : (
                    <div className={s.photo} aria-hidden="true" />
                  )}
                  <div className={s.body}>
                    {q.quote && (
                      <blockquote className={s.quote}>
                        <QuoteIcon size={26} fill="#E57A00" />
                        <p className={s.text}>{q.quote}</p>
                      </blockquote>
                    )}
                    <div className={q.quote ? s.foot : `${s.foot} ${s.footOnly}`}>
                      <div className={s.who}>
                        <span className={s.name}>{person.name}</span>
                        <span className={s.meta}>{q.meta}</span>
                      </div>
                      <div className={s.bills}>
                        <div className={s.bill}>
                          <span className={s.billLabel}>{r.before}</span>
                          <span className={s.amount}>{person.before}</span>
                        </div>
                        <ArrowIcon size={16} stroke="#6B6156" />
                        <div className={s.bill}>
                          <span className={s.billLabel}>{r.after}</span>
                          <span className={`${s.amount} ${s.after}`}>{person.after}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}
