import React, { useRef } from "react";
import { FiImage, FiCamera } from "react-icons/fi";

const facebookPosts = [
  { image: "src/assets/hr/hrSocial/facebook/post_pic.png", name: "Chris Fox", description: "Contrary to popular belief not simply text", time: "1 hr ago" },
  { image: "src/assets/hr/hrSocial/facebook/post_pic.png", name: "Chris Fox", description: "Contrary to popular belief not simply text", time: "1 hr ago" },
  { image: "src/assets/hr/hrSocial/facebook/post_pic.png", name: "Chris Fox", description: "Contrary to popular belief not simply text", time: "1 hr ago" },
];

const FacebookPosts = () => {
  const imageRef = useRef(null);

  const onClickfile = () => imageRef.current?.click();

  return (
    <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
      <div className="px-5 py-4 border-b border-slate-100 flex items-center gap-2">
        <div className="w-1 h-5 bg-brand-gradient rounded-full" />
        <h2 className="text-base font-bold text-slate-900">Facebook Recent Posts</h2>
      </div>

      <div className="p-5">
        <textarea
          className="w-full p-3 text-sm rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:outline-none focus:border-[var(--primary)] focus:ring-2 focus:ring-[rgba(var(--primary-rgb),0.25)] transition-all resize-none"
          placeholder="What's on your mind?"
          rows={4}
        />

        <div className="flex items-center justify-end gap-2 mt-3">
          <button
            type="button"
            onClick={onClickfile}
            className="w-9 h-9 flex items-center justify-center rounded-lg bg-brand-gradient-soft text-brand hover:bg-[rgba(var(--primary-rgb),0.15)] transition-colors"
            title="Upload image"
          >
            <FiImage size={16} />
          </button>
          <input type="file" ref={imageRef} hidden />
          <button
            className="w-9 h-9 flex items-center justify-center rounded-lg bg-brand-gradient-soft text-brand hover:bg-[rgba(var(--primary-rgb),0.15)] transition-colors"
            title="Take photo"
          >
            <FiCamera size={16} />
          </button>
          <button className="px-5 h-9 rounded-lg bg-brand-gradient text-white text-sm font-semibold shadow-md shadow-[var(--primary-rgb)]/30 hover:shadow-lg transition-all">
            Post
          </button>
        </div>

        <div className="mt-5 space-y-3">
          {facebookPosts.map((post, i) => (
            <div
              key={i}
              className="flex items-start justify-between gap-3 p-3 rounded-xl bg-slate-50 hover:bg-slate-100 transition-colors"
            >
              <div className="flex gap-3 min-w-0">
                <img
                  src={post.image}
                  alt={post.name}
                  className="w-9 h-9 rounded-full object-cover flex-shrink-0"
                />
                <div className="min-w-0">
                  <p className="text-sm font-semibold text-slate-800 truncate">
                    {post.name}
                  </p>
                  <p className="text-xs text-slate-500 line-clamp-2">{post.description}</p>
                </div>
              </div>
              <p className="text-[11px] text-slate-400 whitespace-nowrap flex-shrink-0">
                {post.time}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default FacebookPosts;