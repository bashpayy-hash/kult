import Link from "next/link";
import { HORIZON, MARK, MARK_LINE } from "@/lib/brandMarks";

/**
 * The бөлек mark «Сынық» (28 Nov 2026, owner: «используй 9 как основной, 3 и
 * 10 по ситуации иногда»): the letter «б» made of one ram's horn — the bowl
 * is the horn's coil, the flag its tip — cut out of a square, and the tip
 * that leaves the square is snapped off: a separate piece, «бөлек». The
 * horn is the қошқар мүйіз of the heroine's earring.
 *
 * Replaced the 12 Nov disc cut in two («не запоминается он»). One flat
 * colour (currentColor); the letter is a hole, so it shows the ground.
 * `size` is the height; the mark is a little narrower than tall.
 * Two paths: `.mark-tip` moves on its own (globals.css).
 */
export function Mark({ size = 26, className }: { size?: number; className?: string }) {
  return (
    <svg viewBox={MARK.viewBox} height={size} width={Math.round(size * 0.903)} className={className} aria-hidden="true" fill="currentColor">
      <path className="mark-tile" fillRule="evenodd" d={MARK.tile} />
      <path className="mark-tip" d={MARK.tip} />
    </svg>
  );
}

/** «Ауысу», for cream paper: the tip leaves the square unbroken and turns from a cut into a line. */
export function MarkLine({ size = 40, className }: { size?: number; className?: string }) {
  return (
    <svg viewBox={MARK_LINE.viewBox} height={size} width={Math.round(size * 0.906)} className={className} aria-hidden="true" fill="currentColor">
      <path fillRule="evenodd" d={MARK_LINE.d} />
    </svg>
  );
}

/** «Көкжиек»: the bare horn, its tip run out into a horizon line — a lead-in to a line of text. */
export function Horizon({ size = 22, className }: { size?: number; className?: string }) {
  return (
    <svg viewBox={HORIZON.viewBox} height={size} width={Math.round(size * 2.571)} className={className} aria-hidden="true" fill="currentColor">
      <path fillRule="evenodd" d={HORIZON.d} />
    </svg>
  );
}

/** Mark + lowercase wordmark, like the owner's «iitaly» logo. */
export function Logo({ href = "/", suffix }: { href?: string; suffix?: string }) {
  return (
    <Link href={href} className="logo inline-flex min-h-11 items-center gap-2 text-ink" aria-label="Бөлек">
      <Mark size={24} className="logo-mark" />
      <span className="text-[24px] font-bold leading-none tracking-[-0.045em]">бөлек</span>
      {suffix ? <span className="label ml-1.5">{suffix}</span> : null}
    </Link>
  );
}
