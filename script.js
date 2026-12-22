const $ = id => document.getElementById(id);
let list = [], i = 0, score = 0, wrong = [], locked = false;

[...new Set(QUESTIONS.map(x => x.t))].forEach(t => {
  const o = document.createElement('option');
  o.value = o.textContent = t;
  $('topic').append(o);
});

const shuffle = a => {
  a = [...a];
  for (let k = a.length - 1; k > 0; k--) {
    const j = Math.floor(Math.random() * (k + 1));
    [a[k], a[j]] = [a[j], a[k]];
  }
  return a;
};
const getBest = () => { try { return localStorage.getItem('quizBest'); } catch (e) { return null; } };
const saveBest = p => { try { if (p > (+getBest() || 0)) localStorage.setItem('quizBest', p); } catch (e) {} };
const show = id => ['start', 'quiz', 'result'].forEach(s => $(s).hidden = s !== id);

function start() {
  const topic = $('topic').value, n = $('count').value;
  const pool = QUESTIONS.filter(x => topic === 'all' || x.t === topic);
  list = shuffle(pool).slice(0, n === 'all' ? pool.length : +n);
  i = 0; score = 0; wrong = [];
  show('quiz'); render();
}

function render() {
  locked = false;
  const q = list[i];
  $('progress').textContent = `Question ${i + 1} of ${list.length}: ${q.t}`;
  $('bar').style.width = (i / list.length * 100) + '%';
  $('question').textContent = q.q;
  $('feedback').hidden = true;
  $('next').hidden = true;
  $('options').innerHTML = '';
  q.o.forEach((text, k) => {
    const b = document.createElement('button');
    b.textContent = text;
    b.onclick = () => pick(k, b);
    $('options').append(b);
  });
}

function pick(k, btn) {
  if (locked) return;
  locked = true;
  const q = list[i];
  [...$('options').children].forEach((b, j) => { b.disabled = true; if (j === q.a) b.classList.add('right'); });
  if (k === q.a) score++; else { btn.classList.add('wrong'); wrong.push(q); }
  $('feedback').textContent = (k === q.a ? 'Correct. ' : 'Not quite. ') + q.e;
  $('feedback').hidden = false;
  $('next').textContent = i + 1 < list.length ? 'Next question' : 'See score';
  $('next').hidden = false;
  $('next').focus();
}

function finish() {
  const p = Math.round(score / list.length * 100);
  saveBest(p);
  show('result');
  $('score').textContent = `${score} / ${list.length} (${p}%)`;
  $('best').textContent = getBest() ? `Your best score: ${getBest()}%` : '';
  $('review').innerHTML = '';
  wrong.forEach(q => {
    const li = document.createElement('li');
    li.textContent = `${q.q} Answer: ${q.o[q.a]}`;
    $('review').append(li);
  });
  $('reviewBox').hidden = !wrong.length;
}

$('go').onclick = start;
$('next').onclick = () => (++i < list.length ? render() : finish());
$('again').onclick = () => show('start');
