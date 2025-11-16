import dbConnect from '../../../lib/dbConnect';
import Book from '../../../models/Book';

const coverPool = [
  'https://images.pexels.com/photos/256541/pexels-photo-256541.jpeg?auto=compress&cs=tinysrgb&w=800',
  'https://images.pexels.com/photos/46274/pexels-photo-46274.jpeg?auto=compress&cs=tinysrgb&w=800',
  'https://images.pexels.com/photos/590493/pexels-photo-590493.jpeg?auto=compress&cs=tinysrgb&w=800',
  'https://images.pexels.com/photos/1850021/pexels-photo-1850021.jpeg?auto=compress&cs=tinysrgb&w=800',
];

function getRandomCover() {
  const idx = Math.floor(Math.random() * coverPool.length);
  return coverPool[idx];
}

export default async function handler(req, res) {
  const { method } = req;

  await dbConnect();

  switch (method) {
    case 'GET': {
      try {
        const books = await Book.find().sort({ createdAt: -1 });
        return res.json(books);
      } catch (err) {
        console.error('GET /api/books error:', err);
        return res.status(500).json({ message: 'Server error' });
      }
    }

    case 'POST': {
      const { title, author, isbn, coverImage } = req.body;

      if (!title || !author || !isbn) {
        return res
          .status(400)
          .json({ message: 'Title, author and ISBN are required.' });
      }

      try {
        const book = await Book.create({
          title,
          author,
          isbn,
          coverImage: coverImage || getRandomCover(),
        });
        return res.status(201).json(book);
      } catch (err) {
        console.error('POST /api/books error:', err);
        return res.status(500).json({ message: 'Server error' });
      }
    }

    default:
      return res.status(405).json({ message: 'Method not allowed' });
  }
}
