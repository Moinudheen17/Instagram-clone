
const posts = [
    {
        name: "Vincent van Gogh",
        username: "vincey1853",
        location: "Zundert, Netherlands",
        avatar: "images/avatar-vangogh.jpg",
        post: "images/post-vangogh.jpg",
        comment: "just took a few mushrooms lol",
        likes: 21
    },
    {
        name: "Gustave Courbet",
        username: "gus1819",
        location: "Ornans, France",
        avatar: "images/avatar-courbet.jpg",
        post: "images/post-courbet.jpg",
        comment: "i'm feelin a bit stressed tbh",
        likes: 4
    },
    {
        name: "Joseph Ducreux",
        username: "jd1735",
        location: "Paris, France",
        avatar: "images/avatar-ducreux.jpg",
        post: "images/post-ducreux.jpg",
        comment: "gm friends! which coin are YOU stacking up today?? post below and WAGMI!",
        likes: 152
    }
]

const feedContainer = document.getElementById("feed-container")

function renderPosts() {
    let postsHTML = ""
    
    for (let i = 0; i < posts.length; i++) {
        postsHTML += `
            <article class="post">
                <div class="post-header">
                    <img class="avatar" src="${posts[i].avatar}" alt="${posts[i].name} avatar">
                    <div class="user-info">
                        <p class="name">${posts[i].name}</p>
                        <p class="location">${posts[i].location}</p>
                    </div>
                </div>
                
                <img class="post-img" src="${posts[i].post}" alt="Post by ${posts[i].name}">
                
                <div class="post-footer">
                    <div class="action-icons">
                        <img class="icon" src="images/icon-heart.png" alt="Like post">
                        <img class="icon" src="images/icon-comment.png" alt="Comment on post">
                        <img class="icon" src="images/icon-dm.png" alt="Direct message">
                    </div>
                    <p class="likes">${posts[i].likes} likes</p>
                    <p class="comment"><span class="username">${posts[i].username}</span> ${posts[i].comment}</p>
                </div>
            </article>
        `
    }
    
    feedContainer.innerHTML = postsHTML
}

renderPosts()
