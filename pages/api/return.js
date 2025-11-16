// pages/api/return.js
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
    const activeTx = await Transaction.findOne({
      book: bookId,
      user: user._id,
      returnDate: null,
    });

    if (!activeTx) {
      return res
        .status(404)
        .json({ message: 'No active borrow transaction for this book.' });
    }

    activeTx.returnDate = new Date();
    await activeTx.save();

    const book = await Book.findById(bookId);
    if (book) {
      book.isAvailable = true;
      await book.save();
    }

    return res.json({ message: 'Book returned successfully', tx: activeTx });
  } catch (err) {
    console.error('POST /api/return error:', err);
    return res.status(500).json({ message: 'Server error' });
  }
}
