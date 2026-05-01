const view = document.getElementById('view');
const backBtn = document.getElementById('back');
const forwardBtn = document.getElementById('forward');
const reloadBtn = document.getElementById('reload');
const goBtn = document.getElementById('go');
const address = document.getElementById('address');

const syncAddress = () => {
  address.value = view.getURL() || address.value;
};

const navigate = async () => {
  const target = await window.browserApi.normalizeUrl(address.value);
  view.loadURL(target);
};

backBtn.addEventListener('click', () => {
  if (view.canGoBack()) view.goBack();
});

forwardBtn.addEventListener('click', () => {
  if (view.canGoForward()) view.goForward();
});

reloadBtn.addEventListener('click', () => view.reload());
goBtn.addEventListener('click', navigate);

address.addEventListener('keydown', (event) => {
  if (event.key === 'Enter') navigate();
});

view.addEventListener('did-navigate', syncAddress);
view.addEventListener('did-navigate-in-page', syncAddress);
view.addEventListener('dom-ready', syncAddress);
