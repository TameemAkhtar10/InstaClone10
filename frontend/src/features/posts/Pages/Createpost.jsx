import { useRef, useState } from 'react'
import React from 'react'
import '../styles/CreatePost.scss'
import { UsePost } from '../hooks/usepost'
import { useNavigate } from 'react-router'
const Createpost = () => {
  let navigate = useNavigate()
  const [caption, setcaption] = useState('')
  let postfield = useRef(null)
  let { loading, handlecreatepost } = UsePost()


  let submithandler = async (e) => {
    e.preventDefault()
    try {
      console.log("submit start")

      let file = postfield.current.files[0]
      await handlecreatepost(file, caption)

      console.log("after create")

      navigate('/')
      console.log("after navigate")
      setcaption('')
    } catch (err) {
      console.log(err);

    }
  }

  return (
    <div className="create-post-container">
      <div className="form-card">
        <h2 className="heading">Create New Post</h2>

        <form className="post-form" onSubmit={submithandler}>
          <div className="upload-section">
            <label htmlFor="addimage" className="upload-label">
              <div className="upload-box">
                <svg className="upload-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
                </svg>
                <span className="upload-text">Upload Image Post Here</span>
                <span className="upload-hint">Click to browse</span>
              </div>
            </label>
            <input 
            required
              ref={postfield}
              type="file"
              hidden
              name="addimage"
              id="addimage"
              accept="image/*"
            />
          </div>

          <div className="input-group">
            <label htmlFor="caption" className="label">Caption</label>
            <textarea
              value={caption}
              onChange={(e) => {
                setcaption(e.target.value)
              }}
              name="caption"
              id="caption"
              placeholder="Write a caption..."
              rows="4"
              className="caption-textarea"
            />
          </div>

          <button type="submit" className="submit-btn">
            Create Post
          </button>
        </form>
      </div>
    </div>
  )
}

export default Createpost