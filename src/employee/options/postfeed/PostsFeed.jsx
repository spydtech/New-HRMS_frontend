// // src/pages/.../PostsFeed.jsx
// import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
// import {
//   FiImage,
//   FiSend,
//   FiHeart,
//   FiMessageCircle,
//   FiTrash2,
//   FiX,
//   FiMoreVertical,
// } from "react-icons/fi";
// import { postsAPI } from "../../../services/api";

// const MAX_IMAGE_SIZE = 10 * 1024 * 1024;
// const FALLBACK_AVATAR =
//   "https://ui-avatars.com/api/?name=?&background=2A546D&color=fff";

// const errMsg = (err) =>
//   err?.response?.data?.detail ||
//   err?.response?.data?.message ||
//   err?.message ||
//   "Something went wrong";

// const avatarFor = (person) =>
//   person?.profile_image || person?.profileImage || FALLBACK_AVATAR;

// const timeAgo = (iso) => {
//   if (!iso) return "";
//   const d = new Date(iso);
//   const secs = Math.floor((Date.now() - d.getTime()) / 1000);
//   if (secs < 60) return "just now";
//   if (secs < 3600) return `${Math.floor(secs / 60)}m ago`;
//   if (secs < 86400) return `${Math.floor(secs / 3600)}h ago`;
//   if (secs < 604800) return `${Math.floor(secs / 86400)}d ago`;
//   return d.toLocaleDateString();
// };

// const roleLabel = (role) =>
//   (role || "").replace(/_/g, " ").replace(/\b\w/g, (c) => c.toUpperCase());

// // ---------------------------------------------------------------------------
// // Single post card
// // ---------------------------------------------------------------------------
// const PostCard = ({ post, currentUserId, onLike, onDelete, onCommentAdded }) => {
//   const [showComments, setShowComments] = useState(false);
//   const [comments, setComments] = useState([]);
//   const [loadingComments, setLoadingComments] = useState(false);
//   const [newComment, setNewComment] = useState("");
//   const [postingComment, setPostingComment] = useState(false);
//   const [menuOpen, setMenuOpen] = useState(false);

//   const isMine = post.is_mine || post.author.id === currentUserId;

//   const loadComments = useCallback(async () => {
//     setLoadingComments(true);
//     try {
//       const { data } = await postsAPI.listComments(post.id);
//       setComments(data || []);
//     } catch (e) {
//       console.error(e);
//     } finally {
//       setLoadingComments(false);
//     }
//   }, [post.id]);

//   const toggleComments = async () => {
//     const next = !showComments;
//     setShowComments(next);
//     if (next && comments.length === 0) {
//       await loadComments();
//     }
//   };

//   const submitComment = async () => {
//     const text = newComment.trim();
//     if (!text || postingComment) return;
//     setPostingComment(true);
//     try {
//       const { data } = await postsAPI.addComment(post.id, text);
//       setComments((prev) => [...prev, data]);
//       setNewComment("");
//       onCommentAdded?.(post.id);
//     } catch (e) {
//       alert(errMsg(e));
//     } finally {
//       setPostingComment(false);
//     }
//   };

//   const deleteComment = async (commentId) => {
//     try {
//       await postsAPI.removeComment(post.id, commentId);
//       setComments((prev) => prev.filter((c) => c.id !== commentId));
//       onCommentAdded?.(post.id, -1);
//     } catch (e) {
//       alert(errMsg(e));
//     }
//   };

//   const handleDelete = async () => {
//     if (!window.confirm("Delete this post?")) return;
//     try {
//       await postsAPI.remove(post.id);
//       onDelete(post.id);
//     } catch (e) {
//       alert(errMsg(e));
//     }
//   };

//   return (
//     <div className="bg-white rounded-xl shadow-md border border-gray-100 mb-4 overflow-hidden">
//       {/* Header */}
//       <div className="flex items-start justify-between p-4 pb-2">
//         <div className="flex items-center">
//           <img
//             src={avatarFor(post.author)}
//             alt={post.author.name}
//             className="w-11 h-11 rounded-full mr-3 object-cover border border-gray-200"
//           />
//           <div>
//             <p className="font-semibold text-[#2A546D]">{post.author.name}</p>
//             <p className="text-xs text-gray-500">
//               {roleLabel(post.author.role)} · {timeAgo(post.created_at)}
//             </p>
//           </div>
//         </div>
//         {isMine && (
//           <div className="relative">
//             <button
//               onClick={() => setMenuOpen((v) => !v)}
//               className="p-1 text-gray-500 hover:text-gray-800"
//             >
//               <FiMoreVertical size={18} />
//             </button>
//             {menuOpen && (
//               <div className="absolute right-0 top-7 bg-white border rounded shadow-md z-10">
//                 <button
//                   onClick={() => {
//                     setMenuOpen(false);
//                     handleDelete();
//                   }}
//                   className="flex items-center px-3 py-2 text-sm text-red-600 hover:bg-red-50 whitespace-nowrap"
//                 >
//                   <FiTrash2 size={14} className="mr-2" /> Delete post
//                 </button>
//               </div>
//             )}
//           </div>
//         )}
//       </div>

