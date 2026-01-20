import React, { useState, useEffect } from 'react';
import { Card, Button, Form, Container, Row, Col, Image } from 'react-bootstrap';
import { useDispatch, useSelector } from 'react-redux';
import { addProgress, viewProgress, removeProgress } from '../redux/actions/transformationActions';
import { FaUpload, FaRuler, FaWeight, FaTrashAlt } from 'react-icons/fa';
import ConfirmationModal from '../components/ConfirmationModal.jsx';
import './Transformation.css';

const Transformation = () => {
  const dispatch = useDispatch();
  const progressData = useSelector((state) => state.progress.progressList);

  const [weight, setWeight] = useState('');
  const [biceps, setBiceps] = useState('');
  const [chest, setChest] = useState('');
  const [waist, setWaist] = useState('');
  const [date, setDate] = useState('');
  const [image, setImage] = useState(null);
  const [imagePreview, setImagePreview] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [progressId, setProgressId] = useState('');

  useEffect(() => {
    dispatch(viewProgress());
  }, [dispatch]);

  // Image select panna
  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      setImage(file);
      setImagePreview(URL.createObjectURL(file));
    }
  };

  // Form submit panna
  const handleAddProgress = (e) => {
    e.preventDefault();

    if (!weight || !date || !image) {
      alert("Weight, Date and Image mandatory!");
      return;
    }

    const newProgress = {
      weight: parseFloat(weight),
      biceps: parseFloat(biceps) || 0,
      chest: parseFloat(chest) || 0,
      waist: parseFloat(waist) || 0,
      date,
      image
    };

    dispatch(addProgress(newProgress));

    // Clear form
    setWeight('');
    setBiceps('');
    setChest('');
    setWaist('');
    setDate('');
    setImage(null);
    setImagePreview(null);
    document.getElementById("fileInput").value = "";
  };

  const handleDeleteClick = (id) => {
    setProgressId(id);
    setShowModal(true);
  };

  const handleConfirmDelete = () => {
    dispatch(removeProgress(progressId));
    setShowModal(false);
  };

  const handleCloseModal = () => setShowModal(false);

  return (
    <Container className="mt-4">
      <h2 className="text-center mb-4">Progress Tracker</h2>

      <Form onSubmit={handleAddProgress}>
        <Row>
          <Col md={4}>
            <Form.Group>
              <Form.Label>Weight (kg) <FaWeight /></Form.Label>
              <Form.Control
                type="number"
                value={weight}
                onChange={(e) => setWeight(e.target.value)}
                required
              />
            </Form.Group>
          </Col>

          <Col md={4}>
            <Form.Group>
              <Form.Label>Biceps (cm) <FaRuler /></Form.Label>
              <Form.Control
                type="number"
                value={biceps}
                onChange={(e) => setBiceps(e.target.value)}
              />
            </Form.Group>
          </Col>

          <Col md={4}>
            <Form.Group>
              <Form.Label>Chest (cm) <FaRuler /></Form.Label>
              <Form.Control
                type="number"
                value={chest}
                onChange={(e) => setChest(e.target.value)}
              />
            </Form.Group>
          </Col>
        </Row>

        <Row>
          <Col md={4}>
            <Form.Group>
              <Form.Label>Waist (cm) <FaRuler /></Form.Label>
              <Form.Control
                type="number"
                value={waist}
                onChange={(e) => setWaist(e.target.value)}
              />
            </Form.Group>
          </Col>

          <Col md={4}>
            <Form.Group>
              <Form.Label>Date</Form.Label>
              <Form.Control
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                required
              />
            </Form.Group>
          </Col>

          <Col md={4}>
            <Form.Group>
              <Form.Label>Upload Image <FaUpload /></Form.Label>
              <Form.Control
                type="file"
                id="fileInput"
                accept="image/*"
                onChange={handleImageUpload}
                required
              />
              {imagePreview && (
                <Image
                  src={imagePreview}
                  className="preview-image mt-2"
                  rounded
                />
              )}
            </Form.Group>
          </Col>
        </Row>

        <Button type="submit" className="mt-3">Log Progress</Button>
      </Form>

      <h4 className="mt-4">Previous Progress</h4>
      <Row>
        {progressData.length === 0 ? (
          <p>No progress entries yet.</p>
        ) : (
          progressData.map((progress) => (
            <Col md={4} key={progress._id}>
              <Card className="mb-4">
                <Card.Body>
                  <button onClick={() => handleDeleteClick(progress._id)}>
                    <FaTrashAlt />
                  </button>

                  <Image
                    src={`data:${progress.imageType};base64,${progress.image}`}
                    style={{ width: '100px' }}
                    rounded
                  />

                  <p>Weight: {progress.weight} kg</p>
                  <p>Biceps: {progress.biceps}</p>
                  <p>Chest: {progress.chest}</p>
                  <p>Waist: {progress.waist}</p>
                  <p>Date: {new Date(progress.date).toLocaleDateString()}</p>
                </Card.Body>
              </Card>
            </Col>
          ))
        )}
      </Row>

      <ConfirmationModal
        show={showModal}
        onHide={handleCloseModal}
        onConfirm={handleConfirmDelete}
        message="Are you sure you want to delete this progress?"
      />
    </Container>
  );
};

export default Transformation;