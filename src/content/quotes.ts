// The quote of the day, behind the butterfly and the button at the end of every page. One for each day, then they begin again.
//
// FOR KAS: these are only here until yours come. Ten of your own are enough to start: lines you say in readings,
// thoughts from your journal, what you would tell a friend. Tell your Claude "Put these in as quotes of the day: ...".
// More about it: https://github.com/XYIAN/kdholistics/issues/121. With an empty list there is no butterfly.
//
// Your own need only { text: "...", by: "Kas" }. Words by someone else must be old enough to be free, and need `from`,
// the book, and `checked`, where the very words can be read: many well-known quotes were never said by the one they are given to.
// Nothing that promises to heal, and nothing about a client.

export interface Quote {
  text: string;
  by: string;
  from?: string;
  checked?: string;
}

export const quotesCopy = {
  title: "Quote of the day",
  /** Heard by screen readers on the button with the X. */
  close: "Close",
};

export const quotes: Quote[] = [
  {
    text: "The butterfly counts not months but moments, and has time enough.",
    by: "Rabindranath Tagore",
    from: "Fireflies, 1928",
    checked: "https://en.wikisource.org/wiki/Fireflies",
  },
  {
    text: "Only that day dawns to which we are awake.",
    by: "Henry David Thoreau",
    from: "Walden, 1854",
    checked: "https://www.gutenberg.org/ebooks/205",
  },
  {
    text: "He who knows other men is discerning; he who knows himself is intelligent.",
    by: "Lao Tzu",
    from: "Tao Te Ching, translated by James Legge, 1891",
    checked: "https://www.gutenberg.org/ebooks/216",
  },
  {
    text: "Trust thyself: every heart vibrates to that iron string.",
    by: "Ralph Waldo Emerson",
    from: "Self-Reliance, 1841",
    checked: "https://www.gutenberg.org/ebooks/2944",
  },
  {
    text: "If you shed tears when you miss the sun, you also miss the stars.",
    by: "Rabindranath Tagore",
    from: "Stray Birds, 1916",
    checked: "https://www.gutenberg.org/ebooks/6524",
  },
  {
    text: "I am large, I contain multitudes.",
    by: "Walt Whitman",
    from: "Song of Myself",
    checked: "https://www.gutenberg.org/ebooks/1322",
  },
  {
    text: "In every walk with Nature one receives far more than he seeks.",
    by: "John Muir",
    from: "Steep Trails, 1918",
    checked: "https://www.gutenberg.org/ebooks/326",
  },
  {
    text: "To see a World in a Grain of Sand / And a Heaven in a Wild Flower",
    by: "William Blake",
    from: "Auguries of Innocence",
    checked: "https://en.wikisource.org/wiki/The_Pickering_Manuscript/Auguries_of_Innocence",
  },
  {
    text: "Isn’t it nice to think that tomorrow is a new day with no mistakes in it yet?",
    by: "L. M. Montgomery",
    from: "Anne of Green Gables, 1908",
    checked: "https://www.gutenberg.org/ebooks/45",
  },
  {
    text: "It is in thy power whenever thou shalt choose to retire into thyself.",
    by: "Marcus Aurelius",
    from: "Meditations, translated by George Long, 1862",
    checked: "https://www.gutenberg.org/ebooks/15877",
  },
  {
    text: "Hope is the thing with feathers / That perches in the soul",
    by: "Emily Dickinson",
    from: "Poems, 1891",
    checked: "https://www.gutenberg.org/ebooks/2679",
  },
  {
    text: "Not I, not any one else can travel that road for you, / You must travel it for yourself.",
    by: "Walt Whitman",
    from: "Song of Myself",
    checked: "https://www.gutenberg.org/ebooks/1322",
  },
  {
    text: "The journey of a thousand li commenced with a single step.",
    by: "Lao Tzu",
    from: "Tao Te Ching, translated by James Legge, 1891",
    checked: "https://www.gutenberg.org/ebooks/216",
  },
  {
    text: "I’m not afraid of storms, for I’m learning how to sail my ship.",
    by: "Louisa May Alcott",
    from: "Little Women, 1868–69",
    checked: "https://www.gutenberg.org/ebooks/514",
  },
  {
    text: "Where you tend a rose, my lad, / A thistle cannot grow.",
    by: "Frances Hodgson Burnett",
    from: "The Secret Garden, 1911",
    checked: "https://www.gutenberg.org/ebooks/113",
  },
  {
    text: "Nothing can bring you peace but yourself.",
    by: "Ralph Waldo Emerson",
    from: "Self-Reliance, 1841",
    checked: "https://www.gutenberg.org/ebooks/2944",
  },
  {
    text: "A thing of beauty is a joy for ever",
    by: "John Keats",
    from: "Endymion, 1818",
    checked: "https://www.gutenberg.org/ebooks/24280",
  },
];
