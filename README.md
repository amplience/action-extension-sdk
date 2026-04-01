# action-extension-sdk

> Official JavaScript SDK for Amplience Action Extensions

This SDK is used to facilitate the development of Action Extensions.

## Usage

```javascript
import {
  addCard,
  textCard,
  errorCard,
  replaceCard,
} from "@amplience/action-extension-sdk";

export async function handler() {
  // Display a text card
  const idx = addCard(textCard("Hello, world!"));

  // Replace the card with a new one
  replaceCard(idx, textCard("Hello, again!"));

  // Display an error card
  addCard(errorCard("Woah, something went wrong!"));
}
```

## Installation

Using `npm`:

```bash
npm install @amplience/action-extension-sdk
```

## License

This project is licensed under the Apache License 2.0. See `LICENSE` for details.
