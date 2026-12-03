export function pushPreviousView(history, currentView) {
  if (currentView !== null && currentView !== undefined) history.push(currentView);
}

export function popPreviousView(history) {
  return history.length ? history.pop() : null;
}
