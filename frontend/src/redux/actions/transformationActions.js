import api from '../../services/api';

/* =========================
   VIEW PROGRESS
========================= */
export const viewProgress = () => async (dispatch) => {
  try {
    dispatch({ type: 'FETCH_PROGRESS_REQUEST' });

    const userInfo = JSON.parse(localStorage.getItem('userInfo'));
    const token = userInfo ? userInfo.token : null;

    if (!token) {
      console.error("No token found");
      return;
    }

    const { data } = await api.get('/transformations', {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    dispatch({
      type: 'FETCH_PROGRESS',
      payload: data,
    });
  } catch (error) {
    console.error('Error fetching progress:', error);
    dispatch({
      type: 'FETCH_PROGRESS_FAILURE',
      payload: error.message,
    });
  }
};

/* =========================
   ADD PROGRESS
========================= */
export const addProgress = (progressData) => async (dispatch) => {
  try {
    dispatch({ type: 'ADD_PROGRESS_REQUEST' });

    // FormData for file upload + other fields
    const formData = new FormData();
    formData.append('weight', progressData.weight);
    formData.append('biceps', progressData.biceps);
    formData.append('chest', progressData.chest);
    formData.append('waist', progressData.waist);
    formData.append('date', progressData.date);
    if (progressData.image) {
      formData.append('image', progressData.image); // append only if exists
    }

    const userInfo = JSON.parse(localStorage.getItem('userInfo'));
    const token = userInfo ? userInfo.token : null;

    if (!token) {
      console.error("No token found");
      return;
    }

    console.log("Sending FormData:", progressData);

    const { data } = await api.post('/transformations', formData, {
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "multipart/form-data", // must for file upload
      },
    });

    dispatch({
      type: 'ADD_PROGRESS',
      payload: data,
    });
  } catch (error) {
    console.error('Error adding progress:', error);
    dispatch({
      type: 'ADD_PROGRESS_FAIL',
      payload: error.message,
    });
  }
};

/* =========================
   REMOVE PROGRESS
========================= */
export const removeProgress = (id) => async (dispatch) => {
  try {
    dispatch({ type: 'REMOVE_PROGRESS_REQUEST' });

    const userInfo = JSON.parse(localStorage.getItem('userInfo'));
    const token = userInfo ? userInfo.token : null;

    if (!token) {
      console.error("No token found");
      return;
    }

    await api.delete(`/transformations/${id}`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    dispatch({
      type: 'REMOVE_PROGRESS',
      payload: id,
    });
  } catch (error) {
    console.error('Error deleting progress:', error);
    dispatch({
      type: 'REMOVE_PROGRESS_FAIL',
      payload: error.message,
    });
  }
};