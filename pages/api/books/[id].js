import dbConnect from '../../../lib/dbConnect';
import Book from '../../../models/Book';

export default async function handler(req, res) {
  const {
    query: { id },
    method,
  } = req;

  await dbConnect();

  switch (method) {
    case 'GET': {
      try {
        const book = await Book.findById(id);
        if (!book) {
          return res.status(404).json({ message: 'Book not found' });
        }
        return res.json(book);
      } catch (err) {
        console.error('GET /api/books/[id] error:', err);
        return res.status(500).json({ message: 'Server error' });
      }
    }

    case 'PUT': {
      const { title, author, isbn, isAvailable, coverImage } = req.body;

      try {
        const updated = await Book.findByIdAndUpdate(
          id,
          { title, author, isbn, isAvailable, coverImage },
          { new: true, runValidators: true }
        );
        if (!updated) {
          return res.status(404).json({ message: 'Book not found' });
        }
        return res.json(updated);
      } catch (err) {
        console.error('PUT /api/books/[id] error:', err);
        return res.status(500).json({ message: 'Server error' });
      }
    }

    case 'DELETE': {
      try {
        const deleted = await Book.findByIdAndDelete(id);
        if (!deleted) {
          return res.status(404).json({ message: 'Book not found' });
        }
        return res.json({ message: 'Book deleted successfully' });
      } catch (err) {
        console.error('DELETE /api/books/[id] error:', err);
        return res.status(500).json({ message: 'Server error' });
      }
    }

    default:
      return res.status(405).json({ message: 'Method not allowed' });
  }
}
