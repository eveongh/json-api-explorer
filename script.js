// so much empty
const postList = document.getElementById("postList");

//TODO #1: Fetch and Display Posts

//TODO #1A: Use fetch() to retrieve a list of posts from https://jsonplaceholder.typicode.com/posts
async function getPosts() {
    const url = "https://jsonplaceholder.typicode.com/posts";
    
    try {
        const response = await fetch(url);
    
//TODO #1B: Convert the response to JSON
    const result = await response.json();
    console.log(result);

//TODO #1C: Dynamically render the post titles and bodies inside the #postList div
result.forEach(post =>{
    postList.innerHTML += `
    <h3>${post.title}</h3>
    <p>${post.body}</p>`;
    });

    } catch (error) {
        console.log(error);
    }
}


getPosts();

//TODO #2: Create and Send a New Post

//TODO #2A: Add a form with title and body fields
//TODO #2B: Use fetch() with the POST method to send the data as JSON to the API
//TODO #2C: Show a confirmation message with the response data

//TODO #3: Add Loading and Error States

//TODO #3A: Show a “Loading…” message while the fetch is in progress
//TODO #3B: Display an error message if the fetch fails

/* Deliverables:
    - A working fetch call that loads and displays posts
    - A functional form that submits data via POST
    - Error handling and user feedback (e.g., loading spinner or error messages)
    - Clean and well-commented JavaScript code */ 
