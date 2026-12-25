// How each experience is paid, from its "instalments" field in Pages CMS (owner's request: Website and
// Signature in two, Complete Brand in three). Two means half at the start and half at launch (owner's words);
// for more, the dates are set in the proposal, so the site doesn't invent a split.
const words = ['zero', 'one', 'two', 'three', 'four', 'five', 'six'];
const word = (n: number) => words[n] ?? String(n);

/** "Paid in 2 instalments", for a line beside the price */
export const payShort = (n: number) => (n > 1 ? `Paid in ${n} instalments` : 'Paid in one payment');

/** A sentence for the questions */
export const payLong = (n: number) =>
  n === 2
    ? 'In two instalments: half when we start, and half at launch.'
    : n > 2
      ? `In ${word(n)} instalments, spread across the project, so you never pay it all at once. The dates are in your proposal.`
      : 'In one payment when we start.';

/** "two for The Website Experience and The Signature Experience, three for …" */
export const payByExperience = (offers: { name: string; instalments: number }[]) => {
  const groups = new Map<number, string[]>();
  for (const o of offers) groups.set(o.instalments, [...(groups.get(o.instalments) ?? []), o.name]);
  const join = (p: string[]) => `${p.slice(0, -1).join(', ')}${p.length > 1 ? ' and ' : ''}${p.at(-1)}`;
  return [...groups].map(([n, names]) => `${word(n)} for ${join(names)}`).join(', ');
};
