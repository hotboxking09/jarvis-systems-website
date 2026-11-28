/* Dedicated one-connection worker; artifacts must be staged separately. */
"use strict";
try {
  importScripts("/assets/nova-console/wasm_exec.js");
  const runtime = new self.Go();
  WebAssembly.instantiateStreaming(fetch("/assets/nova-console/console.wasm"), runtime.importObject)
    .then(({ instance }) => runtime.run(instance))
    .catch(() => self.postMessage({ kind: "refused" }));
} catch {
  self.postMessage({ kind: "refused" });
}
