# How JavaScript runs

**Frontend · Ep 2** · [Watch the episode](https://youtu.be/JHBV4muz-x0) (Egyptian Arabic, 10 minutes, English subtitles) · [All topics](../README.md)

## The topic in one minute

- Your code in a page runs on **one thread**, one task at a time. A running function is never interrupted halfway.
- Waiting is not your code's job: the browser runs the timer or the request, then **queues** your callback.
- There are **tasks** and **microtasks**. All waiting microtasks run before the next task.
- The browser draws **between** tasks, not in the middle of one.

## Exercise: the frozen report

A page builds a report from 3000 orders. Three things are wrong:

- the whole page freezes while it works;
- "Working..." never appears;
- **Cancel** can't stop it.

**Your job:** fix all three, by editing [`app.js`](app.js) only. `signOrder` is slow on purpose, so leave it as it is.

1. Download the repo and double-click `index.html` in this folder.
2. Press **Build report**, then **Cancel**, and watch what happens.
3. Edit `app.js`, reload, and press **Check my work**.

You're done when you see four lines starting with `PASS`. The first one passes already: keep it that way.

**Before you change anything**, write down why you think the page freezes. Then see if you were right.

## Warm up: predict the output

Write your answer first, then paste each one in the browser console.

```js
console.log('A')
setTimeout(() => console.log('B'), 0)
Promise.resolve().then(() => console.log('C'))
console.log('D')
```

```js
async function load() {
  console.log('2')
  await null
  console.log('4')
}
console.log('1')
load()
console.log('3')
```

## Everything you need, free

1. MDN: [JavaScript execution model](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Execution_model)
2. MDN: [Asynchronous JavaScript](https://developer.mozilla.org/en-US/docs/Learn_web_development/Extensions/Async_JS)
3. Jake Archibald: [Tasks, microtasks, queues and schedules](https://jakearchibald.com/2015/tasks-microtasks-queues-and-schedules/)
4. web.dev: [Optimize long tasks](https://web.dev/articles/optimize-long-tasks)
5. Eloquent JavaScript: [Asynchronous programming](https://eloquentjavascript.net/11_async.html)
