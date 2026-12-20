export const FOOTER_DIAL_SHAPE = 2;

export const vertexShader = /* glsl */ `
  uniform int uFrom;
  uniform int uTo;
  attribute vec2 aText;
  uniform vec2 uText;
  uniform vec2 uTextBox;
  uniform vec3 uDial;
  uniform vec3 uFooterDial;
  uniform float uViewportHeight;
  uniform float uSpinAge;
  uniform float uMorph;
  uniform float uTime;
  uniform float uMotion;
  uniform float uAspect;
  uniform float uDpr;
  uniform float uPointScale;
  uniform vec2 uPointer;
  uniform float uPressure;
  uniform vec2 uPulse;
  uniform float uPulseAge;
  uniform vec2 uGatherPoint;
  uniform float uGatherRadius;
  uniform float uGather;
  varying float vOpacity;
  varying float vPigment;

  const float TAU = 6.28318530718;
  const float DIAL_DUST_ORBIT = .085;

  float footerAngle(float seed) {
    float halfTurn = TAU * .5;
    return fract(seed + uTime * DIAL_DUST_ORBIT / halfTurn) * halfTurn;
  }

  vec3 dialDust(vec3 seed, vec3 dial, float phase, float spin, float spread, float gust) {
    float b = seed.y * TAU;
    float dust = seed.z - .5;
    float current = sin(phase * 3.0 - uTime * 1.1);
    float curl = .075 + .068 * current + .024 * sin(phase * 7.0 + b * .35);
    float radius = dial.z + spread * (curl + seed.z * seed.z * .23 + gust * .4);
    float angle = phase + spin + .037 * sin(b + uTime * .64) + gust * (1.0 + dust);
    return vec3(vec2(cos(angle), sin(angle)) * radius + dial.xy, dust);
  }

  vec3 figure(int shape, vec3 seed) {
    float a = seed.x * TAU;
    float b = seed.y * TAU;
    float dust = seed.z - .5;

    if (shape == 0) {
      float gust = .42 * uSpinAge * exp(-uSpinAge * .78);
      return dialDust(seed, uDial, a, uTime * DIAL_DUST_ORBIT, 1.0, gust);
    }

    if (shape == ${FOOTER_DIAL_SHAPE}) {
      return dialDust(seed, uFooterDial, footerAngle(seed.x), 0.0, uFooterDial.z * .4, 0.0);
    }

    // Three thin, overlapping curtains make one flowing aurora.
    float x = seed.x * 2.0 - 1.0;
    float layer = floor(seed.y * 3.0);
    float grain = fract(seed.y * 3.0) - .5;
    float phase = uTime * .24;
    float wave = .21 * sin(x * 3.4 + phase) + .085 * sin(x * 7.0 - phase * .7);
    float fold = .09 * sin(x * 5.5 + layer * .8 + phase * .75);
    float thickness = .10 + .14 * (1.0 - x * x);
    float y = .09 + wave + fold + (layer - 1.0) * .12 + grain * thickness;
    return vec3((x * 1.14 + .045 * sin(b + phase)) * uAspect, y + dust * .065, dust);
  }

  vec2 worldPixel(vec2 pixel) {
    return vec2(pixel.x, -pixel.y) * 2.0 / uViewportHeight + vec2(-uAspect, 1.0);
  }

  vec3 destination(int shape, vec3 seed) {
    if (shape != 8) return figure(shape, seed);

    float angle = seed.x * TAU + uTime * .45;
    vec2 drift = vec2(cos(angle), sin(angle)) * (.42 + seed.z * 2.3);
    vec2 pixel = aText + uText + drift;
    return vec3(worldPixel(pixel), seed.z * .4);
  }

  vec2 ribbon(vec2 rest, vec3 seed) {
    bool incoming = uTo == 8;
    vec2 focus = worldPixel(uText + uTextBox * .5);
    float travel = incoming ? uMorph : 1.0 - uMorph;
    float lift = sin(3.14159265 * travel);
    float head = clamp(travel + (seed.x - .5) * .80 * lift, 0.0, 1.0);
    float side = focus.x <= 0.0 ? 1.0 : -1.0;
    vec2 source = focus + vec2(side * uAspect * .95, incoming ? .87 : -.49);
    vec2 spine = mix(source, focus, head);
    float bend = sin(head * TAU * 1.18 - uTime * 1.27);
    spine += vec2(side * .12, .23) * bend * sin(3.14159265 * head);
    spine += (seed.zy - .5) * vec2(.22, .15);
    return mix(rest, spine, .87 * lift * lift);
  }

  void main() {
    vec3 seed = position;
    vec3 p = destination(uFrom, seed);
    if (uFrom != uTo) {
      p = mix(p, destination(uTo, seed), uMorph);
      if (uMotion > 0.0 && (uFrom == 8 || uTo == 8)) p.xy = ribbon(p.xy, seed);
    }
    float glyph = mix(uFrom == 8 ? 1.0 : 0.0, uTo == 8 ? 1.0 : 0.0, uMorph);
    float footer = mix(uFrom == ${FOOTER_DIAL_SHAPE} ? 1.0 : 0.0, uTo == ${FOOTER_DIAL_SHAPE} ? 1.0 : 0.0, uMorph);
    p.xy += vec2(sin(uTime * .86 + p.y * 8.0), cos(uTime * .73 + p.x * 7.0))
      * (.020 + seed.z * .018) * uMotion * mix(1.0, .35, max(glyph, footer));

    float push = 0.0;
    if (uPressure > 0.0) {
      vec2 diff = p.xy - uPointer;
      float d = length(diff);
      push = 1.0 - smoothstep(0.0, .32, d);
      p.xy += diff / max(d, .015) * push * push * uPressure * .32;
    }

    float pulse = 0.0;
    if (uMotion > 0.0 && uPulseAge < 1.45) {
      vec2 waveDiff = p.xy - uPulse;
      float waveDistance = length(waveDiff);
      float wave = waveDistance - uPulseAge * .88;
      pulse = sin(wave * 24.0) * exp(-wave * wave * 34.0) * (1.0 - uPulseAge / 1.45);
      p.xy += waveDiff / max(waveDistance, .02) * pulse * .095 * uMotion;
    }

    if (uGather > 0.0) {
      float turn = seed.x * TAU + uTime * .72 + seed.y * .7;
      float radius = sqrt(mix(.26, .94, seed.y)) * uGatherRadius;
      vec2 collected = uGatherPoint + radius * vec2(cos(turn), sin(turn));
      vec2 path = collected - p.xy;
      float gathered = smoothstep(0.0, 1.0, uGather);
      p.xy = mix(p.xy, collected, gathered)
        + vec2(-path.y, path.x) * (.12 * sin(gathered * 3.14159265));
    }

    gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
    gl_PointSize = (1.60 + 2.50 * pow(seed.z, 4.0)) * uDpr * uPointScale;
    vPigment = seed.y;
    float hero = mix(uFrom == 0 ? 1.0 : 0.0, uTo == 0 ? 1.0 : 0.0, uMorph);
    vOpacity = (.24 + .54 * pow(seed.z, 1.6)) * mix(.72, 1.06, max(hero, footer));
    vOpacity = min(.94, vOpacity * (.92 + glyph * .12 + push * uPressure * .4 + max(0.0, pulse) * uMotion * .32));

    vOpacity *= 1.0 - uGather * .38;
    if (footer > 0.0) {
      // Soften the endpoints as grains cycle through the upper half.
      vOpacity *= mix(1.0, smoothstep(0.0, .06, sin(footerAngle(seed.x))), footer);
    }

    // Fade the grains themselves so the compositor does not mask an entire moving layer.
    float edge = length((gl_Position.xy / gl_Position.w) / vec2(1.80, 1.78));
    vOpacity *= 1.0 - .32 * clamp((edge - .55) / .27, 0.0, 1.0)
      - .68 * clamp((edge - .82) / .18, 0.0, 1.0);
  }
`;

export const fragmentShader = /* glsl */ `
  uniform vec3 uInk;
  uniform vec3 uAccent;
  uniform vec3 uWarm;
  varying float vOpacity;
  varying float vPigment;

  void main() {
    float r = length(gl_PointCoord - .5);
    if (r > .5) discard;
    vec3 ink = mix(uInk, uAccent, smoothstep(.15, .82, vPigment));
    ink = mix(ink, uWarm, smoothstep(.87, 1.0, vPigment) * .65);
    gl_FragColor = vec4(ink, vOpacity * (1.0 - smoothstep(.13, .49, r)));
    #include <colorspace_fragment>
  }
`;
