// Christmas season window: Dec 1 – Jan 6 in the visitor's local time.
// NEXT_PUBLIC_SEASON=christmas forces it on, =off forces it off.
export const SEASON_OVERRIDE = process.env.NEXT_PUBLIC_SEASON || ''

// Runs inline in <head> before paint, so there is no flash of the wrong theme.
export const seasonScript = `(function(){var o=${JSON.stringify(SEASON_OVERRIDE)};var d=new Date(),m=d.getMonth(),day=d.getDate();var on=o==='christmas'||(o!=='off'&&(m===11||(m===0&&day<=6)));if(on)document.documentElement.classList.add('xmas')})()`
