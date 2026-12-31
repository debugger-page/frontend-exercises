# How the browser works

**Frontend · Ep 1** · [Watch the episode](https://youtu.be/33ZThayQdeM) (Egyptian Arabic, 12 minutes, English subtitles) · [All topics](../README.md)

## The topic in one minute

Between pressing Enter and using a page, the browser goes through six steps:

| Step | What happens |
|---|---|
| **Find** | DNS turns the domain into an IP address |
| **Connect** | TCP opens a connection, TLS makes it private |
| **Ask** | An HTTP request goes out, a response comes back |
| **Build** | HTML becomes the DOM, CSS becomes the CSSOM |
| **Draw** | Style, layout, paint, composite |
| **Respond** | One main thread runs your JavaScript and answers clicks |

The steps overlap: the browser doesn't finish one before starting the next.

## Run the demos

These are the pages measured in the video. You need [Node.js](https://nodejs.org) 18 or newer, and nothing else.

```bash
cd 01-how-the-browser-works
node server.mjs
```

Open http://localhost:4321 and go through the list. Before each page, **predict** what you'll see first and after how long.
The slow files are slow on purpose; every delay is written in [`server.mjs`](server.mjs).

What we measured in Chrome 159 on a Mac, 3 runs each. Your numbers will differ a little.

| Page | Result |
|---|---|
| 2 s script in the `<head>` | First content after about 2050 ms |
| Same script with `defer` | First content after about 40 ms |
| 2 s stylesheet | First content after about 2030 ms |
| Image without dimensions | The text below jumps 286 px |
| Click during a 2 s task | The click waits about 1.8 s |

## Go deeper, free

1. MDN: [How does the Internet work](https://developer.mozilla.org/en-US/docs/Learn_web_development/Howto/Web_mechanics/How_does_the_Internet_work), [How the web works](https://developer.mozilla.org/en-US/docs/Learn_web_development/Getting_started/Web_standards/How_the_web_works), [How browsers load websites](https://developer.mozilla.org/en-US/docs/Learn_web_development/Getting_started/Web_standards/How_browsers_load_websites)
2. Chrome team: [Inside look at modern web browser](https://developer.chrome.com/blog/inside-browser-part1)
3. [High Performance Browser Networking](https://hpbn.co/)
4. [Web Browser Engineering](https://browser.engineering/)
5. [Stanford CS144](https://cs144.github.io/)
