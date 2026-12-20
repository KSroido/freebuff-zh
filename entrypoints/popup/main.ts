import { browser } from 'wxt/browser';

const statusEl = document.getElementById('status')!;
const buttons = [...document.querySelectorAll<HTMLButtonElement>('button[data-mode]')];

let tabId: number | undefined;

function paint(mode: string | undefined, stats: any) {
  buttons.forEach((b) => b.classList.toggle('active', b.dataset.mode === mode));
  if (stats) {
    statusEl.textContent = `已译 ${stats.nodes} 处文本 · ${stats.collapsed} 处整句 · ${stats.attrs} 个属性 · 漏译 ${stats.missing}`;
  }
}

async function init() {
  const [tab] = await browser.tabs.query({ active: true, currentWindow: true });
  if (!tab?.id || !tab.url || !/^https:\/\/(www\.)?freebuff\.com\//.test(tab.url)) {
    statusEl.textContent = '请先打开 freebuff.com 再点这里。';
    buttons.forEach((b) => (b.disabled = true));
    return;
  }
  tabId = tab.id;
  try {
    const res = await browser.tabs.sendMessage(tabId, { type: 'fbzh:getState' });
    paint(res?.mode, res?.stats);
  } catch {
    statusEl.textContent = '页面还没加载插件，刷新一下 freebuff.com 再试。';
    buttons.forEach((b) => (b.disabled = true));
  }

  buttons.forEach((b) => {
    b.addEventListener('click', async () => {
      if (tabId == null) return;
      try {
        const res = await browser.tabs.sendMessage(tabId, { type: 'fbzh:setMode', mode: b.dataset.mode });
        paint(b.dataset.mode, res?.stats);
      } catch { /* ignore */ }
    });
  });
}

init();
