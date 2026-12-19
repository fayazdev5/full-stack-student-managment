const express = require('express');
const pool = require('../db');

const router = express.Router();

const FIELDS = [
  'student_code', 'first_name', 'last_name', 'email', 'phone',
  'date_of_birth', 'course', 'year_level', 'gpa', 'status',
];
const REQUIRED = ['student_code', 'first_name', 'last_name', 'email'];
const STATUSES = ['active', 'inactive', 'graduated'];

// Keep only known fields and trim strings.
function pickFields(body) {
  const data = {};
  for (const f of FIELDS) {
    if (body[f] !== undefined) {
      data[f] = typeof body[f] === 'string' ? body[f].trim() : body[f];
    }
  }
  return data;
}

function validate(data, { partial = false } = {}) {
  if (!partial) {
    for (const f of REQUIRED) {
      if (!data[f]) return `${f.replace('_', ' ')} is required`;
    }
  }
  if (data.email !== undefined && !/^\S+@\S+\.\S+$/.test(data.email)) {
    return 'Invalid email address';
  }
  if (data.gpa !== undefined && (isNaN(data.gpa) || data.gpa < 0 || data.gpa > 4)) {
    return 'GPA must be a number between 0 and 4';
  }
  if (data.year_level !== undefined && !(Number.isInteger(Number(data.year_level)) && data.year_level >= 1 && data.year_level <= 6)) {
    return 'Year level must be between 1 and 6';
  }
  if (data.status !== undefined && !STATUSES.includes(data.status)) {
    return 'Invalid status';
  }
  return null;
}

// GET /api/students?search=&course=&status=&page=&limit=
router.get('/', async (req, res, next) => {
  try {
    const search = (req.query.search || '').trim();
    const course = (req.query.course || '').trim();
    const status = (req.query.status || '').trim();
    const page = Math.max(parseInt(req.query.page, 10) || 1, 1);
    const limit = Math.min(Math.max(parseInt(req.query.limit, 10) || 10, 1), 100);
    const offset = (page - 1) * limit;

    const where = [];
    const params = [];

    if (search) {
      const like = `%${search}%`;
      where.push('(first_name LIKE ? OR last_name LIKE ? OR email LIKE ? OR student_code LIKE ?)');
      params.push(like, like, like, like);
    }
    if (course) {
      where.push('course = ?');
      params.push(course);
    }
    if (status) {
      where.push('status = ?');
      params.push(status);
    }

    const whereSql = where.length ? `WHERE ${where.join(' AND ')}` : '';

    const [[{ total }]] = await pool.query(
      `SELECT COUNT(*) AS total FROM students ${whereSql}`,
      params
    );
    const [rows] = await pool.query(
      `SELECT * FROM students ${whereSql} ORDER BY created_at DESC, id DESC LIMIT ? OFFSET ?`,
      [...params, limit, offset]
    );

    res.json({
      data: rows,
      pagination: { page, limit, total, pages: Math.ceil(total / limit) },
    });
  } catch (err) {
    next(err);
  }
});

// GET /api/students/:id
router.get('/:id', async (req, res, next) => {
  try {
    const [rows] = await pool.query('SELECT * FROM students WHERE id = ?', [req.params.id]);
    if (!rows.length) return res.status(404).json({ error: 'Student not found' });
    res.json(rows[0]);
  } catch (err) {
    next(err);
  }
});

// POST /api/students
router.post('/', async (req, res, next) => {
  try {
    const data = pickFields(req.body);
    const error = validate(data);
    if (error) return res.status(400).json({ error });

    const [result] = await pool.query('INSERT INTO students SET ?', [data]);
    const [rows] = await pool.query('SELECT * FROM students WHERE id = ?', [result.insertId]);
    res.status(201).json(rows[0]);
  } catch (err) {
    next(err);
  }
});

// PUT /api/students/:id
router.put('/:id', async (req, res, next) => {
  try {
    const data = pickFields(req.body);
    const error = validate(data, { partial: true });
    if (error) return res.status(400).json({ error });
    if (!Object.keys(data).length) return res.status(400).json({ error: 'No fields to update' });

    const [result] = await pool.query('UPDATE students SET ? WHERE id = ?', [data, req.params.id]);
    if (!result.affectedRows) return res.status(404).json({ error: 'Student not found' });

    const [rows] = await pool.query('SELECT * FROM students WHERE id = ?', [req.params.id]);
    res.json(rows[0]);
  } catch (err) {
    next(err);
  }
});

// DELETE /api/students/:id
router.delete('/:id', async (req, res, next) => {
  try {
    const [result] = await pool.query('DELETE FROM students WHERE id = ?', [req.params.id]);
    if (!result.affectedRows) return res.status(404).json({ error: 'Student not found' });
    res.json({ message: 'Student deleted' });
  } catch (err) {
    next(err);
  }
});

module.exports = router;
