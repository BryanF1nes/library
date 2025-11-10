const form = document.querySelector('form');
const bookContainer = document.querySelector(".book-container");
const closeModal = document.querySelector('.close');
const addBook = document.querySelector('button');

const myLibrary = [];

class Book {
	constructor(title, author, pages, read) {
		this.id = crypto.randomUUID();
		this.title = title;
		this.author = author;
		this.pages = pages;
		this.read = read;
	}

}

function checkTitleLength(word) {
	let MAX_LENGTH = 24;
	if (word.length > MAX_LENGTH) {
		return word.substring(0, MAX_LENGTH - 3) + '...';
	} else {
		return word;
	}
};

function removeBookFromLibrary(id) {
	const index = myLibrary.findIndex((book) => book.id === id);
	if (index !== -1) {
		myLibrary.splice(index, 1);
		generateTable();
	}
};

function addBookToLibrary(title, author, pages, read) {
	const bookAdded = document.querySelector('.book-added');
	const book = new Book(title, author, pages, read);
	myLibrary.push(book);

	bookAdded.classList.remove('hidden');
	let message = `${book.title} was added to your library!`;
	bookAdded.textContent = message;

	setTimeout(() => {
		bookAdded.classList.add('hidden');
	}, 3000);

};

function generateTableBody(arr) {
	const tbody = document.querySelector('tbody');
	const caption = document.querySelector('caption');
	tbody.innerHTML = ``;

	caption.textContent = `Total Books: ${myLibrary.length}`;

	arr.forEach((book) => {
		const tr = document.createElement('tr');
		tr.setAttribute('id', book.id);

		const titleEl = document.createElement('td');
		titleEl.textContent = checkTitleLength(book.title);

		const authorEl = document.createElement('td');
		authorEl.textContent = book.author;

		const pagesEl = document.createElement('td');
		pagesEl.textContent = book.pages;

		const readEl = document.createElement('td');
		readEl.textContent = `${book.read ? 'Read' : 'Not Read'}`;
		readEl.addEventListener('click', () => {
			if (!book.read) {
				book.read = "on"
				return readEl.textContent = 'Read';
			} else {
				book.read = null;
				return readEl.textContent = 'Not Read';
			}
		});

		const removeEl = document.createElement('td');
		const removeBtn = document.createElement('button');
		removeBtn.textContent = 'Remove';
		removeEl.appendChild(removeBtn);

		removeBtn.addEventListener('click', (e) => {
			const rowId = e.target.parentNode.parentNode.id;
			removeBookFromLibrary(rowId);
		});

		tr.append(titleEl, authorEl, pagesEl, readEl, removeEl);
		tbody.appendChild(tr);
	});
};

function generateTable() {
	generateTableBody(myLibrary);

	return;
};

form.addEventListener("submit", (e) => {
	e.preventDefault();
	const formData = new FormData(form);

	const title = formData.get("title");
	const author = formData.get("author");
	const pages = formData.get("pages");
	const read = formData.get("read");

	addBookToLibrary(title, author, pages, read);
	generateTable();

	e.target.reset();

	const modal = document.querySelector('.screen-container');
	modal.classList.add('hidden');
});

closeModal.addEventListener("click", () => {
	const modal = document.querySelector('.screen-container');
	modal.classList.add('hidden');
});

addBook.addEventListener("click", () => {
	const modal = document.querySelector('.screen-container');
	modal.classList.remove('hidden');
});
