import React, { useState, useEffect } from 'react';
import styles from '../FormComponent.css';

const countries = {
  India: {
    Maharashtra: ['Mumbai', 'Pune', 'Nagpur'],
    Gujarat: ['Ahmedabad', 'Surat', 'Rajkot'],
    Delhi: ['New Delhi'],
  },
  USA: {
    California: ['Los Angeles', 'San Francisco'],
    Texas: ['Houston', 'Dallas'],
  },
};

function FormComponent({ onSave, onCancel, initialData }) {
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

  const [states, setStates] = useState([]);
  const [cities, setCities] = useState([]);
  const [isEditing, setIsEditing] = useState(false);

  useEffect(() => {
    if (initialData) {
      // Parse hobbies if they come as a JSON string
      let parsedHobbies = [];
      if (initialData.hobbies) {
        try {
          parsedHobbies = typeof initialData.hobbies === 'string' 
            ? JSON.parse(initialData.hobbies.replace(/\\/g, ''))
            : initialData.hobbies;
        } catch (error) {
          console.error('Error parsing hobbies:', error);
          parsedHobbies = [];
        }
      }

      setFormData({
        ...initialData,
        hobbies: parsedHobbies
      });
      setIsEditing(true);

      if (initialData.country) {
        setStates(Object.keys(countries[initialData.country] || {}));
        if (initialData.state) {
          setCities(countries[initialData.country][initialData.state] || []);
        }
      }
    } else {
      setIsEditing(false);
    }
  }, [initialData]);

  const handleChange = (e) => {
    const { name, value } = e.target;

    if (name === 'country') {
      setStates(Object.keys(countries[value] || {}));
      setCities([]);
      setFormData({ ...formData, country: value, state: '', city: '' });
    } else if (name === 'state') {
      setCities(countries[formData.country][value] || []);
      setFormData({ ...formData, state: value, city: '' });
    } else {
      setFormData({ ...formData, [name]: value });
    }
  };

  const handleCheckboxChange = (e) => {
    const { value, checked } = e.target;
    let updatedHobbies = [...formData.hobbies];
    if (checked) {
      updatedHobbies.push(value);
    } else {
      updatedHobbies = updatedHobbies.filter((hobby) => hobby !== value);
    }
    setFormData({ ...formData, hobbies: updatedHobbies });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    console.log("Sending data:", formData);
    console.log("Is editing:", isEditing);

    // Choose the correct endpoint based on whether we're editing or creating
    const endpoint = isEditing 
      ? 'http://localhost/student-app/updateFormData.php'
      : 'http://localhost/student-app/saveFormData.php';

    fetch(endpoint, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(formData)
    })
    .then(response => response.text())
    .then(text => {
      console.log("Raw response:", text);
      try {
        const data = JSON.parse(text);
        if (data.success) {
          alert(isEditing ? "Entry updated successfully" : "Entry created successfully");
          if (!isEditing) {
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
          }
          if (onSave) onSave(formData);
        } else {
          alert("Error: " + data.message);
        }
      } catch (parseError) {
        console.error("JSON parse error:", parseError);
        alert("Server response error. Check console for details.");
      }
    })
    .catch(err => {
      console.error("Network error:", err);
      alert("Network error: " + err.message);
    });
  };

  return (
    <form className={styles.formBox} onSubmit={handleSubmit}>
      <h3>{isEditing ? 'Edit Entry' : 'New Entry'}</h3>
      
      <div className={styles.formGroup}>
        <label>Name:</label>
        <input name="name" value={formData.name} onChange={handleChange} required />
      </div>

      <div className={styles.formGroup}>
        <label>Email:</label>
        <input name="email" value={formData.email} onChange={handleChange} type="email" required />
      </div>

      <div className={styles.formGroup}>
        <label>Age:</label>
        <input name="age" value={formData.age} onChange={handleChange} type="number" required />
      </div>

      <div className={styles.formGroup}>
        <label>Phone:</label>
        <input name="phone" value={formData.phone} onChange={handleChange} type="text" required />
      </div>

      <div className={styles.formGroup}>
        <label>Gender:</label>
        <label><input type="radio" name="gender" value="Male" checked={formData.gender === 'Male'} onChange={handleChange} /> Male</label>
        <label><input type="radio" name="gender" value="Female" checked={formData.gender === 'Female'} onChange={handleChange} /> Female</label>
        <label><input type="radio" name="gender" value="Other" checked={formData.gender === 'Other'} onChange={handleChange} /> Other</label>
      </div>

      <div className={styles.formGroup}>
        <label>Hobbies:</label>
        {['Reading', 'Traveling', 'Music', 'Sports'].map((hobby) => (
          <label key={hobby}>
            <input
              type="checkbox"
              value={hobby}
              checked={formData.hobbies.includes(hobby)}
              onChange={handleCheckboxChange}
            />
            {hobby}
          </label>
        ))}
      </div>

      <div className={styles.formGroup}>
        <label>Country:</label>
        <select name="country" value={formData.country} onChange={handleChange} required>
          <option value="">--Select--</option>
          {Object.keys(countries).map((country) => (
            <option key={country}>{country}</option>
          ))}
        </select>
      </div>

      <div className={styles.formGroup}>
        <label>State:</label>
        <select name="state" value={formData.state} onChange={handleChange} required>
          <option value="">--Select--</option>
          {states.map((state) => (
            <option key={state}>{state}</option>
          ))}
        </select>
      </div>

      <div className={styles.formGroup}>
        <label>City:</label>
        <select name="city" value={formData.city} onChange={handleChange} required>
          <option value="">--Select--</option>
          {cities.map((city) => (
            <option key={city}>{city}</option>
          ))}
        </select>
      </div>

      <div className={styles.formActions}>
        <button type="submit">{isEditing ? 'Update' : 'Save'}</button>
        <button type="button" className={styles.cancelBtn} onClick={onCancel}>Cancel</button>
      </div>
    </form>
  );
}

export default FormComponent;