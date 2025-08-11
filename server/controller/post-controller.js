const Post = require("../Models/post-model");

const createPost = async (req, res) => {
    try {
        const {title , description , author} = req.body;
        console.log("Received user data:", {title , description , author });
                const postExist = await User.find();
                if(postExist) {
                
                    return res.status(400).json({message:"post already exists"});
         
                }
                console.log(req.body); 
        
              const postCreated=  await Post.create({title, description , author } )
                res.status(200).json({message: postCreated})
            } catch (error) {
        res.status(500).json("internal server error")
            }
           
        }

module.exports = createPost;
