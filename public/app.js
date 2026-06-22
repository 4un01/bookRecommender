const dropBtn = document.getElementById('dropBtn');
const genres = document.querySelectorAll('.genres');
const submit = document.getElementById('submit');

function dropdown(){
    //Displaying the genres
    const genreSelect = document.querySelector('.genreSelect');
    if(genreSelect.style.display === 'flex'){
        genreSelect.style.display = 'none';
    }else{
        genreSelect.style.display = 'flex';
    }
}

function userSelectsGenre(){
    //Allowing the user to select a genre, and see what they selected
    const selectedGenre = document.getElementById('selectedGenre');
    genres.forEach(genre => {
        genre.addEventListener('click', () => {
            selectedGenre.textContent = genre.textContent;
            document.querySelector('.genreSelect').style.display = 'none';
        })
    })
}

async function submitGenre(){
    //Clearing any already displayed books
    document.querySelector('.booksContainer').textContent = '';

    //Allows the user to submit the genre theyve chosen and sends that genre to the server
    const selectedGenre = document.getElementById('selectedGenre').textContent;

    //Making sure multi word genres e.g Science Fiction are in the correct format (science+fiction)
    const multiWordGenre = selectedGenre.split(' ');
    let genreCorrectFormat = '';

    if(multiWordGenre.length > 1){
        const firstWord =  multiWordGenre[0].toLowerCase();
        const secondWord =  multiWordGenre[1].toLowerCase();
        genreCorrectFormat = `${firstWord}+${secondWord}`;
    }else{
        genreCorrectFormat = selectedGenre.toLocaleLowerCase();
    }
    console.log(genreCorrectFormat);
    //Sending the genres to the server
    try{
        const response = await fetch('/', {
            method: 'POST',
            headers: {'Content-Type': 'text/plain'},
            body: genreCorrectFormat
        });
        if(response.ok){
            const bookRecs = await response.json();
            await displayBooks(bookRecs);
            console.log(bookRecs);
        }else{
            console.log(`Something went wrong ${err}`);
        }
    }catch(err){
        console.log(`Something went wrong ${err}`);
    }
}

function displayBooks(bookRecs){
    //Displaying Each Book

    const booksContainer = document.querySelector('.booksContainer');
    bookRecs.forEach(object => {

        const book = document.createElement('div');
        book.className = 'book';
        booksContainer.appendChild(book);

        const thumbnail = document.createElement('img');
        thumbnail.src = object.image;
        thumbnail.className = 'thumbnail';

        const title = document.createElement('h2');
        title.textContent = object.name;
        title.className = 'title';

        const author = document.createElement('p');
        author.textContent = object.author;
        author.className = 'author';

        book.appendChild(thumbnail);
        book.appendChild(title);
        book.appendChild(author);
    })
};

dropBtn.addEventListener('click', dropdown);
userSelectsGenre();
submit.addEventListener('click', submitGenre);