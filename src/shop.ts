// START HERE. Edit this file to make the shop yours.
// Your shop name and colors live here.
// Your products live in data/products.json.

export const shop = {
  // Your shop name. It shows in the top bar and the page title.
  name: 'Silly Sourdough',

  // One line for search results and link previews.
  description: 'Small-batch sourdough, baking yeast, and silly hats and tees.',

  // A short welcome line. It shows at the top of the product list.
  tagline: 'you found it! everything here is oh so silly.',

  // The home page headline and the line under it.
  heroTitle: 'very flavored sourdough',
  heroText: 'a fat, loaded slice of a seriously silly loaf. poke around, the shop is hiding in the biggest hole.',

  // The colored chips on the home page. Add, change or delete entries.
  ingredientsTitle: "what's in the slice",
  ingredients: [
    { name: 'jalapeño', color: '#5f9e3c' },
    { name: 'sharp cheddar', color: '#f2a33a' },
    { name: 'kalamata olives', color: '#5b2f52' },
    { name: 'cranberries', color: '#c8324a' },
    { name: 'roasted garlic', color: '#f6dca0' },
    { name: 'rosemary', color: '#3f7a4a' },
  ],

  // The line at the bottom right of every page.
  footerNote: 'baked a little bit silly',

  // The currency your prices are in, as an ISO 4217 code.
  currency: 'USD',

  // Your colors. Any CSS color works.
  colors: {
    accent: '#2b2e72', // links and outlines (ink)
    background: '#ffffff', // page background (white)
    surface: '#ffffff', // product cards
    text: '#2b2e72', // body text (ink)
  },

  // A few lines about you. They show on the About page.
  about: [
    'Silly Sourdough started as a side hustle. It began with one loaf, a jar of starter and a lot of friends who wanted more.',
    'Every loaf rises slowly overnight and is baked in a small batch.',
    'The yeast, the hat and the tee came next, because people kept asking.',
  ],
};
