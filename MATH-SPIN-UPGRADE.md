# 7k Kid – Math Spin Upgrade Pack

## Confirmed features

1. **Question bank download / upload as text**
   - Admin page: **Download as text (.txt)** or **Download as JSON**
   - Edit offline, then **Upload text/JSON** to restore/merge
   - Sample files: `public/data/math-spin-questions.txt` and `.json`

2. **Admin can edit questions and attach pictures**
   - Open `admin/math-spin-admin.html` in the browser (or embed `math-spin-admin.js`)
   - Edit question text, A–D options, correct answer, age 7–16
   - **Choose picture** per question (stores as data URL) or paste an image URL
   - **Save bank** → stored locally and used by Math Spin on the next trial

3. **Question displays boldly above the spinning wheel**
   - A prominent panel (`#math-spin-question-panel`) sits **above the wheel**
   - Large bold question text + points badge
   - If the question has a picture (`imageUrl`), the **picture is shown in that same panel** for the duration of the question
   - Optional formula line under the question

4. **Wheel / answers (from previous upgrade)**
   - Fixed 20 segments; treated slices stay empty (not removed)
   - Glass answer buttons; “Is that your final answer?”; green/red after Submit
   - 3–5 questions left unasked when trial ends
   - Spin sound while spinning

## Install into your repo

Copy into [Download-7k-Kids-App](https://github.com/knowsoftconsult-coder/Download-7k-Kids-App):

| This pack | Repo path |
|-----------|-----------|
| `public/js/math-spin-game.js` | `public/js/math-spin-game.js` |
| `public/data/math-spin-questions.json` | `public/data/math-spin-questions.json` |
| `public/data/math-spin-questions.txt` | `public/data/math-spin-questions.txt` |
| `admin/math-spin-admin.js` | `admin-only/math-spin-admin.js` (or `public/admin/`) |
| `admin/math-spin-admin.html` | `admin-only/math-spin-admin.html` |
| `main.js` | `main.js` (taskbar uses root `icon.ico` / 7k icon) |

Rebuild the desktop installer after updating `main.js` and your 7k `icon.ico`.

## Admin quick start

1. Open `admin/math-spin-admin.html` (serve the folder or open via your standalone admin app).
2. Click **Download as text (.txt)** → edit in Notepad.
3. **Upload** the edited file.
4. Or use the on-screen editor: add questions, attach pictures, set ages, **Save bank**.
5. Start Math Spin as a kid — the bold question (and picture if any) appears **above the wheel**.

## Text bank format (.txt)

```
Q: What is 8 + 7?
A: 14
B: 15
C: 16
D: 13
ANSWER: 15
AGE: 7-12
IMAGE: https://example.com/pic.png
FORMULA: optional
SUBJECT: math
```

Blank line between questions.
