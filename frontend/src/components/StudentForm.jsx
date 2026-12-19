import { useState } from 'react';

const EMPTY = {
  student_code: '', first_name: '', last_name: '', email: '', phone: '',
  date_of_birth: '', course: '', year_level: 1, gpa: '0.00', status: 'active',
};

export default function StudentForm({ initial, onSubmit, onCancel, submitting }) {
  const [form, setForm] = useState(() => ({
    ...EMPTY,
    ...(initial || {}),
    date_of_birth: initial?.date_of_birth ? String(initial.date_of_birth).slice(0, 10) : '',
  }));
  const [error, setError] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');
    if (!form.student_code || !form.first_name || !form.last_name || !form.email) {
      setError('Student code, first name, last name and email are required.');
      return;
    }
    onSubmit({
      ...form,
      year_level: Number(form.year_level),
      gpa: Number(form.gpa),
      date_of_birth: form.date_of_birth || null,
    }).catch((err) => setError(err.message));
  };

  return (
    <form className="card form" onSubmit={handleSubmit}>
      <h2>{initial ? 'Edit student' : 'Add student'}</h2>
      {error && <div className="alert">{error}</div>}

      <div className="grid">
        <label>Student code *
          <input name="student_code" value={form.student_code} onChange={handleChange} />
        </label>
        <label>Status
          <select name="status" value={form.status} onChange={handleChange}>
            <option value="active">Active</option>
            <option value="inactive">Inactive</option>
            <option value="graduated">Graduated</option>
          </select>
        </label>
        <label>First name *
          <input name="first_name" value={form.first_name} onChange={handleChange} />
        </label>
        <label>Last name *
          <input name="last_name" value={form.last_name} onChange={handleChange} />
        </label>
        <label>Email *
          <input type="email" name="email" value={form.email} onChange={handleChange} />
        </label>
        <label>Phone
          <input name="phone" value={form.phone} onChange={handleChange} />
        </label>
        <label>Date of birth
          <input type="date" name="date_of_birth" value={form.date_of_birth} onChange={handleChange} />
        </label>
        <label>Course
          <input name="course" value={form.course} onChange={handleChange} />
        </label>
        <label>Year level
          <input type="number" min="1" max="6" name="year_level" value={form.year_level} onChange={handleChange} />
        </label>
        <label>GPA (0–4)
          <input type="number" step="0.01" min="0" max="4" name="gpa" value={form.gpa} onChange={handleChange} />
        </label>
      </div>

      <div className="actions">
        <button type="button" className="btn ghost" onClick={onCancel}>Cancel</button>
        <button type="submit" className="btn primary" disabled={submitting}>
          {submitting ? 'Saving…' : initial ? 'Update' : 'Create'}
        </button>
      </div>
    </form>
  );
}
