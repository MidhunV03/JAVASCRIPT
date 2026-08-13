const book = new Object({
    Title : "Pride and Prejudice",
    Author : "Jane Austen",
    Price : 299
});


function displayBook()
{
    console.log(`THE TITLE OF THE BOOK IS ${book.Title} AND THE AUTHOR NAME IS ${book.Author} WHICH WAS PRICED FOR $${book.Price}`);
}

displayBook()
