import { useState, useEffect } from 'react';
import './App.css'

function App() {

  const API_URL = 'http://localhost:3000/api/books';
  const API_AUTH_URL = 'http://localhost:3000/auth';
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [author, setAuthor] = useState('');
  const [pseudonym, setPsuedo] = useState('');
  const [pass, setPass] = useState('');
  const [price, setPrice] = useState('');
  const [del, setDel] = useState('');
  const [token, setToken] = useState('');
  const [pub, setPub] = useState('');

  const [books, setBooks] = useState([]);

  const fetchBooks = async () => {
    try {
      const response = await fetch(API_URL);
      if (!response.ok) {
        console.error(`HTTP fetch error! Status: ${response.status}`);
        return;
      }
      const data = await response.json();
      setBooks(data);
    } catch (e) {
      console.error("Failed to fetch tasks. Is the API running?", e);
    }
  };

  const addBook = async (book) => {
    try {
      const response = await fetch(API_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(book),
      });
      if (!response.ok) {
        console.error(`HTTP POST error! Status: ${response.status}`);
        return;
      }
      const newBook = await response.json();
      setBooks(prev => [...prev, newBook]);
    } catch (e) {
      console.error("Failed to add task.", e);
    }
  };

  const addUser = async (user) => {
    try {
      const response = await fetch(`${API_AUTH_URL}/register`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(user),
      });
      if (!response.ok) {
        console.error(`HTTP POST error! Status: ${response.status}`);
        return;
      }
      const User = await response.json();
      setUser(prev => [...prev, User]);
    } catch (e) {
      console.error("Failed to add user.", e);
    }
  };

  const logUser = async (user) => {
    try {
      const response = await fetch(`${API_AUTH_URL}/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(user),
      });
      if (!response.ok) {
        console.error(`HTTP POST error! Status: ${response.status}`);
        return;
      }
      const data = await response.json(); 
     
      const { token, message } = data;

      setToken(token);

      console.log(`Login successful: ${message}`);
    } catch (e) {
      console.error("Failed to get user.", e);
    }
  };

  const removeBook = async (title) => {
    try {
      const response = await fetch(`${API_URL}/${title}`, {
        method: 'DELETE',
      });
      if (!response.ok) {
        console.error(`HTTP DELETE error! Status: ${response.status}`);
        return;
      }
      setBooks(prev => prev.filter(book => book.title !== title));
      fetchBooks();
    } catch (e) {
      console.error("Failed to remove book.", e);
    }
  };

  useEffect(() => {
    fetchBooks();
  }, []);

  return (
    <>
      <button
        style={{
          border: '2px solid #646cff',
          position: 'absolute',
          top: '16px',
          right: '16px',
          borderRadius: '8px',
          padding: '0.5em 0.8em',
          background: '#ffffff00',
          cursor: 'pointer',
          display: pub ? 'none' : 'block'
        }}
        onClick={() => setPub('true')}
        >Publish </button>
      <h1>Re-Books</h1>
      <div style={{ display: pub ? 'block' : 'none' }}>
        <div style={{ display: token ? 'none' : 'block' }}>
          <h2 >
            Get Published ! Login/Register Here
          </h2>

          <form >
            <input
              type="text"
              placeholder="pseudonym"
              required
              value={pseudonym}
              onChange={e => setPsuedo(e.target.value)}
            />

            <input
              type="password"
              placeholder="Password"
              required
              value={pass}
              onChange={e => setPass(e.target.value)}
            />

          </form>
          <br />
          <button
            onClick={() => logUser({ pseudonym, pass })}
          >
            Log In
          </button>
          <br /><br />
          <div className="text-center">
            <button
              onClick={() => addUser({ pseudonym, pass })}
            >
              Register
            </button>
            <br /><br />
          </div>
        </div>
      </div>
      <div style={{ display: token ? 'block' : 'none' }}>
        <div >
          <h2 >
            Publish Your New Book !
          </h2>

          <form onSubmit={e => {
            e.preventDefault();
            addBook({ title, description, author, price });
          }}>


            <input
              type="text"
              placeholder="Title"
              required
              value={title}
              onChange={e => setTitle(e.target.value)}
            />
            <br />
            <textarea
              rows="3"
              placeholder="Description"
              required
              value={description}
              onChange={e => setDescription(e.target.value)}
            />
            <br />
            <input
              type="text"
              placeholder="Author"
              required
              value={author}
              onChange={e => setAuthor(e.target.value)}
            />

            <input
              type="number"
              step="10"
              placeholder="Price (e.g. R129.99)"
              required
              value={price}
              onChange={e => setPrice(e.target.value)}
            />

            <button
              type="submit"
            >
              Save Book
            </button>

          </form>


        </div>
      </div>
      <div style={{ display: token ? 'block' : 'none' }}>
        <input
          type="text"
          placeholder="SKU-Number"
          required
          value={del}
          onChange={e => setDel(e.target.value)}
          
        />

        <button
          onClick={() => removeBook(del)}>Remove A Book</button>
      </div>
      <div className="books">
        <h2>Book Collection</h2>
        {books.map((books, index) => (
          <div key={books.id || index}>
            <strong>Title:</strong> {books.title}<br />
            <strong>Description:</strong> {books.description}<br />
            <strong>Author:</strong> {books.author}<br />
            <strong>Price:</strong> {books.price}<br />
            <strong>SKU:</strong> {books.SKU}<br />
            {'<------------------------------------------------>'}
          </div>
        ))}
        <h2>Books</h2>
        {/* {books.map((item, index) => (
          <div key={index}>{item}</div>
        ))} */}
      </div>
    </>
  )
}

export default App
