const resetTimers = new WeakMap<HTMLElement, ReturnType<typeof setTimeout>>();

async function writeToClipboard(text: string): Promise<boolean> {
  if (navigator.clipboard?.writeText) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch {
      // Fall through to legacy textarea copy.
    }
  }

  try {
    const area = document.createElement('textarea');
    area.value = text;
    area.setAttribute('readonly', '');
    area.style.position = 'fixed';
    area.style.opacity = '0';
    area.style.pointerEvents = 'none';
    document.body.appendChild(area);
    area.select();
    const ok = document.execCommand('copy');
    document.body.removeChild(area);
    return ok;
  } catch {
    return false;
  }
}

function showCopiedFeedback(button: HTMLElement): void {
  const labelEl = button.querySelector<HTMLElement>('[data-copy-label]');
  const defaultLabel = button.dataset.copyDefaultLabel ?? labelEl?.textContent ?? 'Copy';
  if (!button.dataset.copyDefaultLabel) {
    button.dataset.copyDefaultLabel = defaultLabel;
  }

  const copiedLabel = button.dataset.copySuccessLabel ?? 'Copied';
  if (labelEl) {
    labelEl.textContent = copiedLabel;
  }
  button.dataset.copied = 'true';

  const existingTimer = resetTimers.get(button);
  if (existingTimer) {
    clearTimeout(existingTimer);
  }

  const timer = setTimeout(() => {
    if (labelEl) {
      labelEl.textContent = button.dataset.copyDefaultLabel ?? 'Copy';
    }
    delete button.dataset.copied;
    resetTimers.delete(button);
  }, 1800);

  resetTimers.set(button, timer);
}

document.addEventListener('click', (event) => {
  const target = event.target;
  if (!(target instanceof Element)) return;

  const button = target.closest<HTMLElement>('[data-copy-text]');
  if (!button) return;

  const text = button.dataset.copyText;
  if (!text) return;

  void writeToClipboard(text).then((copied) => {
    if (copied) {
      showCopiedFeedback(button);
    }
  });
});
