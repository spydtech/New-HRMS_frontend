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
  FiImage,
  FiSend,
  FiHeart,
  FiMessageCircle,
  FiTrash2,
  FiX,
  FiMoreVertical,
  FiMessageSquare,
  FiRefreshCw,
} from "react-icons/fi";
import { postsAPI } from "../../../services/api";
import { useTheme } from "../../../context/ThemeContext";
import { feedTimeAgo, feedTimeTitle } from "../../../services/feedTime.mjs";

const MAX_IMAGE_SIZE = 10 * 1024 * 1024;

const errMsg = (err) =>
  err?.response?.data?.detail ||
  err?.response?.data?.message ||
  err?.message ||
  "Something went wrong";

const timeAgo = feedTimeAgo;

const roleLabel = (role) =>
  (role || "").replace(/_/g, " ").replace(/\b\w/g, (c) => c.toUpperCase());

// ---------------------------------------------------------------------------
// Skeletons
// ---------------------------------------------------------------------------
const PostSkeleton = () => (
  <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-5 mb-5 animate-pulse">
    <div className="flex items-center gap-3 mb-4">
      <div className="w-11 h-11 rounded-full bg-slate-200" />
      <div className="space-y-2">
        <div className="h-4 bg-slate-200 rounded w-32" />
        <div className="h-3 bg-slate-100 rounded w-24" />
      </div>
    </div>
    <div className="space-y-2 mb-4">
      <div className="h-4 bg-slate-100 rounded w-full" />
      <div className="h-4 bg-slate-100 rounded w-5/6" />
    </div>
    <div className="h-10 bg-slate-50 rounded-lg border border-slate-100" />
  </div>
);