//       {/* Content */}
//       {post.content && (
//         <p className="px-4 pb-3 text-sm text-gray-800 whitespace-pre-wrap break-words">
//           {post.content}
//         </p>
//       )}
//       {post.image_url && (
//         <img
//           src={post.image_url}
//           alt="Post"
//           className="w-full max-h-[500px] object-cover border-y border-gray-100"
//           onError={(e) => {
//             e.currentTarget.style.display = "none";
//           }}
//         />
//       )}

//       {/* Actions */}
//       <div className="flex items-center justify-between px-4 py-2 text-sm text-gray-600 border-b border-gray-100">
//         <button
//           onClick={() => onLike(post.id)}
//           className={`flex items-center gap-1 px-2 py-1 rounded hover:bg-gray-50 ${
//             post.liked_by_me ? "text-red-600 font-medium" : ""
//           }`}
//         >
//           <FiHeart
//             size={16}
//             className={post.liked_by_me ? "fill-current" : ""}
//           />
//           {post.likes_count > 0 ? post.likes_count : ""} Like
//         </button>
//         <button
//           onClick={toggleComments}
//           className="flex items-center gap-1 px-2 py-1 rounded hover:bg-gray-50"
//         >
//           <FiMessageCircle size={16} />
//           {post.comments_count > 0 ? post.comments_count : ""} Comment
//         </button>
//       </div>

//       {/* Comments */}
//       {showComments && (
//         <div className="p-4 pt-2 bg-gray-50">
//           {loadingComments && (
//             <p className="text-xs text-gray-500 text-center py-2">
//               Loading comments…
//             </p>
//           )}

//           {!loadingComments && comments.length === 0 && (
//             <p className="text-xs text-gray-500 text-center py-2">
//               No comments yet. Be the first to comment!
//             </p>
//           )}

//           {comments.map((c) => (
//             <div key={c.id} className="flex items-start gap-2 mb-2">
//               <img
//                 src={avatarFor(c.author)}
//                 alt={c.author.name}
//                 className="w-8 h-8 rounded-full object-cover mt-0.5 border border-gray-200"
//               />
//               <div className="flex-1 bg-white border border-gray-200 rounded-lg px-3 py-2">
//                 <div className="flex items-center justify-between">
//                   <p className="text-xs font-semibold text-[#2A546D]">
//                     {c.author.name}
//                   </p>
//                   {c.author.id === currentUserId && (
//                     <button
//                       onClick={() => deleteComment(c.id)}
//                       className="text-gray-400 hover:text-red-600"
//                       title="Delete comment"
//                     >
//                       <FiTrash2 size={12} />
//                     </button>
//                   )}
//                 </div>
//                 <p className="text-sm text-gray-800 whitespace-pre-wrap break-words">
//                   {c.content}
//                 </p>
//                 <p className="text-[10px] text-gray-400 mt-1">
//                   {timeAgo(c.created_at)}
//                 </p>
//               </div>
//             </div>
//           ))}

//           {/* New comment input */}
//           <div className="flex items-center gap-2 mt-3">
//             <input
//               type="text"
//               className="flex-grow p-2 text-sm border rounded focus:outline-[#2A546D]"
//               placeholder="Write a comment..."
//               value={newComment}
//               onChange={(e) => setNewComment(e.target.value)}
//               onKeyDown={(e) => {
//                 if (e.key === "Enter" && !e.shiftKey) {
//                   e.preventDefault();
//                   submitComment();
//                 }
//               }}
//               disabled={postingComment}
//             />
//             <button
//               onClick={submitComment}
//               disabled={postingComment || !newComment.trim()}
//               className="px-3 py-2 rounded bg-[#2A546D] text-white text-sm disabled:opacity-40"
//             >
//               <FiSend size={14} />
//             </button>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// };

