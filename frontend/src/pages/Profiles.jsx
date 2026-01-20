import React, { useState, useEffect } from 'react';
import { Container, Row, Col, Form, Button } from 'react-bootstrap';
import { useDispatch, useSelector } from 'react-redux';
import { updateProfile, getProfile } from '../redux/actions/authActions';
import { useNavigate } from 'react-router-dom';
import './Profile.css';

const Profile = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  // Get user data from Redux
  const userData = useSelector((state) => state.getUserProfile.userInfo);

  // Local state for form
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [goals, setGoals] = useState('');
  const [age, setAge] = useState('');
  const [height, setHeight] = useState('');
  const [weight, setWeight] = useState('');

  // Load user data when available
  useEffect(() => {
    dispatch(getProfile());
  }, [dispatch]);

  useEffect(() => {
    if (userData) {
      setName(userData.name || '');
      setEmail(userData.email || '');
      setGoals(userData.goals || '');
      setAge(userData.age || '');
      setHeight(userData.height || '');
      setWeight(userData.weight || '');
    }
  }, [userData]);

  const handleUpdateProfile = (e) => {
    e.preventDefault();
    const profileData = { name, email, goals, age, height, weight };
    dispatch(updateProfile(profileData));
    alert('Profile Updated ✅');
  };

  return (
    <Container className="profile-container mt-5">
      <h2 className="text-center mb-4">Profile</h2>
      <Form onSubmit={handleUpdateProfile}>
        <Row className="mb-3">
          <Col md={6}>
            <Form.Group controlId="formName">
              <Form.Label>Full Name</Form.Label>
              <Form.Control
                type="text"
                value={name || ''}
                placeholder="Enter your name"
                onChange={(e) => setName(e.target.value)}
              />
            </Form.Group>
          </Col>
          <Col md={6}>
            <Form.Group controlId="formEmail">
              <Form.Label>Email</Form.Label>
              <Form.Control
                type="email"
                value={email || ''}
                placeholder="Enter your email"
                onChange={(e) => setEmail(e.target.value)}
              />
            </Form.Group>
          </Col>
        </Row>

        <Row className="mb-3">
          <Col md={6}>
            <Form.Group controlId="formGoals">
              <Form.Label>Fitness Goals</Form.Label>
              <Form.Control
                type="text"
                value={goals || ''}
                placeholder="Enter your fitness goals"
                onChange={(e) => setGoals(e.target.value)}
              />
            </Form.Group>
          </Col>
          <Col md={6}>
            <Form.Group controlId="formAge">
              <Form.Label>Age</Form.Label>
              <Form.Control
                type="number"
                value={age || ''}
                placeholder="Enter your age"
                onChange={(e) => setAge(e.target.value)}
                min="1"
              />
            </Form.Group>
          </Col>
        </Row>

        <Row className="mb-3">
          <Col md={6}>
            <Form.Group controlId="formHeight">
              <Form.Label>Height (cm)</Form.Label>
              <Form.Control
                type="number"
                value={height || ''}
                placeholder="Enter your height"
                onChange={(e) => setHeight(e.target.value)}
                min="0"
              />
            </Form.Group>
          </Col>
          <Col md={6}>
            <Form.Group controlId="formWeight">
              <Form.Label>Weight (kg)</Form.Label>
              <Form.Control
                type="number"
                value={weight || ''}
                placeholder="Enter your weight"
                onChange={(e) => setWeight(e.target.value)}
                min="0"
              />
            </Form.Group>
          </Col>
        </Row>

        <Button variant="primary" type="submit">
          Update Profile
        </Button>
      </Form>
    </Container>
  );
};

export default Profile;
