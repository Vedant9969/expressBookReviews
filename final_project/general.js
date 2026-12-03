
const axios = require('axios');

const BASE_URL = 'http://localhost:5000';

// Retrieve all available books
async function getAllBooks() {
    try {
        const response = await axios.get(`${BASE_URL}/`);
        console.log('All Books:', response.data);
    } catch (error) {
        console.error('Error retrieving books:', error.message);
    }
}

// Retrieve a book by ISBN
async function getBooksByISBN(isbn) {
    try {
        const response = await axios.get(`${BASE_URL}/isbn/${encodeURIComponent(isbn)}`);
        console.log('Books by ISBN:', response.data);
    } catch (error) {
        console.error('Error searching by ISBN:', error.message);
    }
}

// Retrieve books by author
async function getBooksByAuthor(author) {
    try {
        const response = await axios.get(`${BASE_URL}/author/${encodeURIComponent(author)}`);
        console.log('Books by Author:', response.data);
    } catch (error) {
        console.error('Error searching by author:', error.message);
    }
}

// Retrieve books by title
async function getBooksByTitle(title) {
    try {
        const response = await axios.get(`${BASE_URL}/title/${encodeURIComponent(title)}`);
        console.log('Books by Title:', response.data);
    } catch (error) {
        console.error('Error searching by title:', error.message);
    }
}

module.exports = {
    getAllBooks,
    getBooksByISBN,
    getBooksByAuthor,
    getBooksByTitle
};
