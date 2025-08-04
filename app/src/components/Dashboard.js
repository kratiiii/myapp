import React, { useState, useEffect } from 'react';
import PersonForm from './PersonForm';
import PersonTable from './PersonTable';

function Dashboard() {
  const [people, setPeople] = useState([]);
  const [editingPerson, setEditingPerson] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [loading, setLoading] = useState(true);

  // Fetch data from backend
  useEffect(() => {
    fetchPeople();
  }, []);

  const fetchPeople = () => {
    setLoading(true);
    fetch('http://localhost/student-app/getFormData.php')
      .then(res => res.json())
      .then(data => {
        if (data.success) {
          setPeople(data.data || []);
        } else {
          console.error('Error fetching:', data.message);
        }
      })
      .catch(err => {
        console.error('Error fetching:', err);
        setPeople([]);
      })
      .finally(() => {
        setLoading(false);
      });
  };

  const handleSave = (personData) => {
    const apiUrl = editingPerson
      ? 'http://localhost/student-app/updateFormData.php'
      : 'http://localhost/student-app/saveFormData.php';

    fetch(apiUrl, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(personData)
    })
    .then(res => res.json())
    .then(data => {
      if (data.success) {
        fetchPeople();
        setEditingPerson(null);
        setShowForm(false);
        alert(editingPerson ? 'Updated successfully!' : 'Added successfully!');
      } else {
        alert('Error: ' + data.message);
      }
    })
    .catch(err => {
      console.error('Save error:', err);
      alert('Network error: ' + err.message);
    });
  };

  const handleEdit = (index) => {
    setEditingPerson(people[index]);
    setShowForm(true);
  };

  const handleDelete = (id) => {
    if (window.confirm('Are you sure you want to delete this entry?')) {
      fetch('http://localhost/student-app/deleteFormData.php', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ id })
      })
      .then(res => res.json())
      .then(data => {
        if (data.success) {
          fetchPeople();
          alert('Deleted successfully!');
        } else {
          alert('Error: ' + data.message);
        }
      })
      .catch(err => {
        console.error('Delete error:', err);
        alert('Network error: ' + err.message);
      });
    }
  };

  if (loading) {
    return <div style={{ textAlign: 'center', padding: '20px' }}>Loading...</div>;
  }

  return (
    <div style={{ padding: '20px' }}>
      <h2>Person Manager</h2>
      
      <div style={{ 
        display: 'flex', 
        justifyContent: 'center', 
        gap: '10px', 
        marginBottom: '20px' 
      }}>
        <button 
          onClick={() => {
            setShowForm(true);
            setEditingPerson(null);
          }}
          style={{ padding: '10px 20px', backgroundColor: '#4CAF50', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}
        >
          New Entry
        </button>

        <button 
          onClick={fetchPeople}
          style={{ padding: '10px 20px', backgroundColor: '#2196F3', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}
        >
          Refresh Data
        </button>
      </div>

      {showForm && (
        <PersonForm 
          onSave={handleSave} 
          editingData={editingPerson}
          onCancel={() => {
            setShowForm(false);
            setEditingPerson(null);
          }}
        />
      )}
      
      {!showForm && (
        <div>
          <h3>All Entries ({people.length})</h3>
          <PersonTable people={people} onEdit={handleEdit} onDelete={handleDelete} />
        </div>
      )}
    </div>
  );
}

export default Dashboard;