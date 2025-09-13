import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import axios from 'axios';

const UserDetail = () => {
    const { id } = useParams();
    const [user, setUser] = useState(null);

    useEffect(() => {
        axios.get(`http://localhost:5000/api/users/${id}`)
            .then(res => setUser(res.data))
            .catch(err => console.error(err));
    }, [id]);

    if (!user) return <div>Loading...</div>;

    return (
        <div>
            <h1>User Details</h1>
            <p><strong>Name:</strong> {user.name}</p>
            <p><strong>Email:</strong> {user.email}</p>
            <p><strong>Phone:</strong> {user.phone}</p>
            <p><strong>Company:</strong> {user.company}</p>
            <p><strong>Address:</strong> {user.street}, {user.city}, {user.zipcode}</p>
            <p><strong>Geo:</strong> {user.lat}, {user.lng}</p>
            <Link to="/" className="btn btn-primary">Back to Dashboard</Link>
        </div>
    );
};

export default UserDetail;
