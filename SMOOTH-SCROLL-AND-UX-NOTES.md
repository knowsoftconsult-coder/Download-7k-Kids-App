# Smooth scrolling & UX fixes (Download-7k-Kids-App)

## 1. Why scrolling felt heavy
- Large photo backgrounds (`bg-team.png`, theme images) were set with `background-attachment: scroll`.
- On every scroll, the browser re-composited those large images with the content → janky / heavy feel.

## 2. What we changed
- Background is now **fixed** (`background-attachment: fixed`).
- A `body::before` fixed layer holds the picture so main UI can scroll independently.
- Activity **wheel label fonts** increased (~10–11px → ~14–15px).
- **Word search** “find these words” chips use dark blue-gray + cyan border + white text (not white-on-white).
- Word grid cells enlarged; board gets a larger play area.
- **Wrong password** shows an inline red banner under the login form (and still alerts).

## 3. Trial & subscription (this Download app)
The **standalone** server (`server/local-api.js`) currently returns:

- `premium: true`
- `trialActive: true`
- `allowed: true`
- `standalone: true`
- `daysLeft: 36500`

So **this packaged Download-7k-Kids-App does not enforce a trial cutoff or Paystack subscription** in local/offline mode — everyone is treated as premium.

The **hosted 7K Kids web app** (main `7k-kids` repo / production) does implement:

1. Device trial via `/api/trial/start` + `deviceId` in localStorage  
2. Access check via `/api/access/status`  
3. Paywall modal when trial ends (`showPaywall`)  
4. Paystack payment for premium (parent dashboard / paywall buttons)  
5. Typical config: trial length from `TRIAL_MS` env (often 1 hour device-bound in production notes), then subscribe (e.g. ~$50/year per messaging in UI)

If you need the Download app to enforce the same trial + Paystack flow, the standalone `local-api.js` stubs must be replaced with the real trial/billing routes from the full server.
