import React, { useState } from "react";
import { GoChevronRight, GoChevronLeft } from "react-icons/go";

const mediaData = [
  { id: 1, media: "src/assets/hr/hrSocial/socialMedia/linkedin.png",  name: "LinkedIn",   like: "19K", comment: "19K", share: "19K", members: "3432" },
  { id: 2, media: "src/assets/hr/hrSocial/socialMedia/instagram.png", name: "Instagram",  like: "19K", comment: "19K", share: "19K", members: "3432" },
  { id: 3, media: "src/assets/hr/hrSocial/socialMedia/twitter.png",   name: "Twitter",    like: "19K", comment: "19K", share: "19K", members: "3432" },
  { id: 4, media: "src/assets/hr/hrSocial/socialMedia/facebook.png",  name: "Facebook",   like: "19K", comment: "19K", share: "19K", members: "3432" },
  { id: 5, media: "src/assets/hr/hrSocial/socialMedia/google.png",    name: "Google Plus",like: "19K", comment: "19K", share: "19K", members: "3432" },
  { id: 6, media: "src/assets/hr/hrSocial/socialMedia/youtube.png",   name: "YouTube",    like: "19K", comment: "19K", share: "19K", members: "3432" },
];

const SocialMedia = () => {
  const [currentPage, setCurrentPage] = useState(1);

  const itemsPerPage = 3;
  const totalPages = Math.ceil(mediaData.length / itemsPerPage);
  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentItems = mediaData.slice(indexOfFirstItem, indexOfLastItem);

  const handleNextPage = () => currentPage < totalPages && setCurrentPage(currentPage + 1);
  const handlePreviousPage = () => currentPage > 1 && setCurrentPage(currentPage - 1);

  return (
    <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
      <div className="px-5 py-4 border-b border-slate-100 flex items-center gap-2">
        <div className="w-1 h-5 bg-brand-gradient rounded-full" />
        <h2 className="text-base font-bold text-slate-900">Channel Performance</h2>
        <span className="ml-auto text-[11px] font-semibold text-slate-400">
          {mediaData.length} channels
        </span>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead className="bg-brand-gradient text-white">
            <tr>
              {["Media", "Channel", "Likes", "Comments", "Shares", "Members"].map((h) => (
                <th
                  key={h}
                  className="py-3 px-4 border-r border-white/20 last:border-r-0 text-center text-[11px] font-bold uppercase tracking-wider whitespace-nowrap"
                >
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {currentItems.map((user) => (
              <tr
                key={user.id}
                className="hover:bg-slate-50/70 transition-colors"
              >
                <td className="py-3 px-4 text-center">
                  <div className="w-9 h-9 mx-auto flex items-center justify-center bg-slate-50 rounded-lg border border-slate-100">
                    <img src={user.media} alt={user.name} className="h-5 object-contain" />
                  </div>
                </td>
                <td className="py-3 px-4 text-center font-semibold text-slate-800">
                  {user.name}
                </td>
                <td className="py-3 px-4 text-center text-slate-600">{user.like}</td>
                <td className="py-3 px-4 text-center text-slate-600">{user.comment}</td>
                <td className="py-3 px-4 text-center text-slate-600">{user.share}</td>
                <td className="py-3 px-4 text-center">
                  <button className="px-4 py-1 rounded-lg bg-brand-gradient-soft text-brand text-xs font-bold hover:bg-[rgba(var(--primary-rgb),0.15)] transition-colors">
                    {user.members}
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {totalPages > 1 && (
        <div className="px-5 py-3 border-t border-slate-100 flex items-center justify-end gap-3 bg-slate-50/40">
          <p className="text-xs font-semibold text-slate-500">
            Page {currentPage} of {totalPages}
          </p>
          <div className="flex gap-1.5">
            <button
              onClick={handlePreviousPage}
              disabled={currentPage === 1}
              className="w-8 h-8 rounded-lg bg-white border border-slate-200 text-slate-600 hover:border-[var(--primary)] hover:text-[var(--primary)] disabled:opacity-40 disabled:cursor-not-allowed flex items-center justify-center transition-colors"
            >
              <GoChevronLeft />
            </button>
            <button
              onClick={handleNextPage}
              disabled={currentPage === totalPages}
              className="w-8 h-8 rounded-lg bg-white border border-slate-200 text-slate-600 hover:border-[var(--primary)] hover:text-[var(--primary)] disabled:opacity-40 disabled:cursor-not-allowed flex items-center justify-center transition-colors"
            >
              <GoChevronRight />
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default SocialMedia;