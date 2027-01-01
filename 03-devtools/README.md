# DevTools

**Frontend · Ep 3** · [Watch the episode](https://youtu.be/iPS26XNymRM) (Egyptian Arabic, 12 minutes, English subtitles) · [All topics](../README.md)

## The topic in one minute

Every tab answers one question. Start from the complaint, turn it into a question, open the tab, and find the **evidence** before you touch the code.

| Complaint | Question | First tab |
|---|---|---|
| It looks wrong | Why does it look like this? | Elements |
| Nothing happens | Did the page complain? | Console |
| Something didn't arrive, or arrived wrong | What was sent, and what came back? | Network |
| Wrong result, no error | What does my code do at this line? | Sources |
| Only one user has it | What does this browser remember? | Application |
| It's slow | Where did the time go? | Performance |

It's a starting point, not a law: the evidence may send you to another tab.

## Exercise: the broken booking page

Six people complained:

1. "There is a huge gap between the title and my tickets."
2. "I can't choose a time. The list is empty."
3. "The poster doesn't show."
4. "The total is wrong. My tickets cost 500."
5. "My friend sees an offer at the top. I don't, and I never closed it." (You are this visitor: the page saved something last time.)
6. "Typing my name is slow."

**Your job:** find the cause of each one with DevTools, then fix it in [`app.js`](app.js) or [`style.css`](style.css).

1. Download the repo and double-click `index.html` in this folder.
2. For each complaint, write down the question, the tab and the evidence **before** you change the code.
3. Fix it, reload, and press **Check my work**.

You're done when you see six lines starting with `PASS`.

**Stuck?** Go back to the question: what exactly do I want to know? The right question takes you to the right tab.

## Everything you need, free

1. Chrome: [DevTools overview](https://developer.chrome.com/docs/devtools/overview)
2. Chrome: [Debug JavaScript](https://developer.chrome.com/docs/devtools/javascript)
3. Chrome: [Inspect network activity](https://developer.chrome.com/docs/devtools/network)
4. Chrome: [Analyze runtime performance](https://developer.chrome.com/docs/devtools/performance)
5. MIT Missing Semester: [Debugging and profiling](https://missing.csail.mit.edu/2020/debugging-profiling/)
