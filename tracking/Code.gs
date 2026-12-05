// Google Apps Script: receives game events and writes them to this spreadsheet.
// Setup: see tracking/SETUP.md
//
// "Log" tab     = every event (start, guess, solved, missed, finished, shared)
// "Players" tab = one row per player, updated as they play

function doPost(e) {
  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    const d = JSON.parse(e.postData.contents);
    const ss = SpreadsheetApp.getActiveSpreadsheet();
    const now = new Date();

    const log = sheet_(ss, "Log", ["Time", "Player", "Session", "Event", "Board", "Guess", "Attempt", "Pattern"]);
    log.appendRow([now, d.name || "", d.sid || "", d.event || "", d.board || "", d.guess || "", d.attempt || "", d.pattern || ""]);

    const p = sheet_(ss, "Players", ["Player", "Session", "Started", "Last seen", "First name", "Middle name", "Guesses so far", "Finished", "Shared"]);
    const sids = p.getRange(2, 2, Math.max(p.getLastRow() - 1, 1), 1).getValues().map(r => r[0]);
    let row = sids.indexOf(d.sid) + 2;
    if (row < 2) {
      p.appendRow([d.name || "", d.sid || "", now, now, "playing", "", 0, "", ""]);
      row = p.getLastRow();
    }
    const set = (col, v) => p.getRange(row, col).setValue(v);
    set(1, d.name || "");
    set(4, now);
    const col = d.board === "Middle name" ? 6 : 5;
    if (d.event === "guess") {
      set(7, (Number(p.getRange(row, 7).getValue()) || 0) + 1);
      if (d.board === "Middle name" && !p.getRange(row, 6).getValue()) set(6, "playing");
    }
    if (d.event === "solved") set(col, "solved in " + d.attempt);
    if (d.event === "missed") set(col, "missed");
    if (d.event === "finished") set(8, now);
    if (d.event === "shared") set(9, "yes");
  } finally {
    lock.releaseLock();
  }
  return ContentService.createTextOutput("ok");
}

function doGet() {
  return ContentService.createTextOutput("Baby name game logger is running.");
}

function sheet_(ss, name, headers) {
  let sh = ss.getSheetByName(name);
  if (!sh) {
    sh = ss.insertSheet(name);
    sh.appendRow(headers);
    sh.setFrozenRows(1);
    sh.getRange(1, 1, 1, headers.length).setFontWeight("bold");
  }
  return sh;
}
