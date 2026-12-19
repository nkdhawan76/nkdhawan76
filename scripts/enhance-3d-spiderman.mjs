import fs from 'node:fs';
import path from 'node:path';

const targetFile = path.resolve('profile-3d-contrib/profile-season-animate.svg');
if (!fs.existsSync(targetFile)) {
  console.error('Target SVG not found:', targetFile);
  process.exit(1);
}

let svg = fs.readFileSync(targetFile, 'utf8');

// Remove previous injection if re-running
svg = svg.replace(/<g id="spiderman-swing">[\s\S]*?<\/g><!-- \/spiderman-swing -->/g, '');

// Smooth curved pendulum swing arcs across the 3D isometric skyline
const SWING_PATH =
  'M 140 135 Q 240 230 340 195 Q 460 305 570 275 Q 700 390 820 365 Q 940 480 1055 510 Q 940 530 810 420 Q 670 395 540 295 Q 400 285 270 190 Q 190 185 140 135';

const SPIDERMAN_SVG = `<g id="spiderman-swing">
  <!-- Dynamic Web-Line attached to skyscraper anchor points -->
  <line x1="340" y1="90" x2="140" y2="135" stroke="#334155" stroke-width="2" stroke-linecap="round" opacity="0.88">
    <animate attributeName="x1"
      values="340;340;570;570;820;820;1055;1055;810;810;540;540;270;270;340"
      keyTimes="0;0.14;0.15;0.28;0.29;0.42;0.43;0.55;0.56;0.69;0.70;0.82;0.83;0.99;1"
      dur="11s" repeatCount="indefinite"/>
    <animate attributeName="y1"
      values="80;80;175;175;285;285;415;415;305;305;195;195;95;95;80"
      keyTimes="0;0.14;0.15;0.28;0.29;0.42;0.43;0.55;0.56;0.69;0.70;0.82;0.83;0.99;1"
      dur="11s" repeatCount="indefinite"/>
    <animate attributeName="x2"
      values="140;240;340;460;570;700;820;940;1055;940;810;670;540;400;270;190;140"
      dur="11s" repeatCount="indefinite"/>
    <animate attributeName="y2"
      values="135;195;195;275;275;360;365;455;510;495;420;385;295;265;190;170;135"
      dur="11s" repeatCount="indefinite"/>
  </line>

  <!-- Web-Impact "THWIP" Starburst at Anchor Point -->
  <g stroke="#0EA5E9" stroke-width="1.5" stroke-linecap="round">
    <circle r="5" fill="none">
      <animate attributeName="cx" values="340;340;570;570;820;820;1055;1055;810;810;540;540;270;270;340" keyTimes="0;0.14;0.15;0.28;0.29;0.42;0.43;0.55;0.56;0.69;0.70;0.82;0.83;0.99;1" dur="11s" repeatCount="indefinite"/>
      <animate attributeName="cy" values="80;80;175;175;285;285;415;415;305;305;195;195;95;95;80" keyTimes="0;0.14;0.15;0.28;0.29;0.42;0.43;0.55;0.56;0.69;0.70;0.82;0.83;0.99;1" dur="11s" repeatCount="indefinite"/>
      <animate attributeName="r" values="2;12;2" dur="1.57s" repeatCount="indefinite"/>
      <animate attributeName="opacity" values="0.95;0;0.95" dur="1.57s" repeatCount="indefinite"/>
    </circle>
  </g>

  <!-- Swinging Spider-Man Character along Curved Bezier Arcs -->
  <g>
    <animateMotion path="${SWING_PATH}" dur="11s" repeatCount="indefinite"/>
    <g>
      <!-- Dynamic Swing Tilt + Mid-Air Flip at Turnaround -->
      <animateTransform attributeName="transform" type="rotate"
        values="-26;14;26;-24;16;28;-22;360;-24;18;-22;16;-26"
        dur="11s" repeatCount="indefinite"/>

      <!-- Speed / Motion Trail Lines -->
      <line x1="-24" y1="-4" x2="-10" y2="-4" stroke="#38BDF8" stroke-width="1.6" stroke-linecap="round" opacity="0.55"/>
      <line x1="-28" y1="4" x2="-12" y2="4" stroke="#DC2626" stroke-width="1.6" stroke-linecap="round" opacity="0.45"/>

      <!-- Ground Shadow -->
      <ellipse cx="0" cy="28" rx="13" ry="3.5" fill="#0F172A" opacity="0.16"/>

      <!-- Outstretched Web-Shooting Arm -->
      <path d="M 4 -6 L 17 -20" stroke="#DC2626" stroke-width="4.2" stroke-linecap="round"/>
      <circle cx="17" cy="-20" r="2.2" fill="#FFFFFF" stroke="#DC2626" stroke-width="1"/>

      <!-- Trailing Arm -->
      <path d="M -5 -4 L -16 4" stroke="#1D4ED8" stroke-width="3.8" stroke-linecap="round"/>

      <!-- Acrobatic Bent Legs -->
      <path d="M -2 8 L -12 16 L -18 9" fill="none" stroke="#1D4ED8" stroke-width="4.4" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M 3 8 L 11 18 L 4 23" fill="none" stroke="#DC2626" stroke-width="4.4" stroke-linecap="round" stroke-linejoin="round"/>

      <!-- Torso (Red & Blue Suit + Chest Spider Emblem) -->
      <rect x="-6.5" y="-8" width="13" height="17" rx="4.5" fill="#1D4ED8"/>
      <path d="M -5.5 -8 L 5.5 -8 L 3.5 5 L -3.5 5 Z" fill="#DC2626"/>
      <circle cx="0" cy="-2" r="1.6" fill="#0F172A"/>

      <!-- Mask / Head -->
      <circle cx="0" cy="-14" r="8" fill="#DC2626" stroke="#991B1B" stroke-width="0.9"/>
      <!-- Expressive White Spider-Man Eyes -->
      <path d="M -5.5 -15 Q -2.5 -17.8 -1 -13 Q -3.8 -12 -5.5 -15 Z" fill="#FFFFFF" stroke="#0F172A" stroke-width="0.8"/>
      <path d="M 5.5 -15 Q 2.5 -17.8 1 -13 Q 3.8 -12 5.5 -15 Z" fill="#FFFFFF" stroke="#0F172A" stroke-width="0.8"/>
    </g>
  </g>
</g><!-- /spiderman-swing -->`;

svg = svg.replace('</svg>', `${SPIDERMAN_SVG}</svg>`);
fs.writeFileSync(targetFile, svg, 'utf8');
console.log('Updated Spider-Man curved swing animation in profile-season-animate.svg');
