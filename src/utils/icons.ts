import { svgEl } from './dom';

export type IconName =
  | 'book-open'
  | 'compass'
  | 'trophy'
  | 'user'
  | 'arrow-right'
  | 'arrow-left'
  | 'check-circle'
  | 'flame'
  | 'target'
  | 'clipboard-check'
  | 'play'
  | 'lightbulb'
  | 'x'
  | 'x-circle'
  | 'rotate-ccw'
  | 'info'
  | 'award'
  | 'dna'
  | 'leaf'
  | 'lock'
  | 'microscope'
  | 'flask-conical'
  | 'git-branch'
  | 'heart-pulse'
  | 'trees'
  | 'download'
  | 'share'
  | 'wifi-off';

function p(d: string): SVGPathElement {
  return svgEl('path', { d });
}

function c(cx: number, cy: number, r: number): SVGCircleElement {
  return svgEl('circle', { cx, cy, r });
}

function r(x: number, y: number, width: number, height: number, rx?: number): SVGRectElement {
  return svgEl('rect', { x, y, width, height, rx });
}

function l(x1: number, y1: number, x2: number, y2: number): SVGLineElement {
  return svgEl('line', { x1, y1, x2, y2 });
}

function getIconShapes(name: IconName): SVGElement[] {
  switch (name) {
    case 'compass':
      return [
        c(12, 12, 10),
        svgEl('polygon', { points: '16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76' }),
      ];
    case 'book-open':
      return [
        p('M12 7v14'),
        p('M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z'),
      ];
    case 'trophy':
      return [
        p('M6 9H4.5a2.5 2.5 0 0 1 0-5H6'),
        p('M18 9h1.5a2.5 2.5 0 0 0 0-5H18'),
        p('M4 22h16'),
        p('M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22'),
        p('M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22'),
        p('M18 2H6v7a6 6 0 0 0 12 0V2Z'),
      ];
    case 'user':
      return [p('M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2'), c(12, 7, 4)];
    case 'arrow-right':
      return [p('M5 12h14'), p('m12 5 7 7-7 7')];
    case 'arrow-left':
      return [p('m12 19-7-7 7-7'), p('M19 12H5')];
    case 'check-circle':
      return [c(12, 12, 10), p('m9 12 2 2 4-4')];
    case 'flame':
      return [
        p('M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z'),
      ];
    case 'target':
      return [c(12, 12, 10), c(12, 12, 6), c(12, 12, 2)];
    case 'clipboard-check':
      return [
        r(8, 2, 8, 4, 1),
        p('M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2'),
        p('m9 14 2 2 4-4'),
      ];
    case 'play':
      return [svgEl('polygon', { points: '6 3 20 12 6 21 6 3' })];
    case 'lightbulb':
      return [
        p('M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5'),
        p('M9 18h6'),
        p('M10 22h4'),
      ];
    case 'x':
      return [p('M18 6 6 18'), p('m6 6 12 12')];
    case 'x-circle':
      return [c(12, 12, 10), p('m15 9-6 6'), p('m9 9 6 6')];
    case 'rotate-ccw':
      return [p('M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8'), p('M3 3v5h5')];
    case 'info':
      return [c(12, 12, 10), p('M12 16v-4'), p('M12 8h.01')];
    case 'award':
      return [
        p('m15.477 12.89 1.515 8.526a.5.5 0 0 1-.81.47l-3.58-2.687a1 1 0 0 0-1.197 0l-3.586 2.686a.5.5 0 0 1-.81-.469l1.514-8.526'),
        c(12, 8, 6),
      ];
    case 'dna':
      return [
        p('m10 16 1.5 1.5'),
        p('m14 8-1.5-1.5'),
        p('M15 2c-1.798 1.998-2.518 3.995-2.807 5.993'),
        p('m16.5 10.5 1 1'),
        p('m17 6-2.891-2.891'),
        p('M2 15c6.667-6 13.333 0 20-6'),
        p('m20 9 .891.891'),
        p('M3.109 14.109 4 15'),
        p('m6.5 12.5 1 1'),
        p('m7 18 2.891 2.891'),
        p('M9 22c1.798-1.998 2.518-3.995 2.807-5.993'),
      ];
    case 'leaf':
      return [
        p('M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z'),
        p('M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12'),
      ];
    case 'lock':
      return [r(3, 11, 18, 11, 2), p('M7 11V7a5 5 0 0 1 10 0v4')];
    case 'microscope':
      return [
        p('M6 18h8'),
        p('M3 22h18'),
        p('M14 22a7 7 0 1 0 0-14h-1'),
        p('M9 14h2'),
        p('M9 12a2 2 0 0 1-2-2V6h6v4a2 2 0 0 1-2 2Z'),
        p('M12 6V3a1 1 0 0 0-1-1H9a1 1 0 0 0-1 1v3'),
      ];
    case 'flask-conical':
      return [
        p('M14 2v6a2 2 0 0 0 .245.96l5.51 10.08A2 2 0 0 1 18 22H6a2 2 0 0 1-1.755-2.96l5.51-10.08A2 2 0 0 0 10 8V2'),
        p('M6.453 15h11.094'),
        p('M8.5 2h7'),
      ];
    case 'git-branch':
      return [l(6, 3, 6, 15), c(18, 6, 3), c(6, 18, 3), p('M18 9a9 9 0 0 1-9 9')];
    case 'heart-pulse':
      return [
        p('M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z'),
        p('M3.22 12H9.5l.5-1 2 4.5 2-7 1.5 3.5h5.27'),
      ];
    case 'trees':
      return [
        p('M10 10v.2A3 3 0 0 1 8.9 16H5a3 3 0 0 1-1-5.8V10a3 3 0 0 1 6 0Z'),
        p('M7 16v6'),
        p('M13 19v3'),
        p('M12 19h8.3a1 1 0 0 0 .7-1.7L18 14h.3a1 1 0 0 0 .7-1.7L16 9h.2a1 1 0 0 0 .8-1.7L13 3l-1.4 1.5'),
      ];
    case 'download':
      return [p('M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4'), p('m7 10 5 5 5-5'), l(12, 15, 12, 3)];
    case 'share':
      return [p('M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8'), p('m16 6-4-4-4 4'), l(12, 2, 12, 15)];
    case 'wifi-off':
      return [
        p('M12 20h.01'),
        p('M8.5 16.429a5 5 0 0 1 7 0'),
        p('M5 12.859a10 10 0 0 1 5.17-2.69'),
        p('M19 12.859a10 10 0 0 0-2.007-1.523'),
        p('M2 8.82a15 15 0 0 1 4.177-2.643'),
        p('M22 8.82a15 15 0 0 0-11.288-3.764'),
        l(2, 2, 22, 22),
      ];
  }
}

export function renderIcon(
  name: IconName,
  className = 'w-5 h-5',
  strokeWidth = 2
): SVGSVGElement {
  return svgEl(
    'svg',
    {
      viewBox: '0 0 24 24',
      fill: 'none',
      stroke: 'currentColor',
      'stroke-width': strokeWidth,
      'stroke-linecap': 'round',
      'stroke-linejoin': 'round',
      class: className,
      'aria-hidden': 'true',
    },
    ...getIconShapes(name)
  );
}
