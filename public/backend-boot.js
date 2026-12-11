// Runs before script.js. The "new day / week / month" dates now come from the
// database, so remove this browser's old copies (backend-sync.js restores them).
[
  "revenueLastResetWeek",
  "lastResetDay",
  "lastResetMonth",
  "lastResetSixMonths",
  "lastResetYear",
].forEach((key) => localStorage.removeItem(key));