// ---------------------------------------------------------------------------
// Single post card
// ---------------------------------------------------------------------------
const PostCard = ({ post, currentUserId, onLike, onDelete, onCommentAdded }) => {
  const { theme, themes } = useTheme();
  const primaryHex = (themes[theme]?.primary || "#0098F1").replace("#", "");

  const FALLBACK_AVATAR = `https://ui-avatars.com/api/?name=?&background=f1f5f9&color=${primaryHex}`;
  const avatarFor = (person) =>
    person?.profile_image || person?.profileImage || FALLBACK_AVATAR;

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

  const isMine = post.is_mine || post.author.id === currentUserId;
  const createdAt = post.created_at;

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
      alert(errMsg(e));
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
      alert(errMsg(e));
    }
  };

  const handleDelete = async () => {
    if (!window.confirm("Delete this post?")) return;
    try {
      await postsAPI.remove(post.id);
      onDelete(post.id);
    } catch (e) {
      alert(errMsg(e));
    }
  };

  return (
    <div className="bg-white rounded-2xl border border-slate-200 shadow-sm mb-5 overflow-hidden transition-all hover:shadow-md">
      {/* Header */}
      <div className="flex items-start justify-between p-5 pb-3">
        <div className="flex items-center gap-3">
          <img
            src={avatarFor(post.author)}
            alt={post.author.name}
            className="w-11 h-11 rounded-full object-cover ring-2 ring-white shadow-sm border border-slate-100"
          />
          <div>
            <p className="font-semibold text-slate-900">{post.author.name}</p>
            <p className="text-xs text-slate-500">
              {roleLabel(post.author.role)} · <time dateTime={createdAt} title={feedTimeTitle(createdAt)}>{timeAgo(createdAt)}</time>
            </p>
          </div>
        </div>

        {isMine && (
          <div className="relative">
            <button
              onClick={() => setMenuOpen((v) => !v)}
              className="w-8 h-8 flex items-center justify-center rounded-lg text-slate-400 hover:bg-slate-100 hover:text-slate-700 transition-colors"
            >
              <FiMoreVertical size={18} />
            </button>
            {menuOpen && (
              <>
                <div className="fixed inset-0 z-10" onClick={() => setMenuOpen(false)} />
                <div className="absolute right-0 top-10 bg-white border border-slate-200 rounded-xl shadow-xl z-20 overflow-hidden min-w-[140px]">
                  <button
                    onClick={() => {
                      setMenuOpen(false);
                      handleDelete();
                    }}
                    className="flex items-center w-full px-4 py-2.5 text-sm font-medium text-rose-600 hover:bg-rose-50 transition-colors"
                  >
                    <FiTrash2 size={14} className="mr-2" /> Delete post
                  </button>
                </div>
              </>
            )}
          </div>
        )}
      </div>

      {/* Content */}
      {post.content && (
        <p className="px-5 pb-4 text-sm text-slate-700 whitespace-pre-wrap break-words leading-relaxed">
          {post.content}
        </p>
      )}

      {post.image_url && (
        <img
          src={post.image_url}
          alt="Post attachment"
          className="w-full max-h-[500px] object-cover border-y border-slate-100"
          onError={(e) => {
            e.currentTarget.style.display = "none";
          }}
        />
      )}

      {/* Actions */}
      <div className="flex items-center gap-2 px-5 py-3 text-sm text-slate-600 border-b border-slate-100">
        <button
          onClick={() => onLike(post.id)}
          className={`flex items-center gap-2 px-3 py-1.5 rounded-lg transition-colors ${
            post.liked_by_me
              ? "text-rose-600 bg-rose-50 font-medium"
              : "hover:bg-slate-100"
          }`}
        >
          <FiHeart size={16} className={post.liked_by_me ? "fill-current" : ""} />
          {post.likes_count > 0 ? post.likes_count : "Like"}
        </button>

        <button
          onClick={toggleComments}
          className="flex items-center gap-2 px-3 py-1.5 rounded-lg hover:bg-slate-100 transition-colors"
        >
          <FiMessageCircle size={16} />
          {post.comments_count > 0 ? post.comments_count : "Comment"}
        </button>
      </div>

      {/* Comments */}
      {showComments && (
        <div className="p-5 bg-slate-50/50">
          {loadingComments && (
            <div className="flex justify-center py-4">
              <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-[var(--primary)]"></div>
            </div>
          )}

          {!loadingComments && comments.length === 0 && (
            <p className="text-xs text-slate-500 text-center py-4">
              No comments yet. Be the first to comment!
            </p>
          )}

          <div className="space-y-3 mb-4">
            {comments.map((c) => (
              <div key={c.id} className="flex items-start gap-3">
                <img
                  src={avatarFor(c.author)}
                  alt={c.author.name}
                  className="w-8 h-8 rounded-full object-cover border border-slate-200 mt-0.5"
                />
                <div className="flex-1 bg-white border border-slate-200 rounded-2xl rounded-tl-none px-4 py-2.5 shadow-sm">
                  <div className="flex items-start justify-between gap-2 mb-1">
                    <p className="text-xs font-semibold text-slate-800">
                      {c.author.name}
                    </p>
                    <div className="flex items-center gap-2">
                      <span className="text-[10px] text-slate-400">
                        <time dateTime={c.created_at} title={feedTimeTitle(c.created_at)}>{timeAgo(c.created_at)}</time>
                      </span>
                      {c.author.id === currentUserId && (
                        <button
                          onClick={() => deleteComment(c.id)}
                          className="text-slate-300 hover:text-rose-500 transition-colors"
                          title="Delete comment"
                        >
                          <FiTrash2 size={12} />
                        </button>
                      )}
                    </div>
                  </div>
                  <p className="text-sm text-slate-700 whitespace-pre-wrap break-words">
                    {c.content}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* New comment input */}
          <div className="flex items-center gap-2 mt-2">
            <input
              type="text"
              className="flex-1 h-10 px-4 text-sm bg-white border border-slate-200 rounded-full focus:outline-none focus:border-[var(--primary)] focus:ring-2 focus:ring-[rgba(var(--primary-rgb),0.25)] transition-all"
              placeholder="Write a comment..."
              value={newComment}
              onChange={(e) => setNewComment(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter" && !e.shiftKey) {
                  e.preventDefault();
                  submitComment();
                }
              }}
              disabled={postingComment}
            />
            <button
              onClick={submitComment}
              disabled={postingComment || !newComment.trim()}
              className="w-10 h-10 flex items-center justify-center rounded-full bg-brand-gradient text-white transition-colors disabled:opacity-40 disabled:cursor-not-allowed shadow-md shadow-[var(--primary-rgb)]/30"
            >
              <FiSend size={16} className="-ml-1" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

// ---------------------------------------------------------------------------
// Feed
// ---------------------------------------------------------------------------
export default function PostsFeed() {
  const { theme, themes } = useTheme();
  const primaryHex = (themes[theme]?.primary || "#0098F1").replace("#", "");

  const FALLBACK_AVATAR = `https://ui-avatars.com/api/?name=?&background=f1f5f9&color=${primaryHex}`;
  const avatarFor = (person) =>
    person?.profile_image || person?.profileImage || FALLBACK_AVATAR;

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
      alert("Image exceeds 10 MB");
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
    // Optimistic update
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
      // Roll back on failure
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
      alert(errMsg(e));
    }
  };

  const handleDelete = (postId) => {
    setPosts((prev) => prev.filter((p) => p.id !== postId));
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

  return (
    <div className="p-4 mt-4 min-h-screen max-w-3xl mx-auto app-bg-tint rounded-2xl">
      {/* ─── Page Header ─── */}
      <div className="flex flex-wrap justify-between items-end gap-3 mb-6">
        <div>
          <p className="text-[11px] uppercase tracking-widest text-slate-400 font-semibold">
            HR · Social
          </p>
          <h1 className="text-2xl font-bold text-slate-900 mt-1">Company Feeds</h1>
          <p className="text-sm text-slate-500 mt-0.5">
            Share updates, ideas, and moments across your company.
          </p>
        </div>
        <button
          onClick={() => loadPosts()}
          disabled={loading}
          className="flex items-center gap-2 text-sm font-semibold text-slate-600 hover:text-[var(--primary)] border border-slate-200 hover:border-[var(--primary)] px-3 py-2 rounded-lg transition-colors bg-white shadow-sm disabled:opacity-50"
        >
          <FiRefreshCw size={12} className={loading ? "animate-spin" : ""} /> Refresh
        </button>
      </div>

      {error && (
        <div className="mb-4 text-sm text-rose-600 bg-rose-50 border border-rose-200 rounded-lg px-4 py-3 flex items-center gap-2">
          <FiX /> {error}
        </div>
      )}

      {/* ─── Composer ─── */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-5 mb-6 relative">
        <div className="flex items-start gap-4">
          <img
            src={avatarFor(currentUser)}
            alt="You"
            className="w-11 h-11 rounded-full object-cover ring-2 ring-slate-100 flex-shrink-0"
          />
          <textarea
            className="flex-1 p-3 bg-slate-50 border border-slate-200 rounded-xl text-sm text-slate-700 placeholder:text-slate-400 resize-none focus:outline-none focus:bg-white focus:border-[var(--primary)] focus:ring-2 focus:ring-[rgba(var(--primary-rgb),0.25)] transition-all min-h-[80px]"
            placeholder="Share something with the team…"
            value={composerText}
            onChange={(e) => setComposerText(e.target.value)}
            disabled={posting}
          />
        </div>

        {composerPreview && (
          <div className="relative mt-3 ml-14 inline-block">
            <img
              src={composerPreview}
              alt="Preview"
              className="max-h-52 rounded-xl border border-slate-200 object-cover"
            />
            <button
              onClick={() => {
                URL.revokeObjectURL(composerPreview);
                setComposerPreview(null);
                setComposerFile(null);
              }}
              className="absolute -top-2 -right-2 bg-slate-900 text-white rounded-full w-6 h-6 flex items-center justify-center shadow-md hover:bg-rose-600 transition-colors"
              title="Remove image"
            >
              <FiX size={12} />
            </button>
          </div>
        )}

        <div className="flex items-center justify-between mt-4 pt-4 border-t border-slate-100 ml-14">
          <button
            onClick={handlePickImage}
            className="flex items-center gap-2 px-3 py-2 text-sm font-medium text-slate-600 hover:bg-slate-50 rounded-lg transition-colors"
            disabled={posting}
          >
            <FiImage size={18} className="text-brand" /> Add Photo
          </button>
          <button
            onClick={submitPost}
            disabled={!canPost || posting}
            className="flex items-center gap-2 px-6 py-2 bg-brand-gradient text-white text-sm font-semibold rounded-lg disabled:opacity-40 disabled:cursor-not-allowed transition-all shadow-md shadow-[var(--primary-rgb)]/30"
          >
            <FiSend size={14} /> {posting ? "Posting…" : "Post Update"}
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
      {loading && (
        <div className="space-y-4">
          {[1, 2, 3].map((i) => (
            <PostSkeleton key={i} />
          ))}
        </div>
      )}

      {!loading && posts.length === 0 && (
        <div className="flex flex-col items-center justify-center py-20 bg-white rounded-2xl border border-slate-200 shadow-sm text-center">
          <div className="w-16 h-16 rounded-full bg-brand-gradient-soft flex items-center justify-center mb-4">
            <FiMessageSquare className="text-brand" size={28} />
          </div>
          <h3 className="text-base font-semibold text-slate-700">No posts yet</h3>
          <p className="text-sm text-slate-500 mt-1 max-w-sm">
            Be the first to share something with the team!
          </p>
        </div>
      )}

      {!loading &&
        posts.map((post) => (
          <PostCard
            key={post.id}
            post={post}
            currentUserId={currentUserId}
            onLike={handleLike}
            onDelete={handleDelete}
            onCommentAdded={handleCommentChanged}
          />
        ))}
    </div>
  );
}