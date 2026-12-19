export default function StudentTable({ students, loading, onEdit, onDelete }) {
  if (loading) return <div className="card empty">Loading students…</div>;
  if (!students.length) return <div className="card empty">No students found.</div>;

  return (
    <div className="card table-wrap">
      <table>
        <thead>
          <tr>
            <th>Code</th>
            <th>Name</th>
            <th>Email</th>
            <th>Course</th>
            <th>Year</th>
            <th>GPA</th>
            <th>Status</th>
            <th></th>
          </tr>
        </thead>
        <tbody>
          {students.map((s) => (
            <tr key={s.id}>
              <td>{s.student_code}</td>
              <td>{s.first_name} {s.last_name}</td>
              <td>{s.email}</td>
              <td>{s.course || '—'}</td>
              <td>{s.year_level}</td>
              <td>{Number(s.gpa).toFixed(2)}</td>
              <td><span className={`badge ${s.status}`}>{s.status}</span></td>
              <td className="row-actions">
                <button className="btn small" onClick={() => onEdit(s)}>Edit</button>
                <button className="btn small danger" onClick={() => onDelete(s)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
