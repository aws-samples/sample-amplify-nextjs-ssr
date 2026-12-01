// Tells TypeScript that importing an .svg file gives a React component.
declare module '*.svg' {
  import type { FC, SVGProps } from 'react';
  const component: FC<SVGProps<SVGSVGElement>>;
  export default component;
}
