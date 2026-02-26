import axios from 'axios'

let api = axios.create({
   baseURL: 'http://localhost:3000/api',
   withCredentials: true
})

export let getfeed = async () => {
   let data = await api.get('/posts/feeds')
   return data.data
}
export let createpost = async (imagefile, caption) => {
   let formData = new FormData()
   formData.append('image', imagefile)
   formData.append('caption', caption)

   let data = await api.post('/posts', formData)
   return data.data
}
export let likepost = async (postId)=>{
   console.log(postId);
   
   let res = await api.post('/posts/like/' +postId)
   return res.data
}
export let unlikepost = async (postid)=>{
   let res = await api.post('/posts/unlike/' +postid)
   return res.data
}