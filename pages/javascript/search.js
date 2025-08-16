const searchBar = document.querySelector(".search-bar");

const bookList = document.getElementById("book-list");

async function getFilteredBooks(value) {
    if(value ==='') // to fix the bug where the books are printed twice after a the
        return; // user presses delete (when value is passed as an empty string) 

    const res = await fetch(`http://localhost:8000/api/books?filter=title&value=${value}`);
    if(!res.ok)
        {
            console.log("could not fetch");
            return;
        }

        const res2 = await fetch(`http://localhost:8000/api/books?filter=author&value=${value}`);
    if(!res2.ok)
        {
            console.log("could not fetch");
            return;
        }

    const data = await res.json();
    const data2 = await res2.json();
    const mergedBooks = data.concat(data2);

    displayBooks(mergedBooks);
}

function displayBooks(filteredBooks) {
    const htmlStrings = filteredBooks.map((book)=> {
        return `<li class="one-book">
                    <h2>${book.title}</h2>
                    <p>${book.author}</p>
                </li>`
    } ).join('');

    bookList.innerHTML = htmlStrings;


}

searchBar.addEventListener('keyup',(e)=>{
    getFilteredBooks(e.target.value);

})

async function getAllBooks(name) {

    const res = await fetch(`http://localhost:8000/api/books`);
    if(!res.ok)
        {
            console.log("could not fetch");
            return;
        }
    const data = await res.json();
    displayBooks(data);
}

getAllBooks();