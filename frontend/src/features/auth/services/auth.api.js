import axios from "axios";

let api = axios.create({
  baseURL: "",
  withCredentials: true
});

export let login = async (username, password) => {
  let res = await api.post("/api/auth/login", {
    username,
    password
  });
  return res.data;
};

export let register = async (username, email, password) => {
  let res = await api.post("/api/auth/register", {
    username,
    email,
    password
  });
  return res.data;
};

export let getme = async () => {
  let res = await api.get("/api/auth/get-me");
  return res.data;
};