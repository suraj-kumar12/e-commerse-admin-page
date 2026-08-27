import axios from "axios";

const apiUrl = import.meta.env.VITE_API_URL;
console.log(apiUrl);

// using for post api..........
export const postData = async (url, formData) => {
  try {
    const response = await axios.post(apiUrl + url, formData, {
      headers: {
        Authorization: `Bearer ${localStorage.getItem("accesstoken")}`,
        "Content-Type": "application/json",
      },
    });
    return response.data;
  } catch (error) {
    console.log(error);
    throw error;
  }
};

// using for get api.........
export const fetchDataFromApi = async (url) => {
  try {
    const params = {
      headers: {
        Authorization: `Bearer ${localStorage.getItem("accesstoken")}`,
        "Content-Type": "application/json",
      },
    };

    const response = await axios.get(apiUrl + url, params);
    return response.data;
  } catch (error) {
    console.log(error);
    throw error;
  }
};

// ........put api for uploadImage...............
export const uploadImage = async (url, updatedData) => {
  try {
    const params = {
      headers: {
        Authorization: `Bearer ${localStorage.getItem("accesstoken")}`,
        "Content-Type": "multipart/form-data",
      },
    };

    var response;
    await axios.put(apiUrl + url, updatedData, params).then((res) => {
      response = res;
    });

    return response;
  } catch (error) {
    console.log(error);
    throw error;
  }
};

// post imAGE ...........
export const uploadImages = async (url, formData) => {
  try {
    const params = {
      headers: {
        Authorization: `Bearer ${localStorage.getItem("accesstoken")}`,
        "Content-Type": "multipart/form-data",
      },
    };

    var response;
    await axios.post(apiUrl + url, formData, params).then((res) => {
      response = res;
    });

    return response;
  } catch (error) {
    console.log(error);
    throw error;
  }
};

// ...........put edit data..............
export const editData = async (url, updatedData) => {
  try {
    const params = {
      headers: {
        Authorization: `Bearer ${localStorage.getItem("accesstoken")}`,
      },
    };

    var response;
    await axios.put(apiUrl + url, updatedData, params).then((res) => {
      response = res;
    });
    return response;
  } catch (error) {
    return error?.response?.data || { message: error.message, error: true };
    console.log(error);
  }
};

// delete image
export const deleteImages = async (url) => {
  const params = {
    headers: {
      Authorization: `Bearer ${localStorage.getItem("accesstoken")}`,
      "Content-Type": "application/json",
    },
  };

  const { res } = await axios.delete(apiUrl + url, params);
  return res;
};

// deleteData ................
export const deleteData = async (url) => {
  const params = {
    headers: {
      Authorization: `Bearer ${localStorage.getItem("accesstoken")}`,
      "Content-Type": "application/json",
    },
  };
  const { res } = await axios.delete(apiUrl + url, params);
  return res;
};

// ........deleteMultipleData...........
export const deleteMultipleData = async (url, data) => {
  try {
    const res = await axios.delete(apiUrl + url, {
      headers: {
        Authorization: `Bearer ${localStorage.getItem("accesstoken")}`,
        "Content-Type": "application/json",
      },
      data: data,
    });
    return res.data;
  } catch (error) {
    throw error;
  }
};


