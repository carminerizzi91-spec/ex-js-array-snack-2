const books = [
  { 
	  title: "React Billionaire", 
	  pages: 250, 
	  author: {
		  name: 'Alice',
		  age: 35
	  },
	  available: false,
	  price: '101€',
	  tags: ['advanced', 'js', 'react', 'senior']
  },
  { 
	  title: "Advanced JS", 
	  pages: 500, 
	  author: {
		  name: 'Bob',
		  age: 20
	  },
	  available: true,
	  price: '25€',
	  tags: ['advanced', 'js', 'mid-senior']
  },
  { 
	  title: "CSS Secrets", 
	  pages: 320, 
	  author: {
		  name: 'Alice',
		  age: 17
	  },
	  available: true,
	  price: '8€',
	  tags: ['html', 'css', 'junior']
  },
  { 
	  title: "HTML Mastery", 
	  pages: 200, 
	  author: {
		  name: 'Charlie',
		  age: 50
	  },
	  available: false,
	  price: '48€',
	  tags: ['html', 'advanced', 'junior', 'mid-senior']
  },
];

function somma(a, b){
    return a+b;
}

const longBooks = books.filter(book => book.pages > 300);

const longBooksTitles = longBooks.map(book => book.title);

console.log(longBooksTitles);

//snack-2

const availableBooks = books.filter(book => book.available);

const discountedBooks = availableBooks.map(book => {
    const numericPrice = parseFloat(book.price);
    const discountedPrice = (numericPrice*0.8).toFixed(2);

    return{...book, price: `${discountedPrice}€`
    }
});

const fullPricedBook = discountedBooks.find(book => {
    const numericPrice = parseFloat(book.price);
    return Number.isInteger(numericPrice);
})

console.log(fullPricedBook);

//snack 3
const authors = books.map(book => book.author);
const areAuthorsAdults = authors.every(author => author.age >= 18);

authors.sort((a,b)=>{
    if(areAuthorsAdults){
        return a.age - b.age;
    }else {
        return b.age - a.age;
    }
});

console.log(authors)