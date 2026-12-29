// Clickjacking guard: show nothing if another page has put the app in a frame.
// Hosts that read _headers also block framing before the page loads.
if (window.top !== window.self) document.documentElement.style.display = 'none';
