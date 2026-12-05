# Tracking setup (Google Sheet)

1. Go to https://sheets.new to create a blank Google Sheet. Name it something like "Baby name game".
2. In the Sheet, open **Extensions → Apps Script**.
3. Delete what's in `Code.gs` and paste in everything from [`Code.gs`](Code.gs). Click **Save**.
4. Click **Deploy → New deployment**.
   - Gear icon → **Web app**
   - Execute as: **Me**
   - Who has access: **Anyone**
   - Click **Deploy** and approve the permissions. Google warns that the app isn't verified. Click **Advanced → Go to (project name)**. It's your own script.
5. Copy the **Web app URL**. It ends in `/exec`.
6. In `index.html`, paste that URL into `const LOG_URL = "";` and push the change.

Two tabs appear in the Sheet after the first play:
- **Players**: one row per person, showing their name, how they did on the first and middle names, how many guesses they've made, and when they finished.
- **Log**: every guess, with its green/yellow pattern.

If you edit the script later, use **Deploy → Manage deployments → Edit → New version** so the URL stays the same.
