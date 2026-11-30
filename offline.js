if ('serviceWorker' in navigator) {
  navigator.serviceWorker.register('./service-worker.js', { updateViaCache: 'none' }).catch((error) => {
    console.error('Quennance could not prepare offline access.', error);
  });
}
