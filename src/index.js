// src/index.js
import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";

const MyWidget = {
  mount: (selector, props = {}) => {
    const container = typeof selector === "string" ? document.querySelector(selector) : selector;
    if (!container) throw new Error("Container not found");

    const root = ReactDOM.createRoot(container);
    root.render(<App {...props} />);
    container._reactRoot = root;
  },

  unmount: (selector) => {
    const container = typeof selector === "string" ? document.querySelector(selector) : selector;
    if (container && container._reactRoot) {
      container._reactRoot.unmount();
    }
  },
};

// Expose globally for parent apps
window.MyWidget = MyWidget;

export default MyWidget;
