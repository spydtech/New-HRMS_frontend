import React from "react";

const socialApps = [
  { image: "src/assets/hr/hrSocial/socialMedia/linkedin.png",  followers: "Followers 2510" },
  { image: "src/assets/hr/hrSocial/socialMedia/instagram.png", followers: "Followers 2510" },
  { image: "src/assets/hr/hrSocial/socialMedia/twitter.png",   followers: "Followers 2510" },
  { image: "src/assets/hr/hrSocial/socialMedia/facebook.png",  followers: "Followers 2519" },
  { image: "src/assets/hr/hrSocial/socialMedia/google.png",    followers: "Followers 2519" },
  { image: "src/assets/hr/hrSocial/socialMedia/youtube.png",   followers: "Followers 2519" },
];

const SocialApps = () => {
  return (
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3 my-5">
      {socialApps.map((app, i) => (
        <div
          key={i}
          className="group flex flex-col gap-2 items-center bg-white rounded-xl border border-slate-200 shadow-sm hover:shadow-md hover:border-[var(--primary)] transition-all p-4"
        >
          <div className="w-10 h-10 flex items-center justify-center bg-brand-gradient-soft rounded-lg">
            <img src={app.image} className="h-5 object-contain" alt="" />
          </div>
          <p className="text-[11px] font-semibold text-slate-600 text-center">
            {app.followers}
          </p>
        </div>
      ))}
    </div>
  );
};

export default SocialApps;