import React from 'react'

const MakePost = () => {
  return (
   <section className="post">
    <div className="container">
        <div className="post-content">
            <textarea name="post" id="post">
                <h6>title:</h6>
                <p>description:</p>
                <small>author</small>
            </textarea>
        </div>
    </div>
   </section>
  )
}

export default MakePost;