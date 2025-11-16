// pages/api/borrow.js
import dbConnect from '../../lib/dbConnect';
import Book from '../../models/Book';
import Transaction from '../../models/Transaction';
import { getUserFromRequest } from '../../lib/auth';

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ message: 'Method not allowed' });
  }

  await dbConnect();

  const user = await getUserFromRequest(req);
  if (!user) {
    return res.status(401).json({ message: 'Not authenticated' });
  }

  const { bookId } = req.body;

  if (!bookId) {
    return res.status(400).json({ message: 'bookId is required.' });
  }

  try {
    const book = await Book.findById(bookId);
    if (!book) {
      return res.status(404).json({ message: 'Book not found' });
    }

    if (!book.isAvailable) {
      return res.status(400).json({ message: 'Book is already borrowed.' });
    }

    const tx = await Transaction.create({
      book: book._id,
      user: user._id,
    });

    book.isAvailable = false;
    await book.save();

    return res.status(201).json({ message: 'Book borrowed successfully', tx });
  } catch (err) {
    console.error('POST /api/borrow error:', err);
    return res.status(500).json({ message: 'Server error' });
  }
}
