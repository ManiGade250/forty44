import { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import axios from 'axios';

const UserForm = () => {
    const { id } = useParams();
    const navigate = useNavigate();

    const [user, setUser] = useState({
        name: '',
        email: '',
        phone: '',
        company: '',
        street: '',
        city: '',
        zipcode: '',
        lat: '',
        lng: ''
    });

    useEffect(() => {
        if (id) {
            axios.get(`http://localhost:5000/api/users/${id}`)
                .then(res => setUser(res.data))
                .catch(err => console.error(err));
        }
    }, [id]);

    const handleChange = (e) => {
        setUser({ ...user, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        if (!user.name || !user.email || !user.phone || !user.company) {
            alert("Please fill all required fields.");
            return;
        }
        if (!/\S+@\S+\.\S+/.test(user.email)) {
            alert("Please enter a valid email.");
            return;
        }

        if (id) {
            axios.put(`http://localhost:5000/api/users/${id}`, user)
                .then(() => navigate('/'))
                .catch(err => console.error(err));
        } else {
            axios.post('http://localhost:5000/api/users', user)
                .then(() => navigate('/'))
                .catch(err => console.error(err));
        }
    };

    return (
        <div>
            <h1>{id ? "Edit User" : "Add User"}</h1>
            <form onSubmit={handleSubmit}>
                <div className="form-group">
                    <label>Name*</label>
                    <input type="text" name="name" value={user.name} onChange={handleChange} required />
                </div>
                <div className="form-group">
                    <label>Email*</label>
                    <input type="email" name="email" value={user.email} onChange={handleChange} required />
                </div>
                <div className="form-group">
                    <label>Phone*</label>
                    <input type="text" name="phone" value={user.phone} onChange={handleChange} required />
                </div>
                <div className="form-group">
                    <label>Company*</label>
                    <input type="text" name="company" value={user.company} onChange={handleChange} required />
                </div>
                <div className="form-group">
                    <label>Street</label>
                    <input type="text" name="street" value={user.street} onChange={handleChange} />
                </div>
                <div className="form-group">
                    <label>City</label>
                    <input type="text" name="city" value={user.city} onChange={handleChange} />
                </div>
                <div className="form-group">
                    <label>Zipcode</label>
                    <input type="text" name="zipcode" value={user.zipcode} onChange={handleChange} />
                </div>
                <div className="form-group">
                    <label>Latitude</label>
                    <input type="text" name="lat" value={user.lat} onChange={handleChange} />
                </div>
                <div className="form-group">
                    <label>Longitude</label>
                    <input type="text" name="lng" value={user.lng} onChange={handleChange} />
                </div>
                <button type="submit" className="btn btn-primary">{id ? "Update" : "Add"} User</button>
            </form>
        </div>
    );
};

export default UserForm;
