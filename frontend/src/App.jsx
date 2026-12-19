import { useCallback, useEffect, useState } from 'react';
import { api } from './api';
import StudentForm from './components/StudentForm';
import StudentTable from './components/StudentTable';

export default function App() {
  const [students, setStudents] = useState([]);
  const [pagination, setPagination] = useState({ page: 1, pages: 1, total: 0 });
  const [search, setSearch] = useState('');
  const [status, setStatus] = useState('');
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [showForm, setShowForm] = useState(false);
  const [editing, setEditing] = useState(null);
  const [notice, setNotice] = useState(null);

  const flash = (type, text) => {
    setNotice({ type, text });
    setTimeout(() => setNotice(null), 3000);
  };

  const loadStudents = useCallback(async () => {
    setLoading(true);
    try {
      const res = await api.list({ search, status, page, limit: 10 });
      setStudents(res.data);
      setPagination(res.pagination);
    } catch (err) {
      flash('error', err.message);
    } finally {
      setLoading(false);
    }
  }, [search, status, page]);

  // Debounce search input before hitting the API.
  useEffect(() => {
    const t = setTimeout(loadStudents, 300);
    return () => clearTimeout(t);
  }, [loadStudents]);

  useEffect(() => setPage(1), [search, status]);

  const openCreate = () => { setEditing(null); setShowForm(true); };
  const openEdit = (student) => { setEditing(student); setShowForm(true); };
  const closeForm = () => { setShowForm(false); setEditing(null); };

  const handleSubmit = async (data) => {
    setSubmitting(true);
    try {
      if (editing) {
        await api.update(editing.id, data);
        flash('success', 'Student updated');
      } else {
        await api.create(data);
        flash('success', 'Student created');
      }
      closeForm();
      loadStudents();
    } catch (err) {
      throw err; // shown inside the form
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async (student) => {
    if (!window.confirm(`Delete ${student.first_name} ${student.last_name}?`)) return;
    try {
      await api.remove(student.id);
      flash('success', 'Student deleted');
      loadStudents();
    } catch (err) {
      flash('error', err.message);
    }
  };

  return (
    <div className="app">
      <header className="topbar">
        <h1>🎓 Student Management</h1>
        <button className="btn primary" onClick={openCreate}>+ Add student</button>
      </header>

      {notice && <div className={`toast ${notice.type}`}>{notice.text}</div>}

      {showForm && (
        <StudentForm
          initial={editing}
          onSubmit={handleSubmit}
          onCancel={closeForm}
          submitting={submitting}
        />
      )}

      <section className="toolbar">
        <input
          className="search"
          placeholder="Search by name, email or code…"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <select value={status} onChange={(e) => setStatus(e.target.value)}>
          <option value="">All statuses</option>
          <option value="active">Active</option>
          <option value="inactive">Inactive</option>
          <option value="graduated">Graduated</option>
        </select>
      </section>

      <StudentTable
        students={students}
        loading={loading}
        onEdit={openEdit}
        onDelete={handleDelete}
      />

      {pagination.pages > 1 && (
        <nav className="pagination">
          <button className="btn small" disabled={page <= 1} onClick={() => setPage(page - 1)}>Prev</button>
          <span>Page {pagination.page} of {pagination.pages} · {pagination.total} students</span>
          <button className="btn small" disabled={page >= pagination.pages} onClick={() => setPage(page + 1)}>Next</button>
        </nav>
      )}
    </div>
  );
}
