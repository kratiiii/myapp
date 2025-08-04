import React from 'react';
import styles from '../TableComponent.css';

function TableComponent({ data, onEdit, onDelete }) {
  if (data.length === 0) return <p className={styles.noData}>No entries found.</p>;

  const parseHobbies = (hobbies) => {
    if (!hobbies || hobbies === 'null') return 'None';
    
    try {
      if (Array.isArray(hobbies)) {
        return hobbies.join(', ');
      }
      
      if (typeof hobbies === 'string') {
        const cleanHobbies = hobbies.replace(/\\/g, '');
        const parsed = JSON.parse(cleanHobbies);
        return Array.isArray(parsed) ? parsed.join(', ') : 'None';
      }
      
      return 'None';
    } catch (error) {
      console.error('Error parsing hobbies:', hobbies, error);
      return hobbies;
    }
  };

  return (
    <div className={styles.tableContainer}>
      <table className={styles.dataTable}>
        <thead>
          <tr>
            <th>Name</th><th>Email</th><th>Age</th><th>Phone</th><th>Gender</th>
            <th>Hobbies</th><th>Country</th><th>State</th><th>City</th><th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {data.map((entry, index) => (
            <tr key={entry.id || index}>
              <td>{entry.name || 'N/A'}</td>
              <td>{entry.email || 'N/A'}</td>
              <td>{entry.age || 'N/A'}</td>
              <td>{entry.phone || 'N/A'}</td>
              <td>{entry.gender || 'N/A'}</td>
              <td>{parseHobbies(entry.hobbies)}</td>
              <td>{entry.country || 'N/A'}</td>
              <td>{entry.state || 'N/A'}</td>
              <td>{entry.city || 'N/A'}</td>
              <td>
                <button className={styles.editBtn} onClick={() => onEdit(index)}>Edit</button>
                <button className={styles.deleteBtn} onClick={() => onDelete(index)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default TableComponent;