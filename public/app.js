const postsURL = 'https://jsonplaceholder.typicode.com/posts?_limit=6';
const list = document.querySelector('#posts');
const loading = document.querySelector('#loading');
const alert = document.querySelector('#message');

function showMessage(message) {
  alert.textContent = message;
  alert.hidden = false;
}

function renderPost(post) {
  const article = document.createElement('article');
  const heading = document.createElement('h2');
  const body = document.createElement('p');

  heading.textContent = post.title;
  body.textContent = post.body;
  article.append(heading, body);

  return article;
}

try {
  const response = await fetch(postsURL);

  if (response.status === 403) {
    showMessage('Ошибка 403. Доступ запрещён.');
  } else if (!response.ok) {
    showMessage(`Не удалось загрузить публикации. Код ответа ${response.status}.`);
  } else {
    const posts = await response.json();
    list.replaceChildren(...posts.map(renderPost));
  }
} catch {
  showMessage('Не удалось загрузить публикации. Проверьте подключение и обновите страницу.');
} finally {
  loading.hidden = true;
  list.setAttribute('aria-busy', 'false');
}
