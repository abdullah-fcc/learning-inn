/* Palette: the six card faces and nothing else.
 *
 *   brick #F4511E · lav #8E7BE8 · teal #16AFBA · grass #55AF48
 *   navy  #263270 · sun #FFCF54 · cream #FFF8E8 · white
 *
 * The cap is a grass board on a teal lip in both mascots; it was teal on
 * lavender until the purple was dropped.
 *
 * The scene used to carry four colours that were in no token — #FF7A59 (a
 * washed-out coral on the sun, the house, the kite and the tassel), #C9BCF5
 * (a pale lavender on the back hills), #0E8A93 (the cap band) and #10163F
 * (the pupils). Beside the brick card that sits in front of the illustration
 * they read as a second, duller palette. Anything added here takes one of the
 * values above.
 */
/**
 * Hero illustration — the "wedge" scene from `Learning Inn Hero Illustration.html`.
 *
 * That file is a compressed artifact bundle holding three scenes; this is the
 * one whose composition matches the Maxima reference — pale framing hills
 * forming the downward wedge, the mascot centred, clouds either side.
 * The other two are kept in the notes.
 *
 * Ids are preserved: the motion in `globals.css` targets them by name.
 */
export function HeroScene({ className = '' }: { className?: string }) {
  return (
      <svg
            id="hero-svg"
            className={className}
            viewBox="0 90 1440 720" preserveAspectRatio="xMidYMid slice" role="img" aria-label="A friendly navy mascot in a graduation cap waves and flies a kite beside a little house, with a big scalloped sun and clouds, framed by pale hills on both sides">

      <g id="sky"><rect x="-120" y="-120" width="1680" height="1050" fill="#FFCF54" /></g>

      <g id="scene-back" transform="translate(720 700) scale(0.72) translate(-720 -700)">

      <g id="sun" fill="#F4511E">
      <circle cx="1210" cy="540" r="205" />
      <circle cx="1415" cy="540" r="38" /><circle cx="1399" cy="618" r="38" /><circle cx="1355" cy="685" r="38" /><circle cx="1288" cy="729" r="38" /><circle cx="1210" cy="745" r="38" /><circle cx="1132" cy="729" r="38" /><circle cx="1065" cy="685" r="38" /><circle cx="1021" cy="618" r="38" /><circle cx="1005" cy="540" r="38" /><circle cx="1021" cy="462" r="38" /><circle cx="1065" cy="395" r="38" /><circle cx="1132" cy="351" r="38" /><circle cx="1210" cy="335" r="38" /><circle cx="1288" cy="351" r="38" /><circle cx="1355" cy="395" r="38" /><circle cx="1399" cy="462" r="38" />
      </g>

      <g id="birds" fill="none" stroke="#263270" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round">
      <path d="M930 190 q20 -20 40 0 q20 -20 40 0" />
      <path d="M1010 140 q14 -14 28 0 q14 -14 28 0" />
      </g>

      <g id="kite">
      <path id="kite-string" d="M1112 494 C1140 430 1165 380 1180 320" fill="none" stroke="#263270" strokeWidth="4" strokeLinecap="round" />
      <path id="kite-tail" d="M1180 320 q30 40 0 80 q-30 40 6 80" fill="none" stroke="#263270" strokeWidth="4" strokeLinecap="round" />
      <g id="kite-bows" fill="#8E7BE8">
      <polygon points="1168,350 1196,362 1168,374" />
      <polygon points="1196,430 1168,442 1196,454" />
      </g>
      <g id="kite-body">
      <polygon points="1180,80 1250,190 1180,320" fill="#16AFBA" />
      <polygon points="1180,80 1110,190 1180,320" fill="#F4511E" />
      </g>
      </g>

      <g id="hills-back"><path d="M-60 640 C260 520 620 520 900 640 C1100 720 1300 640 1500 620 V900 H-60 Z" fill="#8E7BE8" /></g>

      <g id="inn">
      <rect id="inn-body" x="230" y="420" width="240" height="300" fill="#F4511E" />
      <path id="inn-roof" d="M230 425 A120 120 0 0 1 470 425 Z" fill="#16AFBA" />
      <circle id="inn-window" cx="350" cy="370" r="24" fill="#FFCF54" />
      <path id="inn-door" d="M310 680 V600 A40 40 0 0 1 390 600 V680 Z" fill="#263270" />
      </g>

      <g id="hills-mid"><path d="M-60 690 C160 620 420 640 600 760 L600 900 H-60 Z" fill="#55AF48" /></g>

      <g id="mascot">
      <g id="mascot-arm-left">
      <path d="M560 620 C490 570 470 500 480 440" fill="none" stroke="#263270" strokeWidth="44" strokeLinecap="round" />
      <circle cx="480" cy="430" r="30" fill="#263270" />
      </g>
      <g id="mascot-arm-right">
      <path d="M1020 640 C1060 600 1090 560 1108 506" fill="none" stroke="#263270" strokeWidth="44" strokeLinecap="round" />
      <circle cx="1110" cy="498" r="30" fill="#263270" />
      </g>
      <path id="mascot-body" d="M520 900 C520 560 610 270 790 270 C970 270 1060 560 1060 900 Z" fill="#263270" />
      <g id="mascot-cap" transform="rotate(-10 790 262)">
      {/* Grass board, teal lip — matching the hero mascot on the programme
          pages. The lavender band is gone. */}
      <rect x="752" y="258" width="76" height="28" rx="5" fill="#16AFBA" />
      <polygon points="712,258 790,228 868,258 790,288" fill="#55AF48" />
      <path d="M790 258 L852 272 L852 318" fill="none" stroke="#F4511E" strokeWidth="6" strokeLinecap="round" />
      <circle cx="852" cy="322" r="9" fill="#F4511E" />
      </g>
      <g id="mascot-eyes">
      <circle cx="735" cy="430" r="34" fill="#FFF8E8" />
      <circle cx="845" cy="430" r="34" fill="#FFF8E8" />
      <circle id="pupil-l" cx="746" cy="424" r="15" fill="#263270" />
      <circle id="pupil-r" cx="856" cy="424" r="15" fill="#263270" />
      </g>
      <path id="mascot-smile" d="M752 492 Q790 530 828 492" fill="none" stroke="#FFF8E8" strokeWidth="10" strokeLinecap="round" />
      </g>

      <g id="hills-front">
      <path d="M560 900 C760 770 1100 740 1500 790 V900 Z" fill="#FFF8E8" />
      </g>

      </g>

      <g id="frame">
      {/* The frame wedges and the front hill are the SAME cream as the page
          behind the illustration (--color-mx-cream, #FFF8E8), and they have to
          stay that way. They used to be #FDF0CE and #FFF6E2 — two creams a
          shade darker than the section they sit in — so where the artwork
          ended there was a visible step across the bottom of the hero, and the
          wedge read as a panel laid over the page rather than as the page
          showing through. Three near-identical creams in one view is a
          mismatch every time; there is one. */}
      <polygon id="frame-left" points="-400,250 -80,250 720,780 720,1010 -400,1010" fill="#FFF8E8" />
      <polygon id="frame-right" points="1840,250 1520,250 720,780 720,1010 1840,1010" fill="#FFF8E8" />
      </g>

      <g id="scene-clouds" transform="translate(720 700) scale(0.72) translate(-720 -700)">
      <g id="cloud-1" fill="#FFFFFF">
      <rect x="-60" y="430" width="340" height="80" rx="40" />
      <circle cx="60" cy="430" r="60" />
      <circle cx="170" cy="410" r="74" />
      </g>

      <g id="cloud-2" fill="#FFFFFF">
      <rect x="1150" y="520" width="360" height="90" rx="45" />
      <circle cx="1230" cy="515" r="62" />
      <circle cx="1340" cy="495" r="80" />
      <circle cx="1440" cy="515" r="55" />
      </g>
      </g>

      </svg>
  );
}
