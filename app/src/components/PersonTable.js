import React from 'react';

function PersonTable({ people, onEdit, onDelete }) {
  if (people.length === 0) {
    return <p>No entries found.</p>;
  }

  return (
    <table border="1" cellPadding="10" style={{ width: '100%', marginTop: '20px' }}>
      <thead style={{ backgroundColor: '#f0f0f0' }}>
        <tr>
          <th>Name</th>
          <th>Email</th>
          <th>Age</th>
          <th>Phone</th>
          <th>Gender</th>
          <th>Hobbies</th>
          <th>Country</th>
          <th>State</th>
          <th>City</th>
          <th>Actions</th>
        </tr>
      </thead>
      <tbody>
        {people.map((person, index) => (
          <tr key={index}>
            <td>{person.name}</td>
            <td>{person.email}</td>
            <td>{person.age}</td>
            <td>{person.phone}</td>
            <td>{person.gender}</td>
            <td>{person.hobbies}</td>
            <td>{person.country}</td>
            <td>{person.state}</td>
            <td>{person.city}</td>
            <td>
              <button onClick={() => onEdit(index)} style={{ marginRight: '10px' }}>Edit</button>
              <button onClick={() => onDelete(person.id)}>Delete</button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export default PersonTable;
