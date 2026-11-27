/**
 * Gateway Configuration
 *
 * Update `NEW_BIRTHDAY_URL` below when your 22nd birthday website is ready.
 * You can also override it via the `VITE_NEW_BIRTHDAY_URL` environment variable.
 */
export const NEW_BIRTHDAY_URL =
  import.meta.env.VITE_NEW_BIRTHDAY_URL || 'https://for-my-sama.vercel.app';

export const GATEWAY_COPY = {
  opening: {
    eyebrow: 'Twenty-One  ·  Twenty-Two',
    titleLineOne: 'One year later...',
    titleLineTwo: "You're 22 now.",
    secondaryLine: 'The time of year I love most, because it\'s yours',
    ctaLabel: "There's something waiting for you.",
  },
  letter: {
    eyebrow: 'A note before you go',
    paragraphs: [
      'Last year, I made you something for 21.',
      "I couldn't let 22 pass without making another one.",
      "So, here's a little something for you my beautiful nigga♥.",
    ],
    ctaLabel: 'Take me to my birthday surprise',
  },
} as const;
