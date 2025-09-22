import { serverURL } from "./serverURL"
import { commonApi } from "./commonApi"


//api to add Article data

export const addArticleDataAPI = async (reqBody) => {
  return await commonApi("POST", `${serverURL}/articles `, reqBody)
}


//api to get Article data

export const getArticleDataAPI = async () => {
  return await commonApi("GET", `${serverURL}/articles `, "")
}

//api to delete Article data

export const deleteArticleDataAPI = async (id) => {
  return await commonApi("DELETE", `${serverURL}/articles/${id} `, "")
}

// api to get edit Article data

export const getArticleDataByIdAPI = async (id) => {
  return await commonApi("GET", `${serverURL}/articles/${id}`, "");
};

// api to update edit Article data

export const updateArticleDataIdAPI = async (id, reqBody) => {
  return await commonApi("PUT", `${serverURL}/articles/${id}`, reqBody);
};

// api to register user data

export const registerDataIdAPI = async (id, reqBody) => {
  
  try {
    const response = await commonApi("PUT", `${serverURL}/users/${id}`, reqBody);
    return response;
  } catch (error) {
    console.error("Failed to update user:", error);
    throw error;
  }
};

// api to login user data

export const loginDataIdAPI = async (id, reqBody) => {
  
  try {
    const response = await commonApi("PUT", `${serverURL}/users/${id}`, reqBody);
    return response;
  } catch (error) {
    console.error("Failed to update user:", error);
    throw error;
  }
};