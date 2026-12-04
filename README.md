<div align="center">

# ⚡ WebCraft Utils

### Browser utilities for JavaScript and TypeScript.

Clipboard · Storage · Network · Notifications · Debounce · Throttle · OTP

<img src="https://skillicons.dev/icons?i=ts,js,nextjs,react,tailwind&perline=5" alt="TypeScript and JavaScript library with a Next.js, React, and Tailwind CSS documentation website" />

[Overview](#overview) · [Installation](#installation) · [Usage](#usage-examples) · [Tech Stack](#tech-stack) · [Author](#author-of-this-customized-release)

</div>

<p align="center">
  A modular, TypeScript-powered utility library designed to simplify browser API interactions, performance optimization, and common utility tasks.
</p>

<p align="center">
  <a href="https://www.npmjs.com/package/webcraft-utils"><img src="https://img.shields.io/npm/v/webcraft-utils?color=blue&label=npm%20version" alt="npm version" /></a>
  <a href="https://www.npmjs.com/package/webcraft-utils"><img src="https://img.shields.io/npm/dt/webcraft-utils?color=green&label=downloads" alt="downloads" /></a>
  <a href="https://opensource.org/licenses/MIT"><img src="https://img.shields.io/badge/License-MIT-yellow.svg" alt="License: MIT" /></a>
  <a href="https://github.com/cosmicsuyog/webcraft-utils"><img src="https://img.shields.io/badge/docs-read-0984e3?logo=hashnode" alt="docs" /></a>
  <a href="https://github.com/cosmicsuyog"><img src="https://img.shields.io/badge/customized%20by-Suyog%20Markad-blueviolet" alt="Customized by Suyog Markad" /></a>
</p>

<p align="center">
  <a href="https://github.com/cosmicsuyog/webcraft-utils">Website &amp; Documentation</a> • 
  <a href="https://github.com/cosmicsuyog/webcraft-utils">GitHub Repository</a> • 
  <a href="https://www.npmjs.com/package/webcraft-utils">npm Package</a>
</p>

---

## Overview

WebCraft Utils provides clean, type-safe wrappers for modern Web APIs and utilities. It abstracts browser inconsistencies, handles edge cases, and implements safe error recovery fallback mechanisms, allowing developers to implement features with single-line operations.

### Key Features

* **Modular Imports**: Import only the utilities required for your application to minimize bundle size.
* **Full TypeScript Integration**: 100% type definition coverage with JSDoc descriptions for enhanced IDE IntelliSense.
* **Framework Agnostic**: Integrates seamlessly with React, Vue, Svelte, Angular, Next.js, or vanilla JavaScript projects.
* **Safe Error Handling**: Prevents application crashes due to browser-specific unsupported APIs through graceful fallback behaviors.
* **Zero Dependencies**: Developed entirely with native browser features to ensure a minimal library footprint.

---

## Installation

Install the package via your preferred package manager:

```bash
npm install webcraft-utils
```

Or via yarn:

```bash
yarn add webcraft-utils
```

### CDN Usage (ES Modules)

You can import specific modules directly into standard HTML documents using CDN services like jsDelivr:

```html
<script type="module">
  import { copyToClipboard } from 'https://cdn.jsdelivr.net/npm/webcraft-utils/+esm';
  
  copyToClipboard('Hello from the CDN!');
</script>
```

---

## Usage Examples

### Clipboard API (TypeScript / JavaScript)

```typescript
import { copyToClipboard } from "webcraft-utils/browser/clipboard";

copyToClipboard("Text to copy")
  .then(() => {
    console.log("Text successfully copied to clipboard.");
  })
  .catch((error) => {
    console.error("Clipboard write operation failed:", error);
  });
```

### Network Status (React Integration)

```tsx
"use client";

import React, { useEffect, useState } from "react";
import { isOnline } from "webcraft-utils/browser/network/is-online";

export default function NetworkStatusIndicator() {
  const [online, setOnline] = useState(true);

  useEffect(() => {
    setOnline(isOnline());
    
    const updateStatus = () => setOnline(isOnline());
    window.addEventListener("online", updateStatus);
    window.addEventListener("offline", updateStatus);

    return () => {
      window.removeEventListener("online", updateStatus);
      window.removeEventListener("offline", updateStatus);
    };
  }, []);

  return (
    <div>
      <p>Current Status: {online ? "Online" : "Offline"}</p>
    </div>
  );
}
```

### Device Vibration

```typescript
import { vibrate } from "webcraft-utils/browser/vibrate";

// Triggers a vibration-pause-vibration haptic feedback pattern
vibrate([200, 100, 200]);
```

---

## Project Structure

WebCraft Utils is organized into clean, specific functional categories:

* **Browser APIs**: Safe wrappers for native capabilities such as Battery, Clipboard, Geolocation, Notifications, Storage, and Visibility.
* **Performance Utilities**: Core performance helpers such as debounce and throttle.
* **General Utilities**: OTP generation.

---

## Contributing

Contributions to the project are welcome. Please refer to the [Contributing Guide](https://github.com/cosmicsuyog/webcraft-utils/blob/main/CONTRIBUTING.md) for detailed workflows and formatting guidelines.

---

## Author of this customized release

**Suyog Markad**

Branding, website contact details, and package/repository configuration customizations. Original code authorship is credited below.

* GitHub: [@cosmicsuyog](https://github.com/cosmicsuyog)
* LinkedIn: [Suyog Markad](https://www.linkedin.com/in/suyogmarkad/)
* Email: [suyogmarkad292@gmail.com](mailto:suyogmarkad292@gmail.com)
* Project repository and documentation: [WebCraft Utils](https://github.com/cosmicsuyog/webcraft-utils)

---

## License

This project is licensed under the terms of the MIT License. See the [LICENSE](LICENSE) file for the complete license text.



## Package compatibility

This package provides ES modules and TypeScript declarations, including subpath imports. Use `import` syntax; CommonJS `require` is not provided. Browser utilities must be called in a browser environment with the relevant Web API available.

## Tech Stack

| Area | Technologies |
| --- | --- |
| Library | TypeScript, JavaScript ES modules, native Web APIs |
| Documentation website | Next.js, React, Tailwind CSS |
| Website animations | GSAP, Framer Motion |

The npm library has no runtime dependencies; the website dependencies are separate.
