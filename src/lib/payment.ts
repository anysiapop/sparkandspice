// How each experience is paid, from its "instalments" field in Pages CMS (owner's decisions: Website and
// Signature in two, half to book and half before launch; Complete Brand in three, 40/30/30, the last before
// launch; 5% off for paying in full before the start: a small note under the price box and in the questions).
const words = ['zero', 'one', 'two', 'three', 'four', 'five', 'six'];
const word = (n: number) => words[n] ?? String(n);

/** The split, where there is one */
const split = (n: number) =>
  n === 2 ? 'half to book, half before launch' : n === 3 ? '40% to book, then 30% and 30%, the last before launch' : '';

/** "Pay in 2 instalments: half to book, half before launch", for the price box (paying in full is the note
    under it, so it isn't said twice; owner's request) */
export const payShort = (n: number) =>
  n > 1 ? `Pay in ${n} instalments${split(n) ? `: ${split(n)}` : ''}` : 'Paid in one payment';

/** The note under the price box */
export const payInFullNote = 'Or pay in full before we start and enjoy 5% off, as a little thank-you.';

/** The payment options on the form's experience cards */
export const payChoice = (n: number) => (n > 1 ? `Pay in ${n} instalments, or in full for 5% off` : '');

/** The pay-in-full thank-you, for the questions */
export const payInFull = 'Prefer to pay in full? Enjoy 5% off as a little thank-you.';

/** A sentence for the questions */
export const payLong = (n: number) =>
  n === 2
    ? 'In two instalments: half to book your start date, and half before launch.'
    : n === 3
      ? 'In three instalments: 40% to book your start date, then 30% and 30%, the last before launch.'
      : n > 3
        ? `In ${word(n)} instalments, the last before launch. The dates are in your proposal.`
        : 'In one payment when we start.';

/** "two for The Website Experience and The Signature Experience, three for …" */
export const payByExperience = (offers: { name: string; instalments: number }[]) => {
  const groups = new Map<number, string[]>();
  for (const o of offers) groups.set(o.instalments, [...(groups.get(o.instalments) ?? []), o.name]);
  const join = (p: string[]) => `${p.slice(0, -1).join(', ')}${p.length > 1 ? ' and ' : ''}${p.at(-1)}`;
  return [...groups].map(([n, names]) => `${word(n)} for ${join(names)}`).join(', ');
};
