import axios from 'axios';

export const fetchFromAPI = async (url, body) => {
  try {
    const request = body
      ? axios.post(`/api/youtube/${url}`, body)
      : axios.get(`/api/youtube/${url}`);
    const { data } = await request;

    return data;
  } catch (error) {
    const message =
      error.response?.data?.error ||
      error.response?.data?.message ||
      error.message ||
      'Something went wrong while fetching data.';

    throw new Error(message);
  }
};
