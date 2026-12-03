import { Router } from 'express';
import { Note } from '../../models/index.js';
import { authMiddleware } from '../../utils/auth.js';

const router = Router();

router.use(authMiddleware);

// GET all MY notes
router.get('/', async (req, res) => {
  try {
    const notes = await Note.find({ user: req.user._id });
    res.json(notes);
  } catch (err) {
    res.status(500).json(err);
  }
});

// GET one note (only if it's mine)
router.get('/:id', async (req, res) => {
  try {
    const note = await Note.findById(req.params.id);
    if (!note) {
      return res.status(404).json({ message: 'No note found with this id!' });
    }
    if (note.user.toString() !== req.user._id) {
      return res.status(403).json({ message: 'User is not authorized to view this note.' });
    }
    res.json(note);
  } catch (err) {
    res.status(500).json(err);
  }
});

// POST create a note with my id on it
router.post('/', async (req, res) => {
  try {
    const note = await Note.create({ ...req.body, user: req.user._id });
    res.status(201).json(note);
  } catch (err) {
    res.status(400).json(err);
  }
});

// PUT update (owner only)
router.put('/:id', async (req, res) => {
  try {
    const note = await Note.findById(req.params.id);
    if (!note) {
      return res.status(404).json({ message: 'No note found with this id!' });
    }
    if (note.user.toString() !== req.user._id) {
      return res.status(403).json({ message: 'User is not authorized to update this note.' });
    }

    const { user, ...updates } = req.body;
    const updatedNote = await Note.findByIdAndUpdate(req.params.id, updates, {
      new: true,
      runValidators: true,
    });
    res.json(updatedNote);
  } catch (err) {
    res.status(500).json(err);
  }
});

// DELETE (owner only)
router.delete('/:id', async (req, res) => {
  try {
    const note = await Note.findById(req.params.id);
    if (!note) {
      return res.status(404).json({ message: 'No note found with this id!' });
    }
    if (note.user.toString() !== req.user._id) {
      return res.status(403).json({ message: 'User is not authorized to delete this note.' });
    }

    await note.deleteOne();
    res.json({ message: 'Note deleted!' });
  } catch (err) {
    res.status(500).json(err);
  }
});

export default router;