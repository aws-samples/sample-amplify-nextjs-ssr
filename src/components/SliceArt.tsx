import Slice from '@/assets/slice.svg';

// The giant slice is an inline SVG, so the toppings can wiggle and the big hole can be a real link.
// The file is src/assets/slice.svg. The build turns it into a React component (see next.config.ts).
// Replace that file with your own SVG. Keep a link inside it if you want a clickable hole.
export default function SliceArt() {
  return (
    <div className="slice-wrap">
      <Slice />
    </div>
  );
}
