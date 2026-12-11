/**
 * The waving mascot, for a page hero.
 *
 * Same character as the home page's HeroScene, drawn larger and from the
 * front so it can peek out from behind the cloud edge at the bottom of a
 * hero. Taken from the client's reference file (Learning Inn · Aitchison
 * Hero.html), with two changes:
 *
 *  · Colours are this site's. The reference used #0E8A93, #FF7A59 and
 *    #FFF8EA, none of which are tokens; see the palette note in HeroScene.
 *    The one exception is the open mouth, below. The reference's cheeks are
 *    gone too — the home page mascot has none, and this is the same
 *    character.
 *  · The motion is CSS, not GSAP. The reference loads GSAP and ScrollTrigger
 *    from a CDN; this project has no dependencies past react/react-dom and
 *    globals.css already carries the home hero's loops rewritten as
 *    keyframes. The classes here hook into that block — a pop-up on arrival,
 *    then breathing, a wave, a cap hop and a blink.
 *
 * Decorative: aria-hidden, and the hero's real heading carries the meaning.
 */
export function Mascot({ className = '' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 460 660"
      className={`mx-mascot ${className}`}
      aria-hidden="true"
      focusable="false"
    >
      <g className="mx-mascot-breathe">
        {/* The waving arm. Drawn before the body so the shoulder end tucks
            behind it and the joint never shows as the arm swings. */}
        <g className="mx-mascot-arm">
          <path
            d="M322 350 C362 310 374 262 362 214"
            fill="none"
            stroke="#263270"
            strokeWidth="38"
            strokeLinecap="round"
          />
          <circle cx="362" cy="200" r="27" fill="#263270" />
        </g>

        {/* The body runs to y=660, not 540. The drawing ends at 540, but the
            cloud edge it stands in is not a straight line — its valleys fall
            about 87px below its crests — so a body that stopped where the
            artwork does showed its own cut-off bottom edge through every
            valley, and the mascot read as a sticker floating on the clouds
            rather than standing in them. The extra 120 units are never seen;
            they are always behind the weather. */}
        <path d="M14 660 C14 340 78 150 190 150 C302 150 362 340 362 660 Z" fill="#263270" />

        <g className="mx-mascot-cap" transform="rotate(-8 200 140)">
          {/* One colour, the original teal. The band keeps its own element so
              the lip can come back, but it is the same fill as the board, so
              the cap reads as a single flat shape. */}
          <rect x="158" y="140" width="76" height="28" rx="4" fill="#16AFBA" />
          <polygon points="118,140 196,112 274,140 196,168" fill="#16AFBA" />
          <path
            d="M196 140 L256 153 L256 194"
            fill="none"
            stroke="#F4511E"
            strokeWidth="5"
            strokeLinecap="round"
          />
          <circle cx="256" cy="199" r="9" fill="#F4511E" />
        </g>

        <g className="mx-mascot-eyes">
          <circle cx="148" cy="284" r="32" fill="#FFF8E8" />
          <circle cx="240" cy="284" r="32" fill="#FFF8E8" />
          <circle cx="160" cy="279" r="14" fill="#263270" />
          <circle cx="252" cy="279" r="14" fill="#263270" />
          <circle cx="165" cy="273" r="4.5" fill="#FFF8E8" />
          <circle cx="257" cy="273" r="4.5" fill="#FFF8E8" />
        </g>

        {/* The one colour here that is not a card face. An open mouth sits
            directly on the navy body, so it has to be DARKER than navy to
            read at all, and the palette has no darker navy — #263270 on
            #263270 is an invisible mouth. */}
        <path d="M154 328 Q194 402 234 328 Z" fill="#10163F" />
        <ellipse cx="194" cy="352" rx="17" ry="8" fill="#F4511E" />
      </g>
    </svg>
  );
}
