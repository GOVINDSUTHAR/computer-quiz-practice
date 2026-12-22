# Computer Quiz Practice

A small, free MCQ practice app for computer instructor and IT exams. Pick a topic, answer the questions, and read a short explanation after every answer. At the end you get your score and a list of the answers to revise.

**Live demo:** https://govindsuthar.github.io/computer-quiz-practice/ (works after you turn on GitHub Pages)

## Features
- Topics: Computer Fundamentals, Data Structures, Networking, DBMS, Operating System, Programming, Security
- Choose 5, 10 or all questions per round, in random order
- Instant right/wrong feedback with an explanation
- Score, best score (saved in your browser) and a revision list
- Works on mobile, supports dark mode, no installs needed

## Tech
HTML, CSS and plain JavaScript. No frameworks and no build step.

## Run it locally
Download the files and open `index.html` in any browser.

## Add your own questions
Open `questions.js` and add an item to the list:

```js
{t:"Topic name", q:"Your question?", o:["A","B","C","D"], a:1, e:"Why the answer is right."}
```
`a` is the position of the correct option, starting from 0.

## Deploy on GitHub Pages
1. Push these files to a public repository.
2. Go to **Settings > Pages**.
3. Under **Build and deployment**, choose **Deploy from a branch**, pick `main` and `/ (root)`, then **Save**.
4. Wait 1-2 minutes. Your site will be live at `https://<your-username>.github.io/<repo-name>/`.

## Author
Govind Suthar | [GitHub](https://github.com/GOVINDSUTHAR) | [LinkedIn](https://www.linkedin.com/in/govindsuthar/) | mr.govindsuthar@gmail.com
