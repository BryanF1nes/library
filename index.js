const form = document.querySelector('form');
const bookContainer = document.querySelector(".book-container");

const myLibrary = [];

function Book(title, author, pages, read) {
	this.id = crypto.randomUUID();
	this.title = title;
	this.author = author;
	this.pages = pages;
	this.read = read;
};

function addBookToLibrary(title, author, pages, read) {
	const book = new Book(title, author, pages, read);
	myLibrary.push(book);

	let message = `${book.title} was added to your library!`;
	return message;
};

function generateTableHead() {
	const headings = ['Title', 'Author', 'Pages', 'Read'];
	const caption = document.querySelector('caption');
	const thead = document.createElement('thead');
	const tr = document.createElement('tr');

	headings.map((heading) => {
		const th = document.createElement('th');
		th.setAttribute('scope', 'col');

		th.textContent = heading;

		tr.appendChild(th);
	});

	thead.appendChild(tr);
	caption.after(thead);

	return;
};

function generateTableBody(arr) {
	const thead = document.querySelector('thead');
	const tbody = document.createElement('tbody');
};

form.addEventListener("submit", (e) => {
	e.preventDefault();
	const formData = new FormData(form);

	const title = formData.get("title");
	const author = formData.get("author");
	const pages = formData.get("pages");
	const read = formData.get("read");

	console.log(addBookToLibrary(title, author, pages, read));
});
