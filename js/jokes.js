let allJokes = [];

async function loadJokes() {
    const container = document.getElementById('jokesContainer');
    container.innerHTML = '<p class="text-center text-info">Fetching fresh jokes...</p>';

    try {
        const res = await fetch(
            "https://v2.jokeapi.dev/joke/Any?amount=10&safe-mode"
        );

        const data = await res.json();

        console.log(data); // DEBUG

        let jokes = [];

        if (data.jokes) {
            jokes = data.jokes; // multiple jokes
        } else {
            jokes = [data]; // fallback if single joke
        }

        if (jokes.length === 0) {
            throw new Error("No jokes returned");
        }

        allJokes = jokes;
        renderJokes(jokes);

    } catch (err) {
        console.error(err);

        container.innerHTML = `
            <div class="alert alert-danger text-center col-12">
                Failed to load jokes.<br>
                Check console (F12) for details.
            </div>`;
    }
}

function renderJokes(jokes) {
    const container = document.getElementById('jokesContainer');
    container.innerHTML = '';

    jokes.forEach(joke => {
        let jokeHTML = '';

        if (joke.type === "single") {
            jokeHTML = `<p class="card-text fs-5">${joke.joke}</p>`;
        } else {
            jokeHTML = `
                <p><strong>Setup:</strong> ${joke.setup}</p>
                <p class="text-primary"><strong>Punchline:</strong> ${joke.delivery}</p>
            `;
        }

        container.innerHTML += `
            <div class="col-md-6 col-lg-4 mb-4">
                <div class="card h-100 shadow-sm joke-card">
                    <div class="card-body">
                        <span class="badge bg-secondary mb-3">${joke.category}</span>
                        ${jokeHTML}
                    </div>
                </div>
            </div>
        `;
    });
}

// jokesearch filter
document.getElementById("jokeSearch").addEventListener("keyup", e => {
    const term = document.getElementById('jokeSearch').value.toLowerCase().trim();

    if (!term) {
        renderJokes(allJokes);
        return;
    }

    const filtered = allJokes.filter(joke => {
        if (joke.type === "single") {
            return joke.joke.toLowerCase().includes(term);
        } else {
            return (joke.setup + joke.delivery).toLowerCase().includes(term);
        }
    });

    renderJokes(filtered);
});

document.addEventListener('DOMContentLoaded', loadJokes);