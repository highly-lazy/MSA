import Icon from './Icon'

// Season's greetings strip above the header (Christmas season only).
export default function HolidayBanner() {
  return (
    <div className="xmas-only block bg-[var(--xmas-pine)] text-paper">
      <p className="wrap label flex min-h-9 items-center justify-center gap-3 py-2 text-center text-[0.7rem]">
        <Icon name="snow" size={14} className="flex-none text-signal" />
        <span>Season&rsquo;s greetings from the MSA crew — safe miles to every driver on the road this holiday season</span>
        <Icon name="snow" size={14} className="hidden flex-none text-signal sm:block" />
      </p>
    </div>
  )
}
