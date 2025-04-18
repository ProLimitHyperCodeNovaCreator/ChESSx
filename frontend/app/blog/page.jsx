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

  const fetchBlogs = async (page) => {
    if (loadingblogs) return;
    setLoadingBlogs(true);
    try {
      const response = await get(`/user/showBlogs?page=${page}&limit=5`);
      if (response.status === 200) {
        setBlogs((prev) => {
          const existingIds = new Set(prev.map((b) => b._id));
          const filtered = response.data.blogs.filter((b) => !existingIds.has(b._id));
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
      const request = await post("/admin/writeBlog", { title, content });
      const response = request.data;
      console.log(response);
      if (request.status == 200) {
        toast.success("Blog Created successfully");
        setcontent("");
        settitle("");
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
          setCommentByBlog((prev) => ({ ...prev, [blogId]: "" }));
          loadComments(blogId);
        }
      } catch (error) {
        console.error(error);
        toast.error("Failed to post comment");
      }
    },
    [commentByBlog, loadComments]
  );

  const handleCommentDelete = useCallback(async (commentId, blogId) => {
    try {
      const request = await deleteRequest(
        `/user/deleteComment/${commentId}/${blogId}`
      );
      if (request.status === 200) {
        toast.success("Comment deleted successfully");
        const { data } = await get(`/user/showComments/${blogId}`);
        setCommentsByBlog((prev) => ({
          ...prev,
          [blogId]: data.comments,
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
    (node) => {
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
              className="px-3 py-2 w-full border rounded shadow text-black font-bold"
              required
            />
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
            className="mb-2"
          >
            <CardHeader>
              <CardTitle className="text-3xl">{blog.title}</CardTitle>
            </CardHeader>
            <CardContent>
              <div dangerouslySetInnerHTML={{ __html: blog.content }} />
            </CardContent>
            <CardFooter>
              <div className="flex w-full px-3 py-2 justify-between">
                <div className="flex justify-between w-40 text-[#7D7D7D]">
                  <p
                    onClick={() => {
                      setcommentFilter((prevId) =>
                        prevId === blog._id ? null : blog._id
                      );
                      loadComments(blog._id);
                    }}
                    className="hover:text-blue-600 cursor-pointer flex items-center gap-2"
                  >
                    Comment
                    <span
                      className={`transition-transform ${
                        commentFilter === blog._id ? "rotate-180" : ""
                      }`}
                    >
                      ▼
                    </span>
                  </p>
                  <p
                    onClick={() => {
                      handleLike(blog._id);
                    }}
                    className="hover:text-blue-600 cursor-pointer flex items-center"
                  >
                    {blog.likes.length} 👍
                  </p>
                </div>
                {UserDetail.role === "admin" && (
                  <Button
                    onClick={() => handleBlogDelete(blog._id, blog.title)}
                    variant="destructive"
                  >
                    Delete Blog
                  </Button>
                )}
              </div>
            </CardFooter>
            <div
              className={cn(
                "w-full px-3 flex flex-col items-start overflow-hidden transition-[max-height] duration-500 ease-in-out",
                commentFilter === blog._id ? "max-h-[60vh]" : "max-h-0"
              )}
            >
              <form
                onSubmit={(e) => handleComment(e, blog._id)}
                className="w-full mt-2"
              >
                <textarea
                  value={commentByBlog[blog._id] || ""}
                  onChange={(e) => {
                    const val = e.target.value;
                    e.target.style.height = "auto";
                    e.target.style.height = `${e.target.scrollHeight}px`;
                    setCommentByBlog((prev) => ({ ...prev, [blog._id]: val }));
                  }}
                  className="w-full resize-none px-4 py-3 text-white bg-black border border-yellow-400/30 placeholder-yellow-300 rounded-lg shadow-inner shadow-orange-500/10 focus:outline-none focus:ring-2 focus:ring-yellow-400 focus:border-yellow-500 transition duration-300"
                  type="text"
                  id="comment"
                  placeholder="Write your comment here."
                ></textarea>
                <button
                  type="submit"
                  className="bg-blue-700 text-sm mb-3 p-2 text-white rounded-md"
                >
                  Post comment
                </button>
              </form>
              {(commentsByBlog[blog._id]?.length || 0) === 0 ? (
                <div className="text-lg w-full text-black text-center mt-5 text-yellow-400">
                  No comments yet
                </div>
              ) : (
                (commentsByBlog[blog._id] || []).map((ComBlog) => (
                  <div
                    ref={
                      index === arr.length - 1
                        ? (node) => lastCommentRef(node, blog._id)
                        : null
                    }
                    key={ComBlog._id}
                    className="w-full flex flex-col justify-between px-4 md:flex-row"
                  >
                    <div className="text-md text-black min-h-fit w-full mb-2 p-2">
                      {ComBlog.content}
                    </div>
                    {UserDetail._id === ComBlog.user && (
                      <Button
                        onClick={() =>
                          handleCommentDelete(ComBlog._id, blog._id)
                        }
                        variant="destructive"
                      >
                        Delete
                      </Button>
                    )}
                  </div>
                ))
              )}
            </div>
          </Card>
        ))
      )}
    </div>
  );
}

export default BlogBoard;
