import { CourseId } from '../types/bioquest';
import { el } from '../utils/dom';
import { IconName, renderIcon } from '../utils/icons';

interface ScientificIllustrationOptions {
  src: string;
  alt: string;
  courseId: CourseId;
  className?: string;
}

function getCourseIconName(courseId: CourseId): IconName {
  switch (courseId) {
    case 'cell-biology':
      return 'microscope';
    case 'genetics':
      return 'dna';
    case 'ecology':
      return 'trees';
    case 'animal-physiology':
      return 'heart-pulse';
    case 'plant-physiology':
      return 'leaf';
    case 'biochemistry':
      return 'flask-conical';
    case 'classical-molecular-genetics':
      return 'dna';
    case 'evolution-systematics':
      return 'git-branch';
  }
}

export function createScientificIllustration({
  src,
  alt,
  courseId,
  className = '',
}: ScientificIllustrationOptions): HTMLElement {
  const iconName = getCourseIconName(courseId);

  const createFallback = () =>
    el(
      'div',
      {
        className: `flex flex-col items-center justify-center bg-[#DDF5E8] text-[#176B4D] ${className}`,
        role: 'img',
        ariaLabel: alt,
      },
      renderIcon(iconName, 'w-10 h-10 opacity-85', 1.6)
    );

  if (!src) {
    return createFallback();
  }

  const img = el('img', {
    src,
    alt,
    referrerPolicy: 'no-referrer',
    className: `object-cover bg-[#F7F8F3] ${className}`,
    onError: () => {
      img.replaceWith(createFallback());
    },
  });

  return img;
}
