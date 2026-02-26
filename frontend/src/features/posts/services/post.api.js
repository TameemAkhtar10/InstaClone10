import axios from "axios";

let api = axios.create({
  baseURL: "",
  withCredentials: true
});

export let getfeed = async () => {
  let res = await api.get("/api/posts/feeds");
  return res.data;
};

export let createpost = async (imagefile, caption) => {
  let formData = new FormData();
  formData.append("image", imagefile);
  formData.append("caption", caption);

  let res = await api.post("/api/posts", formData);
  return res.data;
};

export let likepost = async (postId) => {
  let res = await api.post("/api/posts/like/" + postId);
  return res.data;
};

export let unlikepost = async (postId) => {
  let res = await api.post("/api/posts/unlike/" + postId);
  return res.data;
};