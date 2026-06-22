import express from 'express';

const app = express();
const PORT = process.env.PORT;
const api = process.env.API_KEY;

app.use(express.static('public'));
app.use(express.text());


app.post('/', async (req, res) => {
    const genre = req.body;
    const url = `https://www.googleapis.com/books/v1/volumes?q=subject:${genre}&maxResults=40&key=${api}`;
    const bookResults = await getBookData(url);
    res.status(200).json(bookResults);
});

async function getBookData(url){
    try{
        const response = await fetch(url);
        if(response.ok){
            const jsonRes = await response.json();
            const items = jsonRes.items;
            const bookResults = [];
            items.forEach(item => {
                bookResults.push({
                    name: item.volumeInfo.title,
                    author: item.volumeInfo.authors?.[0],
                    image: item.volumeInfo.imageLinks?.thumbnail
                })
            });
            return bookResults;
        }else{
            throw new Error('Request Failed!!');
        }
    }catch (err){
        console.log(`Something went wrong: ${err}`);
    }
}

app.listen(PORT, () =>{
    console.log(`Server is listening on port: ${PORT}`);
})