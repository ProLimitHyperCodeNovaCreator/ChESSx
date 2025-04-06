'use client'
import React, {useState, useEffect} from 'react';
import { get, post, deleteRequest } from '@/services/ApiEndPoints';
import toast from 'react-hot-toast';
import {
    Card,
    CardContent,
    CardHeader,
    CardTitle,
    CardFooter
  } from "@/components/ui/card";
import { Button } from '@/components/ui/button';
import { useRouter } from 'next/navigation';
import Rte from '@/components/Rte/page';

function blogBoard() {
    const router = useRouter();
    const [title, settitle] = useState('');                   //To set Blog title
    const [content, setcontent] = useState('');               // To set blog content
    const [role, setRole] = useState('user');                 // To set user role
    const [loading, setLoading] = useState(true);             // to set loading; ui kabhi kabhi user jab unauthorized attempt karta h access karne ka tab kuch time ke liye uske pass admin rights aa jate h toh usko avoid karne ke liye.
    const [Blogs, setBlogs] = useState([]);                   // To render Blogs
    const [commentFilter, setcommentFilter] = useState(null);           // To render comments accordingly
    const [comment, setComment] = useState('');                         // To set comment content
    const [Comments, setComments] = useState([]);                       // To get an array of comments
    const [UserDetail, setUserDetail] = useState(null);                 // To fetch user deltails


    useEffect(()=>{
        const fetchUser= async()=>{
            try {
                const request = await get('/user/user');
                const response = request.data;
                const user = response.user;
                setUserDetail(user);
                setRole(user.role);
                setLoading(false);
                console.log(response);
            } catch (error) {
                console.log(error);
                if(error.status===401){
                    router.push("/login");
                    toast.error("You need to be logged in to see the blogs");
                }
            }
        };
        const fetchBlogs = async()=>{
            try {
                const blogRequest = await get('/user/showBlogs');
                const blogResponse = blogRequest.data;
                setBlogs(blogResponse.blogs);
                console.log(blogResponse);
            } catch (error) {
                console.log(error);
            }
        };
        fetchUser();
        fetchBlogs();
    },[]);

    const handleForm = async()=>{
        try {
            const request = await post('/admin/writeBlog',{title, content});
            const response = request.data;
            console.log(response);
            if(request.status==200){
                toast.success('Blog Created successfully');
                setcontent('');
                settitle('');
            }
        } catch (error) {
            toast.error("Error creating blog")
            console.log(error);
        }
    }

    const handleLogout = async()=>{
        try {
            const request = await get('/api/auth/logout');
            if(request.status==200){
                toast.success('Logout Successfull');
                router.push('/login');
            }
        } catch (error) {
            console.log(error);
        }
    }

    const handleBlogDelete = async(blogId, blogtitle)=>{
        try {
            const request = await deleteRequest(`/api/admin/deleteBlog/${blogId}`);
            if(request.status==200){
                toast.success(`${blogtitle} deleted sucessfully`);
                const blogRequest = await get('/user/showBlogs');
                const blogResponse = blogRequest.data;
                setBlogs(blogResponse.blogs);
            }
        } catch (error) {
            console.log(error);
        }
    }

    const handleComment = async(e,blogId)=>{
        e.preventDefault();
        try {
            const request = await post(`/user/writeComment/${blogId}`,{comment});
            if(request.status==200){
                const response = request.data;
                console.log(response);
                toast.success("Comment successfully posted");
                setComment('');
                loadComments(blogId);
            }
        } catch (error) {
            console.log(error);
        }
    }

    const loadComments = async(blogId)=>{
        try {
            const request = await get(`/user/showComments/${blogId}`);
            const response = request.data;
            setComments(response.comments);
            console.log(response);
        } catch (error) {
            console.log(error);
        }
    }

    const handleCommentDelete = async(commentId, blogId)=>{
        try {
            const request = await deleteRequest(`/user/deleteComment/${commentId}/${blogId}`);
            if(request.status == 200){
                toast.success("Comment deleted succesfully");
                const request2 = await get(`/user/showComments/${blogId}`);
                const response = request2.data;
                setComments(response.comments);
            }
        } catch (error) {
            console.log(error);
        }
    }

    const handleLike = async(blogId,islike)=>{
        try {
            setBlogs(prevBlogs =>
                prevBlogs.map(blog =>
                    blog._id === blogId
                        ? { 
                            ...blog, 
                            likes: islike
                                ? blog.likes.filter(id => id !== UserDetail._id)  
                                : [...blog.likes, UserDetail._id] 
                          }
                        : blog
                )
            );
            const request = await post(`/user/likeBlog/${blogId}`,{isliked: !islike});
        } catch (error) {
            console.log(error);
        }
    }

    if(loading){
        return(
            <p>Loading...</p>
        );
    }
    
  return (
    <div className='p-8 w-[100vw] min-h-screen'>
        <Button onClick={handleLogout} variant="destructive">Logout</Button>
        {role === 'admin'&&(
            <div>
                <h1 className='text-3xl text-center font-bold mb-3'>Create Blog</h1>
                <form onSubmit={handleForm}>
                    <label htmlFor="title" className="block text-xl font-bold mb-2 text-[#FACC15]">Title</label>
                    <input type="text" id="title" onChange={(e)=>settitle(e.target.value)} value={title} className='px-3 py-2 w-full border rounded shadow text-black font-bold' required/>
                    <label htmlFor="content" className="block text-xl font-bold mb-2 text-[#FACC15]">Content</label>
                    <Rte id="content" editorContent={content} setEditorContent={setcontent}/>
                    <button type="submit" className='bg-blue-700 text-lg px-4 py-3 mt-3 text-white rounded-md'>Submit</button>
                </form>
            </div>
        )}
        <h1 className='text-6xl text-center font-bold mt-4 mb-5'>Blogs</h1>
        {Blogs.length===0?(
            <p className='text-center'> No Blogs Yet</p>
        ):(
            Blogs.map((blog)=>(
                <Card key={blog._id} className="mb-2">
                    <CardHeader>
                        <CardTitle className="text-3xl">{blog.title}</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div dangerouslySetInnerHTML={{ __html: blog.content }}/>
                    </CardContent>
                    <CardFooter>
                        <div className="flex w-full px-3 py-2 justify-between">
                            <div className="flex justify-between w-40 text-[#7D7D7D]">
                                <p onClick={() => {setcommentFilter(prevId => prevId === blog._id ? null : blog._id); loadComments(blog._id);}}  className='hover:text-blue-600 cursor-pointer flex items-center gap-2'>
                                    Comment
                                    <span className={`transition-transform ${commentFilter === blog._id ? 'rotate-180' : ''}`}>
                                        ▼
                                    </span>
                                </p>
                                <p onClick={()=>{handleLike(blog._id, blog.likes.includes(UserDetail._id))}} className='hover:text-blue-600 cursor-pointer flex items-center'>{blog.likes.length} 👍</p>
                            </div>
                            {role === 'admin'&&(<Button onClick={()=>handleBlogDelete(blog._id, blog.title)} variant="destructive">Delete Blog</Button>)}
                        </div>
                    </CardFooter>
                    <div className={`w-full py-2 px-3 flex flex-col items-start transition-all overflow-y-scroll duration-750 overflow-y-hidden ${commentFilter === blog._id  ? "max-h-[60vh]" : "max-h-[0vh] invisible"}`}>
                        <form onSubmit={(e)=>handleComment(e,blog._id)} className='w-full mt-2'>
                            <textarea value={comment} onChange={(e)=>{setComment(e.target.value); e.target.style.height = "auto"; e.target.style.height = `${e.target.scrollHeight}px`;}} className='w-full resize-none px-3 py-2' type="text" id="" placeholder='Write your comment here.'></textarea>
                            <button type="submit" className='bg-blue-700 text-sm mb-3 p-2 text-white rounded-md'>Post comment</button>
                        </form>
                        {Comments.length === 0 ? (<div className='text-lg w-full text-black text-center mt-5'>No comments yet</div>):(
                            Comments.map((ComBlog)=>(
                                <div key={ComBlog._id} className='w-full flex flex-col justify-between px-4 md:flex-row'>
                                    <div className="text-md text-black min-h-fit w-full mb-2 p-2">{ComBlog.content}</div>
                                    {UserDetail._id === ComBlog.user && (<Button onClick={()=>handleCommentDelete(ComBlog._id,blog._id)} variant="destructive">Delete</Button>)}
                                </div>
                            ))
                        )}
                    </div>
                </Card>
            ))
        )}
    </div>
  )
}

export default blogBoard