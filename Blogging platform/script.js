let posts = JSON.parse(localStorage.getItem("posts")) || [];

displayPosts();

document.getElementById("blogForm").addEventListener("submit", function(e){
    e.preventDefault();

    let title = document.getElementById("title").value;
    let content = document.getElementById("content").value;

    let newPost = {
        title: title,
        content: content,
        category: document.getElementById("category").value,
        date: new Date().toLocaleString()
    };

    posts.push(newPost);

    localStorage.setItem("posts", JSON.stringify(posts));

    displayPosts();

    document.getElementById("blogForm").reset();
});

document.getElementById("search").addEventListener("input", function(){
    let searchValue = this.value.toLowerCase();

    let filtered = posts.filter(post => 
        post.title.toLowerCase().includes(searchValue)
    );

    displayFilteredPosts(filtered);
});

function displayFilteredPosts(filteredPosts){
    let container = document.getElementById("postsContainer");
    container.innerHTML = "";

    filteredPosts.forEach((post, index) => {
        container.innerHTML += `
            <div class="post">
                <h2>${post.title}</h2>
                <small>${post.date} | ${post.category}</small>
                <p>${post.content}</p>
            </div>
        `;
    });
}


function displayPosts(){
    let container = document.getElementById("postsContainer");
    container.innerHTML = "";

    posts.forEach((post, index) => {
        container.innerHTML += `
            <div class="post">
                <h2>${post.title}</h2>
                <small>${post.date} | ${post.category}</small>
                <p>${post.content}</p>
                <button onclick="editPost(${index})">Edit</button>
                <button onclick="deletePost(${index})">Delete</button>
            </div>
        `;
    });
}

function editPost(index){
    let post = posts[index];

    document.getElementById("title").value = post.title;
    document.getElementById("content").value = post.content;
    document.getElementById("category").value = post.category;

    posts.splice(index,1);
    localStorage.setItem("posts", JSON.stringify(posts));
    displayPosts();
}


function deletePost(index){
    posts.splice(index,1);
    localStorage.setItem("posts", JSON.stringify(posts));
    displayPosts();
}
