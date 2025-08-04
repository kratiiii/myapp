// ... (top imports remain the same)
import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './PersonForm.css';

const countryStateCity = {
  India: {
    Delhi: ['New Delhi', 'Dwarka', 'Saket'],
    Maharashtra: ['Mumbai', 'Pune', 'Nagpur'],
  },
  USA: {
    California: ['Los Angeles', 'San Francisco'],
    Texas: ['Houston', 'Dallas'],
  },
  Canada: {
    Ontario: ['Toronto', 'Ottawa'],
    Quebec: ['Montreal', 'Quebec City'],
  },
};

function PersonForm() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    age: '',
    phone: '',
    gender: '',
    hobbies: [],
    country: '',
    state: '',
    city: '',
  });

  const [entries, setEntries] = useState([]);
  const [editingIndex, setEditingIndex] = useState(null);
  const [selectedCountry, setSelectedCountry] = useState('');
  const [selectedState, setSelectedState] = useState('');

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = () => {
    axios.get('http://localhost/person-app/fetch.php')
      .then(res => {
        setEntries(res.data);
      })
      .catch(err => console.log(err));
  };

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    if (type === 'checkbox') {
      setFormData(prev => {
        const newHobbies = checked
          ? [...prev.hobbies, value]
          : prev.hobbies.filter(h => h !== value);
        return { ...prev, hobbies: newHobbies };
      });
    } else if (name === 'country') {
      setSelectedCountry(value);
      setSelectedState('');
      setFormData(prev => ({
        ...prev,
        country: value,
        state: '',
        city: '',
      }));
    } else if (name === 'state') {
      setSelectedState(value);
      setFormData(prev => ({
        ...prev,
        state: value,
        city: '',
      }));
    } else {
      setFormData(prev => ({ ...prev, [name]: value }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const dataToSend = { ...formData, hobbies: formData.hobbies.join(',') };

    const url = editingIndex !== null
      ? `http://localhost/person-app/update.php?id=${entries[editingIndex].id}`
      : 'http://localhost/person-app/insert.php';

    axios.post(url, dataToSend)
      .then(() => {
        fetchData();
        setFormData({
          name: '',
          email: '',
          age: '',
          phone: '',
          gender: '',
          hobbies: [],
          country: '',
          state: '',
          city: '',
        });
        setSelectedCountry('');
        setSelectedState('');
        setEditingIndex(null);
      })
      .catch(err => console.log(err));
  };

  const handleEdit = (index) => {
    const entry = entries[index];
    setFormData({
      ...entry,
      hobbies: entry.hobbies.split(','),
    });
    setSelectedCountry(entry.country);
    setSelectedState(entry.state);
    setEditingIndex(index);
  };

  const handleDelete = (id) => {
    if (window.confirm('Delete this entry?')) {
      axios.post(`http://localhost/person-app/delete.php?id=${id}`)
        .then(() => fetchData())
        .catch(err => console.log(err));
    }
  };

  return (
    <div className="form-container">
      <h2>Person Entry Form</h2>
      <form onSubmit={handleSubmit}>
        <input name="name" placeholder="Name" value={formData.name} onChange={handleChange} required />
        <input name="email" placeholder="Email" type="email" value={formData.email} onChange={handleChange} required />
        <input name="age" placeholder="Age" type="number" value={formData.age} onChange={handleChange} required />
        <input name="phone" placeholder="Phone" value={formData.phone} onChange={handleChange} required />

        <div className="gender">
          Gender:
          <label><input type="radio" name="gender" value="Male" checked={formData.gender === 'Male'} onChange={handleChange} /> Male</label>
          <label><input type="radio" name="gender" value="Female" checked={formData.gender === 'Female'} onChange={handleChange} /> Female</label>
        </div>

        <div className="hobbies">
          Hobbies:
          <label><input type="checkbox" name="hobbies" value="Reading" checked={formData.hobbies.includes('Reading')} onChange={handleChange} /> Reading</label>
          <label><input type="checkbox" name="hobbies" value="Music" checked={formData.hobbies.includes('Music')} onChange={handleChange} /> Music</label>
          <label><input type="checkbox" name="hobbies" value="Travel" checked={formData.hobbies.includes('Travel')} onChange={handleChange} /> Travel</label>
        </div>

        <label>Country</label>
        <select name="country" value={formData.country} onChange={handleChange} required>
          <option value="">Select Country</option>
          {Object.keys(countryStateCity).map((country) => (
            <option key={country} value={country}>{country}</option>
          ))}
        </select>

        <label>State</label>
        <select name="state" value={formData.state} onChange={handleChange} disabled={!selectedCountry} required>
          <option value="">Select State</option>
          {selectedCountry &&
            Object.keys(countryStateCity[selectedCountry]).map((state) => (
              <option key={state} value={state}>{state}</option>
            ))}
        </select>

        <label>City</label>
        <select name="city" value={formData.city} onChange={handleChange} disabled={!selectedState} required>
          <option value="">Select City</option>
          {selectedCountry && selectedState &&
            countryStateCity[selectedCountry][selectedState].map((city) => (
              <option key={city} value={city}>{city}</option>
            ))}
        </select>

        <button type="submit">{editingIndex !== null ? 'Update' : 'Add'} Entry</button>
      </form>

      <h3>Entries</h3>
      <table>
        <thead>
          <tr>
            <th>Name</th><th>Email</th><th>Age</th><th>Phone</th><th>Gender</th><th>Hobbies</th><th>Country</th><th>State</th><th>City</th><th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {entries.length === 0 ? (
            <tr><td colSpan="10">No entries found.</td></tr>
          ) : entries.map((entry, index) => (
            <tr key={index}>
              <td>{entry.name}</td>
              <td>{entry.email}</td>
              <td>{entry.age}</td>
              <td>{entry.phone}</td>
              <td>{entry.gender}</td>
              <td>{entry.hobbies}</td>
              <td>{entry.country}</td>
              <td>{entry.state}</td>
              <td>{entry.city}</td>
              <td>
                <button onClick={() => handleEdit(index)}>Edit</button>
                <button onClick={() => handleDelete(entry.id)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default PersonForm;
