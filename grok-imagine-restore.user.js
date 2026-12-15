// ==UserScript==
// @name         Grok Imagine Restore
// @namespace    https://github.com/Sh7ne/grok-imagine-restore
// @version      1.2.1
// @description  Restore the standalone Imagine sidebar entry, page, and image editor on grok.com.
// @match        https://grok.com/*
// @run-at       document-start
// @sandbox      raw
// @grant        none
// @noframes
// ==/UserScript==

(() => {
  'use strict';

  const registryName = 'TURBOPACK';
  const layoutModule = 7931852;
  const assetPrefix = 'https://cdn.grok.com/_next/static/chunks/';
  const layoutImport = `.i(${layoutModule})`;

  // Grok changes its chunk filenames between deployments.
  const targets = new Map([
    [9332578, {
      exportName: 'V',
      markers: ['imagine-post-page', 'imagine-page-container', '.hidden', 'DISABLE_IMAGE_GEN'],
    }],
    [2647760, {
      exportName: 'C',
      markers: ['app-sidebar:imagine', 'visited-imagine3', 'whenEntryHidden', 'DISABLE_IMAGE_GEN'],
    }],
    [7283633, {
      exportName: 'C',
      // Match the editor's controls, since Grok can change translation keys independently.
      markers: ['ImagineQueryBarV2', 'viewerCannotEdit', 'imageToolEditActive'],
    }],
  ]);
  const visibleStates = new WeakMap();
  const originalRegistry = Object.getOwnPropertyDescriptor(window, registryName);

  if (originalRegistry && (!originalRegistry.configurable || !('value' in originalRegistry))) return;
  let registry = originalRegistry?.value;
  if (registry != null && !Array.isArray(registry)) return;
  let unwatchPush;

  function showImagine(state) {
    if (state === true) return false;
    if (state?.hidden !== true) return state;

    let visible = visibleStates.get(state);
    if (!visible) {
      visible = { ...state, hidden: false };
      visibleStates.set(state, visible);
    }
    return visible;
  }

  function wrapFactory(factory, exportName) {
    return function (context, ...args) {
      const importModule = context.i;
      if (Object.hasOwn(context, 'i') || !Object.isExtensible(context) || typeof importModule !== 'function') {
        return Reflect.apply(factory, this, [context, ...args]);
      }

      Object.defineProperty(context, 'i', {
        configurable: true,
        value(id, ...importArgs) {
          const exports = Reflect.apply(importModule, context, [id, ...importArgs]);
          if (id !== layoutModule || exports?.N !== 'web_home_layout_v2') return exports;

          const readLayout = exports[exportName];
          if (typeof readLayout !== 'function') return exports;
          return Object.create(exports, {
            [exportName]: {
              value(...readArgs) {
                return showImagine(Reflect.apply(readLayout, this, readArgs));
              },
            },
          });
        },
      });

      try {
        return Reflect.apply(factory, this, [context, ...args]);
      } finally {
        delete context.i;
      }
    };
  }

  function patchChunk(packet) {
    if (!Array.isArray(packet)) return packet;
    const source = typeof packet[0] === 'string' ? packet[0] : packet[0]?.src;
    if (typeof source !== 'string') return packet;

    const url = source.split('?', 1)[0];
    if (!url.startsWith(assetPrefix) || !url.endsWith('.js')) return packet;

    let patched = packet;
    for (const [moduleId, target] of targets) {
      const index = packet.indexOf(moduleId, 1);
      if (index < 1 || (index > 1 && typeof packet[index - 1] !== 'function')) continue;
      const factory = packet[index + 1];
      if (typeof factory !== 'function') continue;
      const code = Function.prototype.toString.call(factory);
      if (!code.includes(layoutImport) || !target.markers.every(marker => code.includes(marker))) continue;

      if (patched === packet) patched = packet.slice();
      patched[index + 1] = wrapFactory(factory, target.exportName);
      targets.delete(moduleId);
    }
    return patched;
  }

  function stopWatching() {
    unwatchPush?.();
    Object.defineProperty(window, registryName, {
      configurable: true,
      enumerable: originalRegistry?.enumerable ?? true,
      writable: true,
      value: registry,
    });
  }

  function watchPush(value) {
    if (!value || typeof value.push !== 'function') return;
    const original = Object.getOwnPropertyDescriptor(value, 'push');
    if (original && (!original.configurable || !('value' in original))) return;
    if (!Object.isExtensible(value) && !original) return;

    const push = value.push;
    const wrappedPush = function (...packets) {
      const patched = packets.map(patchChunk);
      if (targets.size === 0) stopWatching();
      return Reflect.apply(push, this, patched);
    };
    Object.defineProperty(value, 'push', {
      configurable: true,
      enumerable: original?.enumerable ?? false,
      writable: true,
      value: wrappedPush,
    });
    unwatchPush = () => {
      if (value.push !== wrappedPush) return;
      if (original) Object.defineProperty(value, 'push', original);
      else delete value.push;
    };
  }

  Object.defineProperty(window, registryName, {
    configurable: true,
    enumerable: originalRegistry?.enumerable ?? true,
    get: () => registry,
    set(value) {
      unwatchPush?.();
      unwatchPush = undefined;
      registry = value;
      watchPush(value);
    },
  });

  if (Array.isArray(registry)) {
    registry.forEach((packet, index) => {
      const patched = patchChunk(packet);
      if (patched !== packet) registry[index] = patched;
    });
    if (targets.size === 0) stopWatching();
    else watchPush(registry);
  }
})();
