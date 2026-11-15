import React from "react";

const twitterPosts = [
  { image: "src/assets/hr/hrSocial/twitter/post_pic.png", name: "Chris Fox", description: "Contrary to popular belief not simply text", time: "1 hr ago" },
  { image: "src/assets/hr/hrSocial/twitter/post_pic.png", name: "Chris Fox", description: "Contrary to popular belief not simply text", time: "1 hr ago" },
  { image: "src/assets/hr/hrSocial/twitter/post_pic.png", name: "Chris Fox", description: "Contrary to popular belief not simply text", time: "1 hr ago" },
];

const TwitterPosts = () => {
  return (
    <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
      <div className="px-5 py-4 border-b border-slate-100 flex items-center gap-2">
        <div className="w-1 h-5 bg-brand-gradient rounded-full" />
        <h2 className="text-base font-bold text-slate-900">Twitter Feed</h2>
      </div>

      <div className="p-5">
        <textarea
          className="w-full p-3 text-sm rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:outline-none focus:border-[var(--primary)] focus:ring-2 focus:ring-[rgba(var(--primary-rgb),0.25)] transition-all resize-none"
          placeholder="What's happening?"
          rows={4}
        />

        <div className="flex items-center justify-between mt-3">
          <button className="px-5 h-9 rounded-lg bg-brand-gradient text-white text-sm font-semibold shadow-md shadow-[var(--primary-rgb)]/30 hover:shadow-lg transition-all">
            Post
          </button>
          <p className="text-[11px] font-semibold text-brand">
            13k users active
          </p>
        </div>

        <div className="mt-5 space-y-3">
          {twitterPosts.map((post, i) => (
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

export default TwitterPosts;