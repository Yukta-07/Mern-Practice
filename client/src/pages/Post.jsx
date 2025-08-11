import React, { useEffect, useState } from 'react';

const Post = () => {
    const [post, setPost] = useState({
        title: "",
        description: "",
        author: "",
    });


 
    const [isEditing, setIsEditing] = useState(false); // State to manage textarea visibility

    const handleChange = (e) => {
        const { name, value } = e.target;
        setPost((prevPost) => ({
            ...prevPost,
            [name]: value,
        }));
    };

    const handleAddPostClick = () => {
        setIsEditing(true); // Show textarea when the button is clicked
    };

    const handleSubmit = async(e) => {
        e.preventDefault();
        // Here, you would typically send the post data to your backend
    
        // Reset the form or handle submission as needed
        setIsEditing(false);
        const response = await fetch("http://localhost:5000/api/content/post",{
     
            method:"POST",
            headers:{
                "Content-Type":"application/json"
            },
            body: JSON.stringify(post), 
        });
        if (!response.ok) {
            throw new Error('Failed to create post');
        } 
      
    } 
    
//  useEffect(() =>{
//     getPost();
//  },[])
    return (
        <section>
            <div className="container mt-5">
                <div className="commentBox">
                    <h5 className="title">Title:{post.title}</h5>
                    <p className="description">Description:{post.description}</p>
                    <small className="author">Author:{post.author}</small>
                    <button onClick={handleAddPostClick}>Add A Post</button>
                    
                    {isEditing && (
                        <form onSubmit={handleSubmit}>
                            <input
                                type="text"
                                name="title"
                                placeholder="Title"
                                value={post.title}
                                onChange={handleChange}
                                required
                            />
                            <textarea
                                name="description"
                                placeholder="Description"
                                value={post.description}
                                onChange={handleChange}
                                required
                            />
                            <input
                                type="text"
                                name="author"
                                placeholder="Author"
                                value={post.author}
                                onChange={handleChange}
                                required
                            />
                            <button type="submit">Submit Post</button>
                        </form>
                    )}
                </div>
            </div>
        </section>
    );
}

export default Post;
