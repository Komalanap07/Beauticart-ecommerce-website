import API from "../api.js";

export const register = async (data) => {
  const res = await API.post("/user/register", data);
  return res.data;
};
export const login = async (data) => {
  const res = await API.post("/user/login", data);
  localStorage.setItem("user", JSON.stringify(res.data)); // save token
  return res.data;
};
