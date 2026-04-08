/**
 * Bento / glass / soft-3D “premium” surfaces — neumorphic lift, gradients, light streaks.
 * Variants cycle across lists; pair with bento column spans in parents.
 */
export const PREMIUM_VARIANTS = ['frost', 'sunset', 'ocean', 'mist'];

const shell = {
  frost:
    'relative overflow-hidden rounded-[2rem] border border-white/80 bg-gradient-to-b from-white to-stone-50/95 p-7 shadow-[0_24px_48px_rgba(15,23,42,0.08),0_8px_16px_rgba(15,23,42,0.04),inset_0_1px_0_rgba(255,255,255,0.9)] backdrop-blur-md dark:border-white/10 dark:from-zinc-900/95 dark:to-zinc-950 dark:shadow-[0_24px_48px_rgba(0,0,0,0.35)] sm:p-8',
  sunset:
    'relative overflow-hidden rounded-[2rem] border border-orange-200/40 bg-gradient-to-b from-[#FFC371] via-[#FFB347] to-[#FF9D42] p-7 shadow-[0_28px_56px_rgba(255,157,66,0.35),0_12px_24px_rgba(251,146,60,0.2)] sm:p-8',
  ocean:
    'relative overflow-hidden rounded-[2rem] border border-emerald-400/30 bg-gradient-to-br from-[#004D40] via-[#00695C] to-[#00897B] p-7 text-white shadow-[0_32px_64px_rgba(0,77,64,0.45),0_12px_28px_rgba(0,137,123,0.25)] sm:p-8',
  mist:
    'relative overflow-hidden rounded-[2rem] border border-stone-200/90 bg-gradient-to-b from-stone-50 to-stone-100/95 p-7 shadow-[0_20px_44px_rgba(28,25,23,0.07),inset_0_1px_0_rgba(255,255,255,0.85)] backdrop-blur-sm dark:border-zinc-700/50 dark:from-zinc-900/92 dark:to-zinc-950 sm:p-8',
};

/** Decorative light streak (reference: diagonal glow on green card) */
function CardStreak({ variant }) {
  if (variant === 'ocean') {
    return (
      <>
        <div
          aria-hidden
          className="pointer-events-none absolute -right-8 top-0 h-[140%] w-[55%] rotate-[18deg] bg-gradient-to-b from-white/25 via-transparent to-transparent blur-2xl"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute bottom-0 left-0 h-32 w-[80%] bg-gradient-to-tr from-emerald-400/20 to-transparent blur-xl"
        />
      </>
    );
  }
  if (variant === 'sunset') {
    return (
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_80%_50%_at_50%_-20%,rgba(255,255,255,0.45),transparent)]"
      />
    );
  }
  if (variant === 'frost') {
    return (
      <div
        aria-hidden
        className="pointer-events-none absolute -right-12 -top-12 h-40 w-40 rounded-full bg-brand/5 blur-3xl dark:bg-white/5"
      />
    );
  }
  return (
    <div
      aria-hidden
      className="pointer-events-none absolute right-0 top-0 h-24 w-24 rounded-full bg-stone-200/50 blur-2xl dark:bg-zinc-700/30"
    />
  );
}

export function premiumVariantForIndex(i) {
  return PREMIUM_VARIANTS[((i % PREMIUM_VARIANTS.length) + PREMIUM_VARIANTS.length) % PREMIUM_VARIANTS.length];
}

export function PremiumCard({ variant = 'frost', className = '', children }) {
  const v = shell[variant] || shell.frost;
  return (
    <div className={`${v} ${className}`.trim()}>
      <CardStreak variant={variant} />
      <div className="relative z-[1]">{children}</div>
    </div>
  );
}

export function premiumTextTitle(variant) {
  if (variant === 'ocean') return 'font-display text-lg font-bold tracking-tight text-white sm:text-xl';
  if (variant === 'sunset') return 'font-display text-lg font-bold tracking-tight text-stone-900 sm:text-xl';
  return 'font-display text-lg font-bold tracking-tight text-zinc-900 dark:text-zinc-50 sm:text-xl';
}

export function premiumTextBody(variant) {
  if (variant === 'ocean') return 'text-sm leading-relaxed text-white/90';
  if (variant === 'sunset') return 'text-sm leading-relaxed text-stone-800/95';
  return 'text-sm leading-relaxed text-zinc-600 dark:text-zinc-400';
}

export function premiumPill(variant) {
  if (variant === 'ocean')
    return 'rounded-full bg-white/20 px-3 py-1.5 text-xs font-semibold text-white shadow-inner shadow-white/10 ring-1 ring-white/25';
  if (variant === 'sunset')
    return 'rounded-full bg-white/35 px-3 py-1.5 text-xs font-semibold text-stone-900 shadow-sm ring-1 ring-white/40';
  return 'rounded-full bg-brand/12 px-3 py-1.5 text-xs font-semibold text-brand ring-1 ring-brand/15 dark:bg-brand/20 dark:text-brand';
}
