# README - **_`@arpadroid/messages`_**

![version](https://img.shields.io/badge/version-1.1.3-lightblue)
![node version](https://img.shields.io/badge/node-%3E%3D22.22.0-lightyellow)
![npm version](https://img.shields.io/badge/npm-%3E%3D10.9.3-pink)

> **_Links:_** 🌐 [Repository](https://github.com/arpadroid/messages) | 📝 [Changelog](CHANGELOG.md) | 🐛 [Issues](https://github.com/arpadroid/messages/issues) | 📋 [Custom Elements](custom-elements.json) | 🤝 [Contributing](#contributing)

Web components for rendering and managing user messages and notifications. The package ships a browser ESM bundle, TypeScript declarations, themes, translations, and a custom-elements manifest.

<details class="toc">
<summary><strong>📑 Table Of Contents</strong></summary>

- [Features](#-features)
- [Installation](#installation)
- [Quick Start](#-quick-start)
- [Public API](#-public-api)
- [Module Format and Types](#-module-format-and-types)
- [Development](#-development)
- [Contributing](#contributing)
- [License](#-license)

</details>

## ✨ Features

📬 **Message Collection** - Add, prepend, remove, and clear messages through `Messages` or `arpa-messages`<br>
🎨 **Message Variants** - Default, info, success, warning, and error message components<br>
⏱️ **Lifecycle Controls** - Optional close action, timeout, truncation, and text expansion<br>
🧩 **Custom Elements** - Use the exported classes or registered custom-element tags<br>
🎨 **Packaged Themes** - Import default, dark, or mobile production CSS<br>
🔧 **Typed API** - Resolve `MessagesConfigType` and `MessageConfigType` from the package root

<div id="installation"></div>

## 📦 Installation

```bash
npm install @arpadroid/messages
```

Node.js 22.22 or newer and npm 10.9.3 or newer are supported for package installation and development. Runtime rendering requires a browser or browser-like environment with Custom Elements and DOM APIs.

The public API declares peer requirements on `@arpadroid/lists`, `@arpadroid/resources`, `@arpadroid/tools`, `@arpadroid/ui`, and `@arpadroid/i18n`.

## 🚀 Quick Start

Importing the root module registers all six custom elements:

```javascript
import '@arpadroid/messages';

const messages = document.createElement('arpa-messages');
document.body.append(messages);

await messages.onRendered();
messages.success('Changes saved');
messages.warning('Review the highlighted fields');
messages.error('The request could not be completed');
```

The same components can be declared directly in HTML:

```html
<arpa-messages>
    <info-message can-close>New information is available</info-message>
    <success-message>Changes saved</success-message>
    <warning-message>Review the highlighted fields</warning-message>
    <error-message>The request could not be completed</error-message>
</arpa-messages>
```

Import classes from the root entry when application code needs to instantiate or type-check them:

```javascript
import {
    Messages,
    Message,
    InfoMessage,
    SuccessMessage,
    WarningMessage,
    ErrorMessage
} from '@arpadroid/messages';

customElements.get('arpa-messages'); // Messages
customElements.get('arpa-message'); // Message
customElements.get('info-message'); // InfoMessage
customElements.get('success-message'); // SuccessMessage
customElements.get('warning-message'); // WarningMessage
customElements.get('error-message'); // ErrorMessage
```

Import a production theme through a documented subpath:

```javascript
import '@arpadroid/messages/themes/default/default.min.css';
```

The default entry is a composed stylesheet: it imports the required default themes from the `@arpadroid/ui` and `@arpadroid/lists` peer packages before the messages-specific rules. This keeps shared fonts and assets owned by `@arpadroid/ui` while preserving a single messages theme import.

Dark and mobile variants are available from `@arpadroid/messages/themes/dark/dark.min.css` and `@arpadroid/messages/themes/mobile/mobile.min.css`. Load them after the default entry. The consumer bundler must support CSS package imports.

## 📖 Public API

### Root Exports

- `Messages` - Message collection registered as `arpa-messages`
- `Message` - Base message registered as `arpa-message`
- `InfoMessage` - Info variant registered as `info-message`
- `SuccessMessage` - Success variant registered as `success-message`
- `WarningMessage` - Warning variant registered as `warning-message`
- `ErrorMessage` - Error variant registered as `error-message`
- `MessagesConfigType` - Message collection configuration
- `MessageConfigType` - Individual message configuration

### Collection Methods

`Messages` provides `addMessage`, `addMessages`, `deleteMessage`, and `deleteMessages`. The convenience methods `info`, `success`, `warning`, and `error` add a message of the corresponding type and return the created resource item when available.

### Custom Element Registration

The root ESM import intentionally registers custom elements. Existing registrations are preserved, so importing the module more than once does not redefine an element.

### Assets and Metadata

- Themes: default, dark, and mobile production CSS subpaths
- Translations: English and Spanish package build assets
- Custom Elements Manifest: `custom-elements.json` in the installed package
- Build configuration: `@arpadroid/messages/arpadroid.config`

The build configuration subpath is intended for Arpadroid tooling; application consumers normally use the root entry and theme subpaths.

## 🎯 Module Format and Types

The package is ESM-only (`"type": "module"`). JavaScript is supplied by the bundled root entry, and TypeScript resolves declarations through the `exports` map.

```typescript
import { Messages, type MessagesConfigType } from '@arpadroid/messages';

const config: MessagesConfigType = {
    prependNewMessages: true,
    items: [{ id: 'saved', type: 'success', content: 'Changes saved' }]
};

const messages = new Messages(config);
messages.success('Updated successfully');
```

No CommonJS entry or Node.js server-side DOM shim is provided.

## 🧑‍💻 Development

```bash
npm ci
npm run clean
npm install --dry-run=false
npm run build
npm run check:types
npm run lint
npm test
```

The `clean` command removes installed dependencies and the lockfile. Reinstall before running later gates. `prepublishOnly` performs that reinstall and then runs build, type-check, lint, and test gates against the release environment.

<div id="contributing"></div>

## 🤝 Contributing

Open an [issue](https://github.com/arpadroid/messages/issues/new) describing a proposed change before starting significant implementation work. Pull requests should include focused tests and update the public contract when exports or custom elements change.

## 📄 License

MIT License - see [LICENSE](LICENSE) for details.
