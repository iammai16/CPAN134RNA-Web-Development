
// Fetch posts from the API.
fetch("https://jsonplaceholder.typicode.com/posts")

    // Check the response and parse the JSON data.
    .then(response => {

        if (!response.ok) {
            throw new Error("Failed to load posts.");
        }

        return response.json();

    })

    // Display the first 10 posts.
    .then(data => {

        let container =
            document.getElementById("postContainer");

        // Get the first 10 posts.
        let firstTenPosts = data.slice(0, 10);

        // Loop through each post.
        firstTenPosts.forEach(post => {

            // Create a card.
            let card = document.createElement("div");

            card.className = "card";

            // Create the post title.
            let title = document.createElement("h2");

            title.textContent = post.title;

            // Create the post body.
            let body = document.createElement("p");

            body.textContent = post.body;

            // Add the title and body to the card.
            card.appendChild(title);
            card.appendChild(body);

            // Add the card to the container.
            container.appendChild(card);

        });

    })

    // Handle errors.
    .catch(error => {

        console.log(error);

        document.getElementById("errorMessage").textContent =
            "Unable to load posts.";

    });
