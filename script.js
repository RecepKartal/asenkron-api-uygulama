const posListDOM = document.querySelector('.post-list');
const postUI = (posts) => {
  let result = '';
  posts.forEach((post) => {
    result += `
        <li class="post-item">
          <div class="post-body">
            <span class="post-id">Post ID: <b>${post.id}</b></span>
            <strong class="post-title">${post.title}</strong>
            <p class="post-content">${post.body}</p>
          </div>
          <button class="post-button">Read More</button>
        </li>
        `;
    posListDOM.innerHTML = result;
  });
};

getData = async () => {
  const response = await fetch('https://jsonplaceholder.typicode.com/posts');
  const data = await response.json();
  postUI(data);
};
window.addEventListener('DOMContentLoaded', () => {
  getData();
});
