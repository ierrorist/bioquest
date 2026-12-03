export type ChildItem = Node | string | number | boolean | null | undefined | ChildItem[];

export interface ElementProps {
  className?: string;
  id?: string;
  role?: string;
  type?: string;
  value?: string;
  disabled?: boolean;
  min?: string;
  max?: string;
  step?: string;
  maxLength?: number;
  src?: string;
  alt?: string;
  referrerPolicy?: ReferrerPolicy;
  dir?: 'ltr' | 'rtl' | 'auto';
  htmlFor?: string;
  ariaLabel?: string;
  ariaModal?: string;
  ariaLabelledby?: string;
  ariaHidden?: string;
  style?: Partial<CSSStyleDeclaration>;
  onClick?: (e: MouseEvent) => void;
  onChange?: (e: Event) => void;
  onInput?: (e: Event) => void;
  onSubmit?: (e: SubmitEvent) => void;
  onError?: (e: Event) => void;
}

function appendChildItem(parent: Element | DocumentFragment, child: ChildItem): void {
  if (child === null || child === undefined || typeof child === 'boolean') {
    return;
  }
  if (Array.isArray(child)) {
    for (const item of child) {
      appendChildItem(parent, item);
    }
    return;
  }
  if (child instanceof Node) {
    parent.appendChild(child);
    return;
  }
  parent.appendChild(document.createTextNode(String(child)));
}

export function el<K extends keyof HTMLElementTagNameMap>(
  tag: K,
  props?: ElementProps | null,
  ...children: ChildItem[]
): HTMLElementTagNameMap[K] {
  const node = document.createElement(tag);

  if (props) {
    if (props.className !== undefined) node.className = props.className;
    if (props.id !== undefined) node.id = props.id;
    if (props.role !== undefined) node.setAttribute('role', props.role);
    if (props.dir !== undefined) node.dir = props.dir;
    if (props.ariaLabel !== undefined) node.setAttribute('aria-label', props.ariaLabel);
    if (props.ariaModal !== undefined) node.setAttribute('aria-modal', props.ariaModal);
    if (props.ariaLabelledby !== undefined) node.setAttribute('aria-labelledby', props.ariaLabelledby);
    if (props.ariaHidden !== undefined) node.setAttribute('aria-hidden', props.ariaHidden);

    if (props.style) {
      Object.assign(node.style, props.style);
    }

    if (node instanceof HTMLButtonElement) {
      if (props.type !== undefined) node.type = props.type as 'button' | 'submit' | 'reset';
      if (props.disabled !== undefined) node.disabled = props.disabled;
    } else if (node instanceof HTMLInputElement) {
      if (props.type !== undefined) node.type = props.type;
      if (props.value !== undefined) node.value = props.value;
      if (props.disabled !== undefined) node.disabled = props.disabled;
      if (props.min !== undefined) node.min = props.min;
      if (props.max !== undefined) node.max = props.max;
      if (props.step !== undefined) node.step = props.step;
      if (props.maxLength !== undefined) node.maxLength = props.maxLength;
    } else if (node instanceof HTMLLabelElement) {
      if (props.htmlFor !== undefined) node.htmlFor = props.htmlFor;
    } else if (node instanceof HTMLImageElement) {
      if (props.src !== undefined) node.src = props.src;
      if (props.alt !== undefined) node.alt = props.alt;
      if (props.referrerPolicy !== undefined) node.referrerPolicy = props.referrerPolicy;
    }

    if (props.onClick) node.addEventListener('click', props.onClick as EventListener);
    if (props.onChange) node.addEventListener('change', props.onChange);
    if (props.onInput) node.addEventListener('input', props.onInput);
    if (props.onSubmit) node.addEventListener('submit', props.onSubmit as EventListener);
    if (props.onError) node.addEventListener('error', props.onError);
  }

  for (const child of children) {
    appendChildItem(node, child);
  }

  return node;
}

const SVG_NS = 'http://www.w3.org/2000/svg';

export function svgEl<K extends keyof SVGElementTagNameMap>(
  tag: K,
  attrs?: Record<string, string | number | undefined>,
  ...children: (SVGElement | string | false | null | undefined)[]
): SVGElementTagNameMap[K] {
  const node = document.createElementNS(SVG_NS, tag);
  if (attrs) {
    for (const [key, val] of Object.entries(attrs)) {
      if (val !== undefined) {
        node.setAttribute(key, String(val));
      }
    }
  }
  for (const child of children) {
    if (!child) continue;
    if (typeof child === 'string') {
      node.appendChild(document.createTextNode(child));
    } else {
      node.appendChild(child);
    }
  }
  return node;
}
