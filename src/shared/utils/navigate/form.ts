export function submitForm(formId: string) {
  const form = document.getElementById(formId) as HTMLFormElement | null;
  if (form) {
    form.requestSubmit();
  }
}

export function submitClosestForm(element: HTMLElement) {
  const form = element.closest("form") as HTMLFormElement | null;
  if (form) {
    form.requestSubmit();
  }
}
