"use client";
import React, { useState, useEffect, useCallback, useRef } from "react";
import { get, post, deleteRequest } from "@/services/ApiEndPoints";
import toast from "react-hot-toast";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardFooter,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useRouter } from "next/navigation";
import Rte from "@/components/Rte/page";
import Spinner from "@/components/Loaders/spinner";
import { cn } from "@/lib/utils";
import ModelOverlay from "./ModelOverlay";
import { AnimatePresence } from "framer-motion";

function BlogBoard() {
  const router = useRouter();
  const [title, settitle] = useState(""); //To set Blog title
  const [content, setcontent] = useState(""); // To set blog content
  const [loading, setLoading] = useState(true); // to set loading; ui kabhi kabhi user jab unauthorized attempt karta h access karne ka tab kuch time ke liye uske pass admin rights aa jate h toh usko avoid karne ke liye.
  const [Blogs, setBlogs] = useState([]); // To render Blogs
  const [commentFilter, setcommentFilter] = useState(null); // To render comments accordingly
  const [commentsByBlog, setCommentsByBlog] = useState({}); // To get an array of comments
  const [commentByBlog, setCommentByBlog] = useState({}); // strictly string
  const [UserDetail, setUserDetail] = useState(null); // To fetch user deltails
  const [editorResetKey, setEditorResetKey] = useState(0); // text editor improvement
  const [page, setPage] = useState(1); // for pagination
  const [hasMore, setHasMore] = useState(true); // for pagination
  const [loadingblogs, setLoadingBlogs] = useState(false); // for pagination
  const [commentPages, setCommentPages] = useState({});
  const [loadingComments, setLoadingComments] = useState(false);
  const [hasMoreMap, setHasMoreMap] = useState({});
  const observerRef = useRef(); // for pagination
  const commentRef = useRef(); // for pagination
  const [image, setImage] = useState({ base64: null, name: '' });
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalImage, setModalImage] = useState(null);

  const fetchBlogs = async (page) => {
    if (loadingblogs) return;
    setLoadingBlogs(true);
    try {
      const response = await get(`/user/showBlogs?page=${page}&limit=5`);
      if (response.status === 200) {
        setBlogs((prev) => {
          const existingIds = new Set(prev.map((b) => b._id));
          const filtered = response.data.blogs.filter(
            (b) => !existingIds.has(b._id)
          );
          return [...prev, ...filtered];
        });
        setHasMore(page < response.data.totalPages);
      }
    } catch (error) {
      console.error(error);
      toast.error("Error fetching blogs");
    } finally {
      setLoadingBlogs(false);
    }
  };

  useEffect(() => {
    const init = async () => {
      try {
        const userRes = await get("/user/user");
        setUserDetail(userRes.data.user);
      } catch (error) {
        if (error.status === 401) {
          router.push("/login");
          toast.error("You need to be logged in");
        } else {
          console.error(error);
        }
      } finally {
        setLoading(false);
      }
    };
    init();
    fetchBlogs(page);
  }, [page]);

  const handleForm = async (e) => {
    try {
      e.preventDefault();
      const payload = { title, content };
    if (image && image.base64) {
      payload.image = image.base64;
    }

    const request = await post("/admin/writeBlog", payload);
      const response = request.data;
      console.log(response);
      if (request.status == 200) {
        toast.success("Blog Created successfully");
        setcontent("");
        settitle("");
        setImage(null);
        setEditorResetKey((prev) => prev + 1);
        const { data } = await get("/user/showBlogs");
        setBlogs(data.blogs);
      }
    } catch (error) {
      toast.error("Error creating blog");
      console.log(error);
    }
  };

  const handleLogout = useCallback(async () => {
    try {
      const request = await get("/api/auth/logout");
      if (request.status === 200) {
        toast.success("Logout Successful");
        router.push("/login");
      }
    } catch (error) {
      console.log(error);
    }
  }, [router]);

  const handleBlogDelete = useCallback(async (blogId, blogTitle) => {
    try {
      const request = await deleteRequest(`/admin/deleteBlog/${blogId}`);
      if (request.status === 200) {
        toast.success(`"${blogTitle}" deleted successfully`);
        const { data } = await get("/user/showBlogs");
        setBlogs(data.blogs);
      }
    } catch (error) {
      console.error(error);
      toast.error("Failed to delete blog");
    }
  }, []);

  const loadComments = useCallback(
    async (blogId) => {
      const page = commentPages[blogId] || 1;
      const hasMore = hasMoreMap[blogId] ?? true;
      if (!blogId || loadingComments || !hasMore) return;
      setLoadingComments(true);
      try {
        const response = await get(
          `/user/showComments?page=${page}&limit=10&id=${blogId}`
        );
        const newComments = response.data.comments;
        if (response.status === 200) {
          setCommentsByBlog((prevComments) => ({
            ...prevComments,
            [blogId]: [...(prevComments[blogId] || []), ...newComments],
          }));
          setCommentPages((prev) => ({
            ...prev,
            [blogId]: page + 1,
          }));
          setHasMoreMap((prev) => ({
            ...prev,
            [blogId]: page < response.data.totalPages,
          }));
        }
      } catch (error) {
        console.error(error);
        toast.error("Error fetching comments");
      } finally {
        setLoadingComments(false);
      }
    },
    [commentPages, hasMoreMap, loadingComments]
  );

  const handleComment = useCallback(
    async (e, blogId) => {
      e.preventDefault();
      const typedComment = commentByBlog[blogId]?.trim();
      if (!typedComment) {
        toast.error("Please write something before submitting");
        return;
      }
  
      try {
        const request = await post(`/user/writeComment/${blogId}`, {
          comment: typedComment,
        });
  
        if (request.status === 200) {
          toast.success("Comment successfully posted");
          const newComment = request.data.comment; 
          setCommentByBlog((prev) => ({ ...prev, [blogId]: "" }));
          setCommentsByBlog((prev) => ({
            ...prev,
            [blogId]: [newComment, ...(prev[blogId] || [])], 
          }));
        }
      } catch (error) {
        console.error(error);
        toast.error("Failed to post comment");
      }
    },
    [commentByBlog]
  );
  
  const handleCommentDelete = useCallback(async (commentId, blogId) => {
    try {
      const request = await deleteRequest(`/user/deleteComment/${commentId}/${blogId}`);
      if (request.status === 200) {
        toast.success("Comment deleted successfully");
  
        setCommentsByBlog((prev) => ({
          ...prev,
          [blogId]: prev[blogId]?.filter((c) => c._id !== commentId),
        }));
      }
    } catch (error) {
      console.error(error);
      toast.error("Failed to delete comment");
    }
  }, []);
  
  const handleLike = useCallback(
    async (blogId) => {
      try {
        const updatedBlogs = Blogs.map((blog) => {
          if (blog._id !== blogId) return blog;

          const isLiked = blog.likes.includes(UserDetail._id);
          return {
            ...blog,
            likes: isLiked
              ? blog.likes.filter((id) => id !== UserDetail._id)
              : [...blog.likes, UserDetail._id],
          };
        });

        setBlogs(updatedBlogs);

        await post(`/user/likeBlog/${blogId}`);
      } catch (error) {
        console.error(error);
        toast.error("Failed to like blog");
      }
    },
    [UserDetail, Blogs]
  );