// // ---------------------------------------------------------------------------
// // Feed
// // ---------------------------------------------------------------------------
// export default function PostsFeed() {
//   const currentUser = useMemo(() => {
//     try {
//       return JSON.parse(localStorage.getItem("user") || "{}");
//     } catch {
//       return {};
//     }
//   }, []);
//   const currentUserId = currentUser?.id;

//   const [posts, setPosts] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState("");

//   const [composerText, setComposerText] = useState("");
//   const [composerFile, setComposerFile] = useState(null);
//   const [composerPreview, setComposerPreview] = useState(null);
//   const [posting, setPosting] = useState(false);
//   const fileInputRef = useRef(null);

//   const loadPosts = useCallback(async ({ silent = false } = {}) => {
//     if (!silent) setLoading(true);
//     setError("");
//     try {
//       const { data } = await postsAPI.list({ limit: 50 });
//       setPosts(data || []);
//     } catch (e) {
//       if (!silent) setError(errMsg(e));
//     } finally {
//       if (!silent) setLoading(false);
//     }
//   }, []);

//   useEffect(() => {
//     loadPosts();
//   }, [loadPosts]);

//   // ---- composer ----
//   const handlePickImage = () => fileInputRef.current?.click();

//   const handleFileChange = (e) => {
//     const f = e.target.files?.[0];
//     e.target.value = "";
//     if (!f) return;
//     if (f.size > MAX_IMAGE_SIZE) {
//       alert("Image exceeds 10 MB");
//       return;
//     }
//     setComposerFile(f);
//     setComposerPreview(URL.createObjectURL(f));
//   };

//   const clearComposer = () => {
//     setComposerText("");
//     setComposerFile(null);
//     if (composerPreview) URL.revokeObjectURL(composerPreview);
//     setComposerPreview(null);
//   };

//   const submitPost = async () => {
//     const text = composerText.trim();
//     if (!text && !composerFile) return;
//     setPosting(true);
//     setError("");
//     try {
//       const fd = new FormData();
//       if (text) fd.append("content", text);
//       if (composerFile) fd.append("image", composerFile);
//       const { data } = await postsAPI.create(fd);
//       setPosts((prev) => [data, ...prev]);
//       clearComposer();
//     } catch (e) {
//       setError(errMsg(e));
//     } finally {
//       setPosting(false);
//     }
//   };

//   // ---- like ----
//   const handleLike = async (postId) => {
//     // Optimistic update
//     setPosts((prev) =>
//       prev.map((p) =>
//         p.id === postId
//           ? {
//               ...p,
//               liked_by_me: !p.liked_by_me,
//               likes_count: p.likes_count + (p.liked_by_me ? -1 : 1),
//             }
//           : p
//       )
//     );
//     try {
//       const { data } = await postsAPI.toggleLike(postId);
//       setPosts((prev) => prev.map((p) => (p.id === postId ? data : p)));
//     } catch (e) {
//       // Roll back on failure
//       setPosts((prev) =>
//         prev.map((p) =>
//           p.id === postId
//             ? {
//                 ...p,
//                 liked_by_me: !p.liked_by_me,
//                 likes_count: p.likes_count + (p.liked_by_me ? -1 : 1),
//               }
//             : p
//         )
//       );
//       alert(errMsg(e));
//     }
//   };

//   const handleDelete = (postId) => {
//     setPosts((prev) => prev.filter((p) => p.id !== postId));
//   };

//   const handleCommentChanged = (postId, delta = 1) => {
//     setPosts((prev) =>
//       prev.map((p) =>
//         p.id === postId
//           ? { ...p, comments_count: Math.max(0, p.comments_count + delta) }
//           : p
//       )
//     );
//   };

//   const canPost = !!composerText.trim() || !!composerFile;

//   return (
//     <div className="mt-4 w-full max-w-3xl mx-auto px-4 pb-10">
//       <div className="flex items-center justify-between mb-4">
//         <h2 className="text-[#2A546D] text-lg lg:text-xl font-bold">Posts</h2>
//         <button
//           onClick={() => loadPosts()}
//           className="text-sm text-[#2A546D] hover:underline"
//           disabled={loading}
//         >
//           Refresh
//         </button>
//       </div>

//       {error && (
//         <div className="mb-4 text-sm text-red-600 bg-red-50 border border-red-200 rounded px-3 py-2">
//           {error}
//         </div>
//       )}

