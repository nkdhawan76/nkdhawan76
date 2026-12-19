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

const SPIDERMAN_SVG = `<g id="spiderman-swing">
  <!-- Web Line connecting Spider-Man's hand to skyscraper anchor points -->
  <line x1="360" y1="120" x2="180" y2="145" stroke="#475569" stroke-width="1.8" stroke-dasharray="3 1" opacity="0.85">
    <animate attributeName="x1"
      values="340;340;600;600;860;860;1060;1060;780;780;480;480;340"
      keyTimes="0;0.16;0.17;0.33;0.34;0.50;0.51;0.66;0.67;0.83;0.84;0.99;1"
      dur="12s" repeatCount="indefinite"/>
    <animate attributeName="y1"
      values="95;95;225;225;355;355;455;455;315;315;165;165;95"
      keyTimes="0;0.16;0.17;0.33;0.34;0.50;0.51;0.66;0.67;0.83;0.84;0.99;1"
      dur="12s" repeatCount="indefinite"/>
    <animate attributeName="x2"
      values="150;290;430;570;710;850;990;1040;880;720;560;360;150"
      dur="12s" repeatCount="indefinite"/>
    <animate attributeName="y2"
      values="140;210;250;320;360;440;490;550;460;370;280;210;140"
      dur="12s" repeatCount="indefinite"/>
  </line>

  <!-- Subtle Web-Burst Accent at Anchor Points -->
  <g stroke="#64748B" stroke-width="1.3" stroke-linecap="round" opacity="0.7">
    <circle r="4" fill="none">
      <animate attributeName="cx" values="340;340;600;600;860;860;1060;1060;780;780;480;480;340" keyTimes="0;0.16;0.17;0.33;0.34;0.50;0.51;0.66;0.67;0.83;0.84;0.99;1" dur="12s" repeatCount="indefinite"/>
      <animate attributeName="cy" values="95;95;225;225;355;355;455;455;315;315;165;165;95" keyTimes="0;0.16;0.17;0.33;0.34;0.50;0.51;0.66;0.67;0.83;0.84;0.99;1" dur="12s" repeatCount="indefinite"/>
      <animate attributeName="r" values="2;9;2" dur="2s" repeatCount="indefinite"/>
      <animate attributeName="opacity" values="0.9;0;0.9" dur="2s" repeatCount="indefinite"/>
    </circle>
  </g>

  <!-- Swinging Spider-Man Character -->
  <g>
    <animateTransform attributeName="transform" type="translate"
      values="150 140;290 210;430 250;570 320;710 360;850 440;990 490;1040 550;880 460;720 370;560 280;360 210;150 140"
      dur="12s" repeatCount="indefinite"/>
    <g>
      <animateTransform attributeName="transform" type="rotate"
        values="-22;18;-18;20;-20;18;-15;-25;18;-18;20;-16;-22"
        dur="12s" repeatCount="indefinite"/>
      <!-- Shadow -->
      <ellipse cx="0" cy="24" rx="12" ry="3.5" fill="#0F172A" opacity="0.18"/>
      <!-- Outstretched Web-Shooting Arm -->
      <path d="M 4 -6 L 16 -18" stroke="#DC2626" stroke-width="4" stroke-linecap="round"/>
      <!-- Back Arm -->
      <path d="M -4 -4 L -14 3" stroke="#1D4ED8" stroke-width="3.6" stroke-linecap="round"/>
      <!-- Bent Swinging Legs -->
      <path d="M -2 8 L -11 15 L -16 10" fill="none" stroke="#1D4ED8" stroke-width="4.2" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M 3 8 L 10 17 L 4 21" fill="none" stroke="#DC2626" stroke-width="4.2" stroke-linecap="round" stroke-linejoin="round"/>
      <!-- Torso (Blue & Red Suit) -->
      <rect x="-6" y="-7" width="12" height="16" rx="4" fill="#1D4ED8"/>
      <path d="M -5 -7 L 5 -7 L 3 5 L -3 5 Z" fill="#DC2626"/>
      <!-- Head / Mask -->
      <circle cx="0" cy="-13" r="7.5" fill="#DC2626" stroke="#991B1B" stroke-width="0.8"/>
      <!-- Iconic White Spider-Man Eyes -->
      <path d="M -5 -14 Q -2.5 -16.5 -1 -12.5 Q -3.5 -11.5 -5 -14 Z" fill="#FFFFFF" stroke="#0F172A" stroke-width="0.7"/>
      <path d="M 5 -14 Q 2.5 -16.5 1 -12.5 Q 3.5 -11.5 5 -14 Z" fill="#FFFFFF" stroke="#0F172A" stroke-width="0.7"/>
    </g>
  </g>
</g><!-- /spiderman-swing -->`;

svg = svg.replace('</svg>', `${SPIDERMAN_SVG}</svg>`);
fs.writeFileSync(targetFile, svg, 'utf8');
console.log('Injected Spider-Man swinging animation into profile-season-animate.svg');
