/**
 * A list whose cards can be reordered and removed, with buttons or by dragging.
 * Buttons use data-action: "up", "down", "remove", or a name passed to onAction.
 *
 * @template {{ card: HTMLElement }} Item
 * @param {HTMLElement} list
 * @param {{ onChange: () => void, onEmpty: () => void, isLocked: () => boolean,
 *   onAction?: (item: Item, action: string) => void }} options
 */
export function createSortableList(list, { onChange, onEmpty, isLocked, onAction }) {
  /** @type {Item[]} in list order */
  let items = [];
  let dragged = null;

  function update() {
    list.replaceChildren(...items.map(({ card }) => card));
    items.forEach(({ card }, index) => {
      card.querySelector('[data-action="up"]').disabled = index === 0;
      card.querySelector('[data-action="down"]').disabled = index === items.length - 1;
    });
    onChange();
  }

  function move(item, newIndex) {
    items.splice(items.indexOf(item), 1);
    items.splice(newIndex, 0, item);
    update();
  }

  function handleAction(item, button) {
    const index = items.indexOf(item);
    const { action } = button.dataset;
    if (action === 'remove') {
      items.splice(index, 1);
      update();
      const next = items[Math.min(index, items.length - 1)];
      if (next) next.card.querySelector('[data-action="remove"]').focus();
      else onEmpty();
      return;
    }
    if (action === 'up') move(item, index - 1);
    else if (action === 'down') move(item, index + 1);
    else onAction(item, action);
    // Moving the card drops focus. At either end of the list the same button is disabled.
    const target = button.disabled ? item.card.querySelector('button:not(:disabled)') : button;
    target.focus();
  }

  function addHandlers(item) {
    const { card } = item;
    card.addEventListener('click', (event) => {
      const button = event.target.closest('button');
      if (button) handleAction(item, button);
    });
    card.addEventListener('dragstart', (event) => {
      if (isLocked()) {
        event.preventDefault();
        return;
      }
      dragged = item;
      card.classList.add('dragging');
      event.dataTransfer.effectAllowed = 'move';
    });
    card.addEventListener('dragend', () => {
      dragged = null;
      card.classList.remove('dragging');
    });
    card.addEventListener('dragover', () => {
      if (dragged && dragged !== item) card.classList.add('drop-target');
    });
    card.addEventListener('dragleave', () => card.classList.remove('drop-target'));
    card.addEventListener('drop', () => {
      card.classList.remove('drop-target');
      if (dragged && dragged !== item) move(dragged, items.indexOf(item));
    });
  }

  return {
    get items() {
      return items;
    },
    add(newItems) {
      newItems.forEach(addHandlers);
      items.push(...newItems);
      update();
    },
    clear() {
      items = [];
      update();
    },
  };
}

/** Copies a card from a template and names its buttons after what they act on. */
export function createCard(template, label) {
  const card = template.content.firstElementChild.cloneNode(true);
  for (const button of card.querySelectorAll('button')) {
    button.setAttribute('aria-label', `${button.title}: ${label}`);
  }
  return card;
}
