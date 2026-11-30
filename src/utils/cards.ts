import type {
  ActionBlockCard,
  ActionCard,
  ActionCodeCard,
  ActionErrorCard,
  ActionFileCard,
  ActionImageCard,
  ActionImagesCard,
  ActionTextCard,
  ActionAlertCard,
  ContentBlock,
  Image,
  AlertStatus,
} from "../types/action-cards.js";

const cards: ActionCard[] = [];

/**
 * Add a card to the output.
 * In future, this may immediately show the card in the UI before the action completes.
 * @param card Card to add.
 * @returns Index of the added card.
 */
export function addCard(card: ActionCard) {
  cards.push(card);
  return cards.length - 1;
}

/**
 * Replaces a card in the output.
 * In future, this may immediately update the card in the UI before the action completes.
 * @param index Index to insert the card.
 * @param card Card to insert.
 */
export function replaceCard(index: number, card: ActionCard) {
  if (typeof index !== "number" || index < 0 || index >= cards.length) {
    throw new Error("Index out of range");
  }

  cards[index] = card;
}

/**
 * Gets the current list of cards.
 * If you want to modify the cards, use the other methods.
 */
export function getCards(): readonly ActionCard[] {
  return cards;
}

/**
 * Replace all cards with a new list of cards
 */
export function setCards(value: ActionCard[]) {
  cards.splice(0, cards.length, ...value);
}

export function textCard(
  content: string,
  markdown?: boolean,
  options: Partial<Omit<ActionTextCard, "type">> = {},
): ActionTextCard {
  return {
    type: "text",
    content,
    markdown,
    ...options,
  };
}

export function alertCard(
  alertStatus: AlertStatus,
  message: string,
  options: Partial<Omit<ActionAlertCard, "type">> = {},
): ActionAlertCard {
  return {
    type: "alert",
    alertStatus,
    message,
    ...options,
  };
}

export function imageCard(
  content: Image,
  options: Partial<Omit<ActionImageCard, "type">> = {},
): ActionImageCard {
  return {
    type: "image",
    content,
    ...options,
  };
}

export function imagesCard(
  content: Image[] | Image,
  options: Partial<Omit<ActionImagesCard, "type">> = {},
): ActionImagesCard {
  return {
    type: "images",
    content: Array.isArray(content) ? content : [content],
    ...options,
  };
}

export function codeCard(
  content: string,
  language?: string,
  options: Partial<Omit<ActionCodeCard, "type">> = {},
): ActionCodeCard {
  return {
    type: "code",
    content,
    language,
    ...options,
  };
}

export function errorCard(
  message: string,
  options: Partial<Omit<ActionErrorCard, "type">> = {},
): ActionErrorCard {
  return {
    type: "error",
    message,
    ...options,
  };
}

export function blockCard(
  blocks: ContentBlock[],
  options: Partial<Omit<ActionBlockCard, "type">> = {},
): ActionBlockCard {
  return {
    type: "block",
    blocks,
    ...options,
  };
}

export function fileCard(
  content: string,
  contentType: string,
  name: string,
  ext: string,
  options: Partial<Omit<ActionFileCard, "type">> = {},
): ActionFileCard {
  return {
    type: "file",
    content,
    contentType,
    name,
    ext,
    ...options,
  };
}