//       {/* Composer */}
//       <div className="bg-white rounded-xl shadow-md border border-gray-100 p-4 mb-6">
//         <div className="flex items-start gap-3">
//           <img
//             src={avatarFor(currentUser)}
//             alt="You"
//             className="w-10 h-10 rounded-full object-cover border border-gray-200 flex-shrink-0"
//           />
//           <textarea
//             className="flex-1 p-2 border rounded-lg text-sm resize-none focus:outline-[#2A546D]"
//             rows={3}
//             placeholder="Share something with the team…"
//             value={composerText}
//             onChange={(e) => setComposerText(e.target.value)}
//             disabled={posting}
//           />
//         </div>

//         {composerPreview && (
//           <div className="relative mt-3 inline-block">
//             <img
//               src={composerPreview}
//               alt="Preview"
//               className="max-h-52 rounded-lg border border-gray-200"
//             />
//             <button
//               onClick={() => {
//                 URL.revokeObjectURL(composerPreview);
//                 setComposerPreview(null);
//                 setComposerFile(null);
//               }}
//               className="absolute -top-2 -right-2 bg-red-600 text-white rounded-full w-6 h-6 flex items-center justify-center"
//               title="Remove image"
//             >
//               <FiX size={14} />
//             </button>
//           </div>
//         )}

//         <div className="flex items-center justify-between mt-3 pt-3 border-t border-gray-100">
//           <button
//             onClick={handlePickImage}
//             className="flex items-center gap-1 px-2 py-1 text-sm text-[#2A546D] hover:bg-[#2A546D] hover:bg-opacity-5 rounded"
//             disabled={posting}
//           >
//             <FiImage size={16} /> Photo
//           </button>
//           <button
//             onClick={submitPost}
//             disabled={!canPost || posting}
//             className="flex items-center gap-1 px-4 py-2 bg-[#2A546D] text-white text-sm rounded disabled:opacity-40 disabled:cursor-not-allowed"
//           >
//             <FiSend size={14} /> {posting ? "Posting…" : "Post"}
//           </button>
//         </div>

//         <input
//           type="file"
//           ref={fileInputRef}
//           accept="image/*"
//           className="hidden"
//           onChange={handleFileChange}
//         />
//       </div>

//       {/* Feed */}
//       {loading && (
//         <p className="text-center text-gray-500 text-sm py-8">Loading posts…</p>
//       )}

//       {!loading && posts.length === 0 && (
//         <div className="text-center py-12">
//           <p className="text-gray-500 text-sm">
//             No posts yet. Be the first to share something!
//           </p>
//         </div>
//       )}

//       {!loading &&
//         posts.map((post) => (
//           <PostCard
//             key={post.id}
//             post={post}
//             currentUserId={currentUserId}
//             onLike={handleLike}
//             onDelete={handleDelete}
//             onCommentAdded={handleCommentChanged}
//           />
//         ))}
//     </div>
//   );
// }






// src/pages/.../PostsFeed.jsx
import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
  FiImage, FiSend, FiHeart, FiMessageCircle, FiTrash2, FiX,
  FiMoreVertical, FiRefreshCw, FiInbox, FiUser, FiInfo,
} from "react-icons/fi";
import { toast } from "react-toastify";
import { postsAPI } from "../../../services/api";
import { useTheme } from "../../../context/ThemeContext";
import { feedTimeAgo, feedTimeTitle } from "../../../services/feedTime.mjs";

const MAX_IMAGE_SIZE = 10 * 1024 * 1024;

const errMsg = (err) =>
  err?.response?.data?.detail ||
  err?.response?.data?.message ||
  err?.message ||
  "Something went wrong";

const avatarFor = (person, primaryHex = "#0098F1") => {
  if (person?.profile_image) return person.profile_image;
  if (person?.profileImage) return person.profileImage;
  const hex = (primaryHex || "#0098F1").replace("#", "");
  return `https://ui-avatars.com/api/?background=f1f5f9&color=${hex}&name=${encodeURIComponent(
    person?.name || "?"
  )}`;
};

const timeAgo = feedTimeAgo;

const roleLabel = (role) =>
  (role || "").replace(/_/g, " ").replace(/\b\w/g, (c) => c.toUpperCase());

