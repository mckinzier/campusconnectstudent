const events = [
    { title: "Spring Semester Kickoff", location: "Student Center", date: "April 1" },
    { title: "Hackathon", location: "Library", date: "April 2" },
    { title: "Open Mic Night", location: "Campus Cafe", date: "April 3" },
    { title: "Intramural Basketball Finals", location: "Gymnasium", date: "April 4" },
    { title: "Music Night", location: "Student Center", date: "April 5" },
    { title: "Career Fair", location: "Main Hall", date: "April 6" },
    { title: "Yoga in the Park", location: "Campus Lawn", date: "April 7" },
    { title: "Computer Science Workshop", location: "Tech Building", date: "April 8" },
    { title: "Movie Night", location: "Auditorium", date: "April 9" },
    { title: "Art Show", location: "Gallery", date: "April 10" },
    { title: "Guest Speaker: Cybersecurity", location: "Lecture Hall A", date: "April 11" },
    { title: "Poetry Slam", location: "Campus Cafe", date: "April 12" },
    { title: "Club Fair", location: "Quad", date: "April 13" },
    { title: "Volleyball Tournament", location: "Gymnasium", date: "April 14" },
    { title: "Photography Walk", location: "Campus Grounds", date: "April 15" },
    { title: "Study Session Night", location: "Library", date: "April 16" },
    { title: "Trivia Night", location: "Student Center", date: "April 17" },
    { title: "Coding Competition", location: "Tech Building", date: "April 18" },
    { title: "Spring Festival", location: "Campus Lawn", date: "April 19" },
    { title: "Dance Workshop", location: "Recreation Center", date: "April 20" },
    { title: "Board Game Night", location: "Student Lounge", date: "April 21" },
    { title: "Environmental Awareness Day", location: "Quad", date: "April 22" },
    { title: "Resume Workshop", location: "Career Center", date: "April 23" },
    { title: "Live Band Performance", location: "Outdoor Stage", date: "April 24" },
    { title: "E-Sports Tournament", location: "Gaming Lab", date: "April 25" },
    { title: "Fitness Bootcamp", location: "Gym", date: "April 26" },
    { title: "Senior Showcase", location: "Auditorium", date: "April 27" },
    { title: "Finals Prep Session", location: "Library", date: "April 28" },
    { title: "Karaoke Night", location: "Campus Cafe", date: "April 29" },
    { title: "End of Month Celebration", location: "Student Center", date: "April 30" }
];

const list = document.getElementById("eventList");

function render(data) {
    list.innerHTML = "";
    data.forEach(e => {
        list.innerHTML += `
        <li class="list-group-item">
            <strong>${e.title}</strong> - ${e.date} @ ${e.location}
        </li>`;
    });
}

render(events);

// search filter
document.getElementById("search").addEventListener("keyup", e => {
    const val = e.target.value.toLowerCase();
    const filtered = events.filter(ev =>
        ev.title.toLowerCase().includes(val)
    );
    render(filtered);
});