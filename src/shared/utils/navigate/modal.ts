export function closeModal(id?: string) {
  if (id) {
    const el = document.getElementById(id);
    if (el) {
      el.classList.add("hidden");
      el.removeAttribute("open");
    }
  } else {
    const dialogs = document.querySelectorAll("dialog[open]");
    dialogs.forEach((dialog) => {
      (dialog as HTMLDialogElement).close();
    });
  }
}

export function openModal(id: string) {
  const el = document.getElementById(id) as HTMLDialogElement | null;
  if (el?.showModal) {
    el.showModal();
  } else if (el) {
    el.classList.remove("hidden");
    el.setAttribute("open", "");
  }
}
