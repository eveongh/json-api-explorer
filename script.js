// so much empty
const postList = document.getElementById("postList");
const postForm = document.getElementById("postForm");
const url = "https://jsonplaceholder.typicode.com/posts";
const fetchButton = document.getElementById("fetchButton");

//TODO #1: Fetch and Display Posts

//TODO #1A: Use fetch() to retrieve a list of posts from https://jsonplaceholder.typicode.com/posts
async function getPosts() {
    try{

//TODO #3A: Show a “Loading…” message while the fetch is in progress
    postList.innerHTML = "Loading...";
    const response = await fetch(url); 

//TODO #1B: Convert the response to JSON
    const result = await response.json();
    postList.innerHTML=""; //clears loading msg

//TODO #1C: Dynamically render the post titles and bodies inside the #postList div
result.forEach(post =>{
    postList.innerHTML += `
    <h3>${post.title}</h3>
    <p>${post.body}</p>`;
    });

//TODO #3B: Display an error message if the fetch fails
    } catch (error) {
        document.getElementById("error").innerHTML = "Error loading posts"
        console.log(error);
    }
}

fetchButton.addEventListener("click",getPosts);

//TODO #2: Create and Send a New Post
//TODO #2A -- SEE HTML FILE
//TODO #2B: Use fetch() with the POST method to send the data as JSON to the API
postForm.addEventListener("submit", async (event) => {
    event.preventDefault();

    const title = document.getElementById("titleInput").value;
    const body = document.getElementById("bodyInput").value;

    try{
        const response = await fetch(
            "https://jsonplaceholder.typicode.com/posts", {
            method: "POST",
            headers: {
            "Content-Type": "application/json"
            },
            body: JSON.stringify({
                title: title,
                body: body
            })
    }
);
        const result = await response.json();

//TODO #2C: Show a confirmation message with the response data
    document.getElementById("formSuccess").innerHTML=
    `<p>Post submitted!</p>
    <p>Title: ${result.title}</p>
    <p>Body: ${result.body}</p>`;

    document.getElementById("formError").textContent="";
    console.log(result);
} catch (error) {
    document.getElementById("formError").textContent=
    "Failed to submit post"
    console.log(error);
    }
});


/* Deliverables:
    - A working fetch call that loads and displays posts
    - A functional form that submits data via POST
    - Error handling and user feedback (e.g., loading spinner or error messages)
    - Clean and well-commented JavaScript code */ 
