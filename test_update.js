import axios from 'axios';

const API_BASE_URL = "http://180.235.121.253:8093/";

async function testUpdate() {
  try {
    const data = new FormData();
    data.append('user_id', 1);
    data.append('full_name', 'Test User');
    data.append('age', 25);
    data.append('gender', 'Male');
    data.append('skill_level', 'Beginner');
    data.append('dominant_hand', 'Right');
    data.append('dominant_eye', 'Right');
    data.append('sport_type', 'Cricket');

    const response = await axios.post(`${API_BASE_URL}api/update-profile/`, data, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
    console.log('Success:', response.data);
  } catch (error) {
    if (error.response) {
      console.log('Error Status:', error.response.status);
      console.log('Error Data:', error.response.data);
    } else {
      console.log('Error:', error.message);
    }
  }
}

testUpdate();