async function convertToBase64(e) {
  const file = e.target.files[0];
  if (!file) return;

  
  const maxSize = 3.7 * 1024 * 1024; 
  if (file.size > maxSize) {
    toast.error(`File must be smaller than ${Math.round(maxSize/1024/1024)}MB`);
    e.target.value = ''; 
    return;
  }

  const reader = new FileReader();
  reader.readAsDataURL(file);
  
  return new Promise((resolve) => {
    reader.onload = () => {
      setImage({
        base64: reader.result,
        name: file.name,
        size: file.size
      });
      resolve();
    };
    reader.onerror = () => {
      toast.error("Error reading file");
      e.target.value = '';
    };
  });
}

  const lastBlogRef = useCallback(
    (node) => {
      if (observerRef.current) observerRef.current.disconnect();

      observerRef.current = new IntersectionObserver((entries) => {
        if (entries[0].isIntersecting && hasMore) {
          setPage((prevPage) => prevPage + 1);
        }
      });

      if (node) observerRef.current.observe(node);
    },
    [hasMore]
  );

  const lastCommentRef = useCallback(
    (node, blogId) => {
      if (commentRef.current) commentRef.current.disconnect();

      commentRef.current = new IntersectionObserver((entries) => {
        if (entries[0].isIntersecting && hasMoreMap) {
          loadComments(blogId);
        }
      });

      if (node) commentRef.current.observe(node);
    },
    [hasMoreMap, loadComments, loadingComments]
  );

  if (loading) {
    return (
      <>
        <Spinner size={32} className={"flex justify-center items-center"} />
      </>
    );
  }

  return (
    <div className="p-8 w-[100vw] min-h-screen">
      <Button onClick={handleLogout} variant="destructive">
        Logout
      </Button>
      {UserDetail.role === "admin" && (
        <div>
          <h1 className="text-3xl text-center font-bold mb-3">Create Blog</h1>
          <form onSubmit={(e) => handleForm(e)}>
            <label
              htmlFor="title"
              className="block text-xl font-bold mb-2 text-[#FACC15]"
            >
              Title
            </label>
            <input
              type="text"
              id="title"
              onChange={(e) => settitle(e.target.value)}
              value={title}
              className="px-3 py-2 w-full border rounded mb-3 shadow text-black font-bold"
              required
            />
            <div className="space-y-2">
              <label
                htmlFor="image"
                className="block text-xl font-bold mb-2 text-[#FACC15]"
              >
                Upload image (if any, Max 3.7MB)
              </label>

              <div className="flex items-center gap-3">
                <label
                  htmlFor="image"
                  className="cursor-pointer bg-[#FACC15] hover:bg-yellow-400 text-black font-bold py-2 px-4 rounded-md transition-colors duration-300"
                >
                  Choose File
                </label>

                <span className="text-white truncate max-w-xs">
                  {image && image.name ? "Selected: " + image.name : "No file chosen"}
                </span>

                {image && image.name && (
                  <button
                    type="button"
                    onClick={() => setImage(null)}
                    className="text-red-500 hover:text-red-400 ml-2"
                  >
                    ✕
                  </button>
                )}
              </div>

              <input
                type="file"
                id="image"
                onChange={(e) => {
                  const file = e.target.files[0];
                  if (file) {
                    convertToBase64(e);
                  }
                }}
                className="hidden"
                accept="image/*"
              />
            </div>
            <label
              htmlFor="content"
              className="block text-xl font-bold mb-2 text-[#FACC15]"
            >
              Content
            </label>
            <Rte
              id="content"
              key={editorResetKey}
              editorContent={content}
              setEditorContent={setcontent}
            />
            <button
              type="submit"
              className="bg-blue-700 text-lg px-4 py-3 mt-3 text-white rounded-md"
            >
              Submit
            </button>
          </form>
        </div>
      )}
      <h1 className="text-6xl text-center font-bold mt-4 mb-5 text-white">
        Blogs
      </h1>
      {Blogs.length === 0 ? (
        <p className="text-center text-white"> No Blogs Yet</p>
      ) : (
        Blogs.map((blog, index) => (
          <Card
            ref={index === Blogs.length - 1 ? lastBlogRef : null}
            key={blog._id}
            className="mb-6 border border-yellow-400/30 bg-black text-white rounded-xl shadow-lg transition-transform hover:scale-[1.02] hover:shadow-xl"
          >
            <CardHeader className="p-4 border-b border-yellow-400/10">
              <CardTitle className="text-4xl font-extrabold text-white hover:text-[#FACC15] transition-all duration-300 tracking-wide uppercase shadow-lg hover:shadow-xl">
                {blog.title}
              </CardTitle>

              <div className="mt-2 flex flex-wrap items-center text-sm text-[#AAAAAA] gap-3">
                <span className="flex items-center gap-1">
                  ✍️{" "}
                  <span className="text-[#FACC15] font-medium">
                    {blog.author.email.split("@")[0]}
                  </span>
                </span>
                <span className="flex items-center gap-1">
                  🕰️{" "}
                  {new Date(blog.createdAt).toLocaleDateString("en-US", {
                    year: "numeric",
                    month: "short",
                    day: "numeric",
                  })}
                </span>
              </div>
            </CardHeader>

            <CardContent className="p-4 text-[#CCCCCC] leading-relaxed">
              {blog.image ? (
                <img
                  src={blog.image}
                  alt="Blog visual"
                  className="w-full h-auto max-h-72 object-cover rounded-lg mb-4 border border-yellow-400/20 shadow transition-opacity duration-300"
                  loading="lazy"
                  onClick={() => {
                    setIsModalOpen(true);
                    setModalImage(blog.image);
                  }}
                />
              ) : (
                ""
              )}
              <div dangerouslySetInnerHTML={{ __html: blog.content }} />
            </CardContent>
            <CardFooter className="p-4 border-t border-yellow-400/10 flex justify-between items-center">
              <div className="flex gap-6 text-[#7D7D7D]">
                <button
                  onClick={() => {
                    setcommentFilter((prevId) =>
                      prevId === blog._id ? null : blog._id
                    );
                    loadComments(blog._id);
                  }}
                  className="flex items-center gap-2 hover:text-[#FACC15] transition-colors"
                >
                  Comment
                  <span
                    className={`transition-transform ${
                      commentFilter === blog._id ? "rotate-180" : ""
                    }`}
                  >
                    ▼
                  </span>
                </button>

                <button
                  onClick={() => handleLike(blog._id)}
                  className="flex items-center gap-1 hover:text-[#FACC15] transition-colors"
                >
                  {blog.likes.length} 👍
                </button>
              </div>

              {UserDetail.role === "admin" && (
                <Button
                  onClick={() => handleBlogDelete(blog._id, blog.title)}
                  variant="destructive"
                  className="text-sm"
                >
                  Delete Blog
                </Button>
              )}
            </CardFooter>
            <div
              className={cn(
                "w-full px-4 py-2 overflow-hidden transition-[max-height] duration-500 ease-in-out border-t border-yellow-400/10",
                commentFilter === blog._id ? "max-h-[60vh]" : "max-h-0"
              )}
            >
              <form
                onSubmit={(e) => handleComment(e, blog._id)}
                className="w-full mt-2 space-y-2"
              >
                <textarea
                  value={commentByBlog[blog._id] || ""}
                  onChange={(e) => {
                    const val = e.target.value;
                    e.target.style.height = "auto";
                    e.target.style.height = `${e.target.scrollHeight}px`;
                    setCommentByBlog((prev) => ({ ...prev, [blog._id]: val }));
                  }}
                  className="w-full resize-none px-4 py-3 text-white bg-black border border-yellow-400/30 placeholder-yellow-300 rounded-lg shadow-inner shadow-yellow-500/10 focus:outline-none focus:ring-2 focus:ring-yellow-400 focus:border-yellow-500 transition duration-300"
                  placeholder="Write your comment here..."
                ></textarea>
                <button
                  type="submit"
                  className="bg-[#FACC15] text-black text-sm py-2 px-4 rounded-md hover:bg-yellow-400 transition"
                >
                  Post comment
                </button>
              </form>
              <div className="mt-4 space-y-3">
                {(commentsByBlog[blog._id]?.length || 0) === 0 ? (
                  <div className="text-lg text-center text-yellow-400">
                    No comments yet
                  </div>
                ) : (
                  (commentsByBlog[blog._id] || []).map(
                    (ComBlog, commentIndex, arr) => (
                      <div className="flex flex-col mb-6" key={ComBlog._id}>
                        <hr />
                        <div className="flex items-center gap-2 mb-1">
                          <span className="text-[#FACC15] font-semibold italic">
                            {ComBlog.user.email.split("@")[0]}
                          </span>
                          <span className="text-[#AAAAAA] text-lg">&#8226;</span>
                          <div className="text-[#AAAAAA] text-sm">
                            {new Date(ComBlog.createdAt).toLocaleDateString(
                              "en-US",
                              {
                                year: "numeric",
                                month: "short",
                                day: "numeric",
                              }
                            )}
                          </div>
                        </div>
                        <div
                          ref={
                            commentIndex === arr.length - 1
                              ? (node) => lastCommentRef(node, blog._id)
                              : null
                          }
                          key={ComBlog._id}
                          className="flex justify-between items-start p-3 ml-3"
                        >
                          <div className="text-[#CCCCCC] break-words w-full">
                            {ComBlog.content}
                          </div>
                          {UserDetail._id === ComBlog.user._id && (
                            <Button
                              onClick={() =>
                                handleCommentDelete(ComBlog._id, blog._id)
                              }
                              variant="destructive"
                              size="sm"
                              className="ml-2"
                            >
                              Delete
                            </Button>
                          )}
                        </div>
                      </div>
                    )
                  )
                )}
              </div>
            </div>
          </Card>
        ))
      )}
      <AnimatePresence>
        {isModalOpen && (
          <ModelOverlay
            isModalOpen={isModalOpen}
            setIsModalOpen={setIsModalOpen}
            image={modalImage}
          />
        )}
      </AnimatePresence>
    </div>
  );
}

export default BlogBoard;
