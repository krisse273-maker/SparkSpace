// ============================
// FILTER FUNCTIONALITY
// ============================
const filterButtons = document.querySelectorAll('.filters button');

function filterPosts(category) {
    const posts = document.querySelectorAll('.post');
    posts.forEach(post => {
        if (category === 'all' || post.getAttribute('data-category') === category) {
            post.style.display = 'block';
        } else {
            post.style.display = 'none';
        }
    });
}

filterButtons.forEach(button => {
    button.addEventListener('click', () => {
        const category = button.getAttribute('data-category');
        filterPosts(category);
    });
});

// ============================
// USER ALIAS (Random SparkUserXXX)
// ============================
let userAlias = `SparkUser${Math.floor(Math.random() * 9000 + 1000)}`;

// ============================
// NEW POST FUNCTIONALITY
// ============================
const postButton = document.getElementById('post-button');
const postTitle = document.getElementById('post-title');
const postContent = document.getElementById('post-content');
const postCategory = document.getElementById('post-category');
const feed = document.querySelector('.feed');
const postAnonymous = document.getElementById('post-anonymous');

postButton.addEventListener('click', () => {
    const title = postTitle.value.trim();
    const content = postContent.value.trim();
    const category = postCategory.value;

    if (!title || !content) {
        alert("Please fill in both title and content!");
        return;
    }

    const author = postAnonymous.checked ? "Anonymous" : userAlias;

    const newPost = document.createElement('article');
    newPost.classList.add('post');
    newPost.setAttribute('data-category', category);
    newPost.setAttribute('data-author', author);
    newPost.innerHTML = `
        <h2>${title}</h2>
        <p>${content}</p>
        <p class="post-author">Posted by: ${author}</p>
        <div class="comments">
            <p><strong>Comments:</strong></p>
            <ul></ul>
            <input type="text" placeholder="Write a comment...">
        </div>
    `;

    feed.prepend(newPost);
    addCommentListener(newPost);

    postTitle.value = '';
    postContent.value = '';
    postCategory.value = 'art';
    postAnonymous.checked = false;
});

// ============================
// COMMENTS FUNCTIONALITY
// ============================
function addCommentListener(post) {
    const input = post.querySelector('.comments input');
    const ul = post.querySelector('.comments ul');

    input.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            const text = input.value.trim();
            if (text) {
                const li = document.createElement('li');
                li.textContent = text;
                ul.appendChild(li);
                input.value = '';
            }
        }
    });
}

document.querySelectorAll('.post').forEach(post => addCommentListener(post));

const observer = new MutationObserver(mutations => {
    mutations.forEach(mutation => {
        mutation.addedNodes.forEach(node => {
            if (node.classList && node.classList.contains('post')) {
                addCommentListener(node);
            }
        });
    });
});

observer.observe(feed, { childList: true });

// ============================
// HAMBURGER DROPDOWN MENU
// ============================
const hamburger = document.getElementById('hamburger');
const dropdownMenu = document.getElementById('dropdown-menu');

hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    dropdownMenu.style.display = dropdownMenu.style.display === 'block' ? 'none' : 'block';
});

document.querySelectorAll('.menu-link').forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        const section = link.getAttribute('data-section');
        alert(`Navigating to: ${section}`);
        dropdownMenu.style.display = 'none';
        hamburger.classList.remove('active');
    });
});

// ============================
// VOTE FUNCTIONALITY
// ============================
const voteYesBtn = document.getElementById('vote-yes');
const voteNoBtn = document.getElementById('vote-no');
const voteResults = document.querySelector('.vote-results');

let votesYes = parseInt(localStorage.getItem('voteYes')) || 0;
let votesNo = parseInt(localStorage.getItem('voteNo')) || 0;

// Visa resultat direkt
function updateVoteDisplay() {
    voteResults.textContent = `Yes: ${votesYes} | No: ${votesNo}`;
}

updateVoteDisplay();

function vote(type) {
    const hasVoted = localStorage.getItem('hasVoted') === 'true';
    if (hasVoted) {
        alert("You have already voted!");
        return;
    }

    if (type === 'yes') {
        votesYes++;
        localStorage.setItem('voteYes', votesYes);
    } else {
        votesNo++;
        localStorage.setItem('voteNo', votesNo);
    }

    localStorage.setItem('hasVoted', 'true');
    updateVoteDisplay();
}

if (voteYesBtn) voteYesBtn.addEventListener('click', () => vote('yes'));
if (voteNoBtn) voteNoBtn.addEventListener('click', () => vote('no'));