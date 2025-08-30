export function registerSW() {
  window.addEventListener("load", () => {
    if ("serviceWorker" in navigator) {
      navigator.serviceWorker.register("/sw.js", { scope: "/" })
        .then(function () {
          console.log("Service Worker Registrado");
        })
        .catch(error => {
          console.warn("Erro ao registar service worker" + error);
        });
      navigator.serviceWorker.ready.then(function (registration) {
        console.log("Service Worker Pronto");
        registration.update();
      })
    }
  })
}