/** Keep the document password in memory and mask entry even when a file is opened from a batch. */
export const requestPassword = () =>
  new Promise<string | undefined>((resolve) => {
    const dialog = document.createElement('dialog');
    dialog.className = 'controls m-auto border border-rule bg-paper p-6 text-ink shadow-popover';
    dialog.setAttribute('aria-label', 'Open encrypted PDF');
    const form = document.createElement('form');
    form.method = 'dialog';
    const label = document.createElement('label');
    label.textContent = 'Password for this PDF';
    const input = document.createElement('input');
    input.type = 'password';
    input.autocomplete = 'off';
    input.required = true;
    label.append(input);
    const submit = document.createElement('button');
    submit.textContent = 'Open';
    submit.value = 'open';
    const cancel = document.createElement('button');
    cancel.textContent = 'Cancel';
    cancel.type = 'button';
    cancel.onclick = () => {
      dialog.close();
    };
    form.append(label, submit, cancel);
    dialog.append(form);
    dialog.onclose = () => {
      const password = dialog.returnValue === 'open' ? input.value : undefined;
      input.value = '';
      dialog.remove();
      resolve(password);
    };
    document.body.append(dialog);
    dialog.showModal();
    input.focus();
  });
