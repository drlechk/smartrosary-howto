type StepCopy = { title: string; body: string };

// All steps share one grid cell. The browser sizes it to the tallest
// translation at the current width, even after a font or language change.
export function stepCards(container: HTMLElement, steps: StepCopy[]) {
  const cards = steps.map(({ title, body }) => {
    const card = document.createElement('div');
    const heading = document.createElement('h1');
    const text = document.createElement('p');
    heading.textContent = title;
    text.textContent = body;
    card.append(heading, text);
    card.setAttribute('aria-hidden', 'true');
    return { card, heading, text };
  });
  container.replaceChildren(...cards.map(item => item.card));

  let active: typeof cards[number] | undefined;
  return (index: number) => {
    const next = cards[index];
    if (!next || next === active) return;
    if (active) {
      active.card.setAttribute('aria-hidden', 'true');
      active.heading.removeAttribute('id');
      active.text.removeAttribute('id');
    }
    next.heading.id = 'howto-step-title';
    next.text.id = 'howto-step-body';
    next.card.removeAttribute('aria-hidden');
    active = next;
  };
}
