import React from "react";
import SocialApps from "./SocialApps";
import SocialStatistics from "./SocialStatistics";
import SocialMedia from "./SocialMedia";
import FacebookPosts from "./FacebookPosts";
import TwitterPosts from "./TwitterPosts";

const HrSocial = () => {
  return (
    <div className="p-4 mt-4 app-bg-tint rounded-2xl min-h-screen">
      <div className="mb-4">
        <p className="text-[11px] uppercase tracking-widest text-slate-400 font-semibold">
          HR · Social
        </p>
        <h1 className="text-2xl font-bold text-slate-900 mt-1">Social Media Hub</h1>
        <p className="text-sm text-slate-500 mt-0.5">
          Track follower growth, engagement, and recent posts across all platforms.
        </p>
      </div>

      <SocialApps />
      <SocialStatistics />
      <SocialMedia />
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mt-5">
        <FacebookPosts />
        <TwitterPosts />
      </div>
    </div>
  );
};

export default HrSocial;