// ---------------------------------------------------------------------------
// Single post card
// ---------------------------------------------------------------------------
const PostCard = ({
  post, currentUserId, primaryHex, onLike, onDelete, onCommentAdded,
}) => {
  const [showComments, setShowComments] = useState(false);
  const [comments, setComments] = useState([]);
  const [loadingComments, setLoadingComments] = useState(false);
  const [newComment, setNewComment] = useState("");
  const [postingComment, setPostingComment] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [, setClock] = useState(0);

  useEffect(() => {
    const timer = window.setInterval(() => setClock((value) => value + 1), 60_000);
    return () => window.clearInterval(timer);
  }, []);

  const isMine = post.is_mine || post.author?.id === currentUserId;
  const createdAt = post.created_at;
  const authorName = post.author?.name || "Unknown";
  const authorImg = avatarFor(post.author, primaryHex);

  const loadComments = useCallback(async () => {
    setLoadingComments(true);
    try {
      const { data } = await postsAPI.listComments(post.id);
      setComments(data || []);
    } catch (e) {
      console.error(e);
    } finally {
      setLoadingComments(false);
    }
  }, [post.id]);

  const toggleComments = async () => {
    const next = !showComments;
    setShowComments(next);
    if (next && comments.length === 0) {
      await loadComments();
    }
  };

  const submitComment = async () => {
    const text = newComment.trim();
    if (!text || postingComment) return;
    setPostingComment(true);
    try {
      const { data } = await postsAPI.addComment(post.id, text);
      setComments((prev) => [...prev, data]);
      setNewComment("");
      onCommentAdded?.(post.id);
    } catch (e) {
      toast.error(errMsg(e));
    } finally {
      setPostingComment(false);
    }
  };

  const deleteComment = async (commentId) => {
    try {
      await postsAPI.removeComment(post.id, commentId);
      setComments((prev) => prev.filter((c) => c.id !== commentId));
      onCommentAdded?.(post.id, -1);
    } catch (e) {
      toast.error(errMsg(e));
    }
  };

  const handleDelete = async () => {
    if (!window.confirm("Delete this post?")) return;
    try {
      await postsAPI.remove(post.id);
      onDelete(post.id);
    } catch (e) {
      toast.error(errMsg(e));
    }
  };

  const liked = !!post.liked_by_me;
  const likesCount = Number(post.likes_count) || 0;
  const commentsCount = Number(post.comments_count) || 0;

  return (
    <article className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden mb-4">
      {/* ─── Header ─── */}
      <div className="flex items-start justify-between p-4 pb-2">
        <div className="flex items-center gap-3">
          <div className="relative flex-shrink-0">
            <img
              src={authorImg}
              alt={authorName}
              className="w-11 h-11 rounded-full object-cover border-2 border-white shadow-sm bg-slate-100"
              onError={(e) => {
                e.currentTarget.onerror = null;
                e.currentTarget.src = avatarFor({ name: authorName }, primaryHex);
              }}
            />
          </div>
          <div className="min-w-0">
            <p className="text-[14px] font-bold text-slate-900 truncate">
              {authorName}
            </p>
            <p className="text-[11px] font-medium text-slate-500 mt-0.5 truncate">
              {roleLabel(post.author?.role) || "Employee"}
              <span className="mx-1 text-slate-300">·</span>
              <time dateTime={createdAt} title={feedTimeTitle(createdAt)}>{timeAgo(createdAt)}</time>
            </p>
          </div>
        </div>

        {isMine && (
          <div className="relative">
            <button
              onClick={() => setMenuOpen((v) => !v)}
              className="w-8 h-8 rounded-lg flex items-center justify-center text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition-colors"
              title="Post options"
            >
              <FiMoreVertical size={16} />
            </button>
            {menuOpen && (
              <>
                <div
                  className="fixed inset-0 z-10"
                  onClick={() => setMenuOpen(false)}
                />
                <div className="absolute right-0 top-9 bg-white border border-slate-200 rounded-xl shadow-xl z-20 p-1 min-w-[160px] animate-in fade-in zoom-in-95 duration-150">
                  <button
                    onClick={() => {
                      setMenuOpen(false);
                      handleDelete();
                    }}
                    className="w-full flex items-center gap-2 px-3 py-2 rounded-lg text-[12px] font-semibold text-rose-600 hover:bg-rose-50 transition-colors"
                  >
                    <FiTrash2 size={13} /> Delete post
                  </button>
                </div>
              </>
            )}
          </div>
        )}
      </div>

      {/* ─── Content ─── */}
      {post.content && (
        <p className="px-4 pb-3 text-[14px] text-slate-800 whitespace-pre-wrap break-words leading-relaxed">
          {post.content}
        </p>
      )}

      {post.image_url && (
        <div className="px-4 pb-3">
          <img
            src={post.image_url}
            alt="Post attachment"
            className="w-full max-h-[500px] object-cover rounded-xl border border-slate-200 bg-slate-50"
            onError={(e) => {
              e.currentTarget.style.display = "none";
            }}
          />
        </div>
      )}

      {/* ─── Actions ─── */}
      <div className="flex items-center justify-between px-4 py-2 border-t border-slate-100">
        <button
          onClick={() => onLike(post.id)}
          className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-[12px] font-semibold transition-colors ${
            liked
              ? "text-rose-600 bg-rose-50 hover:bg-rose-100"
              : "text-slate-500 hover:text-rose-600 hover:bg-rose-50"
          }`}
        >
          <FiHeart size={15} className={liked ? "fill-current" : ""} />
          {likesCount > 0 ? likesCount : ""}
          <span className="hidden sm:inline">
            {likesCount === 1 ? "Like" : "Likes"}
          </span>
        </button>

        <button
          onClick={toggleComments}
          className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-[12px] font-semibold transition-colors ${
            showComments
              ? "text-primary bg-primary-soft"
              : "text-slate-500 hover:text-primary hover:bg-primary-soft"
          }`}
        >
          <FiMessageCircle size={15} />
          {commentsCount > 0 ? commentsCount : ""}
          <span className="hidden sm:inline">
            {commentsCount === 1 ? "Comment" : "Comments"}
          </span>
        </button>
      </div>

      {/* ─── Comments thread ─── */}
      {showComments && (
        <div className="border-t border-slate-100 bg-slate-50/50 p-4 space-y-3">
          {loadingComments && (
            <div className="flex items-center justify-center py-3 gap-2">
              <div className="w-3.5 h-3.5 border-2 border-slate-200 border-t-primary rounded-full animate-spin" />
              <p className="text-[12px] text-slate-500">Loading comments…</p>
            </div>
          )}

          {!loadingComments && comments.length === 0 && (
            <p className="text-[12px] text-slate-400 text-center py-2 italic">
              No comments yet — be the first to reply.
            </p>
          )}

          {comments.map((c) => {
            const isMineC = c.author?.id === currentUserId;
            const cName = c.author?.name || "Unknown";
            const cImg = avatarFor(c.author, primaryHex);
            return (
              <div key={c.id} className="flex items-start gap-2.5">
                <img
                  src={cImg}
                  alt={cName}
                  className="w-8 h-8 rounded-full object-cover flex-shrink-0 border border-white shadow-sm bg-slate-100 mt-0.5"
                  onError={(e) => {
                    e.currentTarget.onerror = null;
                    e.currentTarget.src = avatarFor({ name: cName }, primaryHex);
                  }}
                />
                <div className="flex-1 min-w-0 bg-white border border-slate-200 rounded-xl px-3 py-2 shadow-sm">
                  <div className="flex items-center justify-between gap-2">
                    <p className="text-[12px] font-bold text-slate-900 truncate">
                      {cName}
                    </p>
                    {isMineC && (
                      <button
                        onClick={() => deleteComment(c.id)}
                        className="w-6 h-6 rounded-md flex items-center justify-center text-slate-400 hover:text-rose-600 hover:bg-rose-50 transition-colors flex-shrink-0"
                        title="Delete comment"
                      >
                        <FiTrash2 size={11} />
                      </button>
                    )}
                  </div>
                  <p className="text-[13px] text-slate-800 whitespace-pre-wrap break-words mt-0.5">
                    {c.content}
                  </p>
                  <p className="text-[10px] text-slate-400 font-medium mt-1">
                    <time dateTime={c.created_at} title={feedTimeTitle(c.created_at)}>{timeAgo(c.created_at)}</time>
                  </p>
                </div>
              </div>
            );
          })}

          {/* New comment input */}
          <div className="flex items-center gap-2 pt-1">
            <input
              type="text"
              value={newComment}
              onChange={(e) => setNewComment(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter" && !e.shiftKey) {
                  e.preventDefault();
                  submitComment();
                }
              }}
              disabled={postingComment}
              placeholder="Write a comment…"
              className="flex-1 h-10 px-3 rounded-xl bg-white border border-slate-200 text-[13px] text-slate-800
                         placeholder:text-slate-400 focus:outline-none focus:border-primary
                         focus:ring-2 focus:ring-primary-ring transition-all"
            />
            <button
              onClick={submitComment}
              disabled={postingComment || !newComment.trim()}
              className="w-10 h-10 rounded-xl flex items-center justify-center
                         bg-primary hover:bg-primary-hover text-primary-foreground
                         shadow-sm shadow-primary-sm disabled:opacity-40
                         disabled:cursor-not-allowed transition-colors flex-shrink-0"
              title="Send comment"
            >
              <FiSend size={14} />
            </button>
          </div>
        </div>
      )}
    </article>
  );
};

// ---------------------------------------------------------------------------
// Feed
// ---------------------------------------------------------------------------
export default function PostsFeed() {
  const { themes, theme } = useTheme();
  const primaryHex = themes[theme]?.primary || "#0098F1";

  const currentUser = useMemo(() => {
    try {
      return JSON.parse(localStorage.getItem("user") || "{}");
    } catch {
      return {};
    }
  }, []);
  const currentUserId = currentUser?.id;

  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [composerText, setComposerText] = useState("");
  const [composerFile, setComposerFile] = useState(null);
  const [composerPreview, setComposerPreview] = useState(null);
  const [posting, setPosting] = useState(false);
  const fileInputRef = useRef(null);
  const composerRef = useRef(null);

  const loadPosts = useCallback(async ({ silent = false } = {}) => {
    if (!silent) setLoading(true);
    setError("");
    try {
      const { data } = await postsAPI.list({ limit: 50 });
      setPosts(data || []);
    } catch (e) {
      if (!silent) setError(errMsg(e));
    } finally {
      if (!silent) setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadPosts();
  }, [loadPosts]);

  // ---- composer ----
  const handlePickImage = () => fileInputRef.current?.click();

  const handleFileChange = (e) => {
    const f = e.target.files?.[0];
    e.target.value = "";
    if (!f) return;
    if (f.size > MAX_IMAGE_SIZE) {
      toast.error("Image exceeds 10 MB");
      return;
    }
    setComposerFile(f);
    setComposerPreview(URL.createObjectURL(f));
  };

  const clearComposer = () => {
    setComposerText("");
    setComposerFile(null);
    if (composerPreview) URL.revokeObjectURL(composerPreview);
    setComposerPreview(null);
  };

  const submitPost = async () => {
    const text = composerText.trim();
    if (!text && !composerFile) return;
    setPosting(true);
    setError("");
    try {
      const fd = new FormData();
      if (text) fd.append("content", text);
      if (composerFile) fd.append("image", composerFile);
      const { data } = await postsAPI.create(fd);
      setPosts((prev) => [data, ...prev]);
      clearComposer();
    } catch (e) {
      setError(errMsg(e));
    } finally {
      setPosting(false);
    }
  };

  // ---- like ----
  const handleLike = async (postId) => {
    setPosts((prev) =>
      prev.map((p) =>
        p.id === postId
          ? {
              ...p,
              liked_by_me: !p.liked_by_me,
              likes_count: p.likes_count + (p.liked_by_me ? -1 : 1),
            }
          : p
      )
    );
    try {
      const { data } = await postsAPI.toggleLike(postId);
      setPosts((prev) => prev.map((p) => (p.id === postId ? data : p)));
    } catch (e) {
      setPosts((prev) =>
        prev.map((p) =>
          p.id === postId
            ? {
                ...p,
                liked_by_me: !p.liked_by_me,
                likes_count: p.likes_count + (p.liked_by_me ? -1 : 1),
              }
            : p
        )
      );
      toast.error(errMsg(e));
    }
  };

  const handleDelete = (postId) => {
    setPosts((prev) => prev.filter((p) => p.id !== postId));
    toast.success("Post deleted");
  };

  const handleCommentChanged = (postId, delta = 1) => {
    setPosts((prev) =>
      prev.map((p) =>
        p.id === postId
          ? { ...p, comments_count: Math.max(0, p.comments_count + delta) }
          : p
      )
    );
  };

  const canPost = !!composerText.trim() || !!composerFile;
  const userName = currentUser?.name || "You";

  return (
    <div className="p-4 mt-4 min-h-screen max-w-3xl mx-auto pb-10">
      {/* ─── Page Header ─── */}
      <div className="flex flex-wrap justify-between items-end gap-3 mb-5">
        <div>
          <p className="text-[10px] uppercase tracking-[0.18em] text-slate-400 font-bold">
            Employee · Posts
          </p>
          <h1 className="text-[26px] md:text-[30px] font-black text-slate-900 mt-1 tracking-tighter leading-tight">
            Company Feeds
          </h1>
          <p className="text-sm text-slate-500 mt-1">
            Share updates, ideas, and moments across your company.
          </p>
        </div>
        <button
          onClick={() => loadPosts()}
          disabled={loading}
          className="flex items-center gap-1.5 h-9 px-3.5 rounded-lg bg-white border border-slate-200
                     text-slate-700 text-[12px] font-bold hover:border-primary hover:text-primary
                     disabled:opacity-50 transition-colors shadow-sm"
        >
          <FiRefreshCw size={12} className={loading ? "animate-spin" : ""} />
          Refresh
        </button>
      </div>

      {error && (
        <div className="mb-4 flex items-start gap-2 text-[13px] text-rose-700 bg-rose-50 border border-rose-200 rounded-xl px-4 py-3">
          <FiInfo size={14} className="flex-shrink-0 mt-0.5" />
          <span>{error}</span>
        </div>
      )}

      {/* ─── Composer ─── */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-4 mb-5">
        <div className="flex items-start gap-3">
          <img
            src={avatarFor(currentUser, primaryHex)}
            alt={userName}
            className="w-10 h-10 rounded-full object-cover border-2 border-white shadow-sm flex-shrink-0 bg-slate-100"
            onError={(e) => {
              e.currentTarget.onerror = null;
              e.currentTarget.src = avatarFor({ name: userName }, primaryHex);
            }}
          />
          <textarea
            ref={composerRef}
            rows={3}
            placeholder={`What's on your mind, ${userName.split(" ")[0]}?`}
            value={composerText}
            onChange={(e) => setComposerText(e.target.value)}
            disabled={posting}
            className="flex-1 p-3 rounded-xl bg-slate-50 border border-slate-200 text-[13px] text-slate-800
                       placeholder:text-slate-400 resize-none focus:bg-white focus:outline-none
                       focus:border-primary focus:ring-2 focus:ring-primary-ring transition-all"
          />
        </div>

        {composerPreview && (
          <div className="relative mt-3 inline-block">
            <img
              src={composerPreview}
              alt="Preview"
              className="max-h-52 rounded-xl border border-slate-200 shadow-sm"
            />
            <button
              onClick={() => {
                URL.revokeObjectURL(composerPreview);
                setComposerPreview(null);
                setComposerFile(null);
              }}
              className="absolute -top-2 -right-2 w-6 h-6 rounded-full bg-rose-600 hover:bg-rose-700 text-white
                         flex items-center justify-center shadow-md transition-colors active:scale-95"
              title="Remove image"
            >
              <FiX size={12} />
            </button>
          </div>
        )}

        <div className="flex items-center justify-between mt-3 pt-3 border-t border-slate-100">
          <button
            onClick={handlePickImage}
            disabled={posting}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-[12px] font-bold text-slate-600
                       hover:text-primary hover:bg-primary-soft disabled:opacity-40 transition-colors"
          >
            <FiImage size={14} /> Photo
          </button>
          <button
            onClick={submitPost}
            disabled={!canPost || posting}
            className="flex items-center gap-1.5 px-4 py-2 rounded-lg bg-primary hover:bg-primary-hover
                       text-primary-foreground text-[12px] font-bold shadow-sm shadow-primary-sm
                       disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
          >
            {posting ? (
              <>
                <div className="w-3 h-3 border-2 border-primary-foreground border-t-transparent rounded-full animate-spin" />
                Posting…
              </>
            ) : (
              <>
                <FiSend size={13} /> Post
              </>
            )}
          </button>
        </div>

        <input
          type="file"
          ref={fileInputRef}
          accept="image/*"
          className="hidden"
          onChange={handleFileChange}
        />
      </div>

      {/* ─── Feed ─── */}
      {loading ? (
        <div className="flex flex-col items-center justify-center py-16">
          <div className="w-8 h-8 border-[3px] border-slate-200 border-t-primary rounded-full animate-spin mb-3" />
          <p className="text-[13px] text-slate-500">Loading posts…</p>
        </div>
      ) : posts.length === 0 ? (
        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm py-16 px-6 text-center">
          <div className="w-16 h-16 rounded-2xl bg-slate-50 border border-slate-200 flex items-center justify-center mx-auto mb-4">
            <FiInbox size={26} className="text-slate-400" />
          </div>
          <h3 className="text-[15px] font-bold text-slate-800 mb-1">
            No posts yet
          </h3>
          <p className="text-[13px] text-slate-500 max-w-sm mx-auto">
            Be the first to share something with your team — use the composer above.
          </p>
        </div>
      ) : (
        posts.map((post) => (
          <PostCard
            key={post.id}
            post={post}
            currentUserId={currentUserId}
            primaryHex={primaryHex}
            onLike={handleLike}
            onDelete={handleDelete}
            onCommentAdded={handleCommentChanged}
          />
        ))
      )}
    </div>
  );
}