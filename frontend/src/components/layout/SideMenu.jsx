import React, { useContext, useEffect, useState } from "react";
import { UserContext } from "../../context/userContext";
import { useNavigate } from "react-router-dom";
import { SIDE_MENU_DATA, SIDE_MENU_USER_DATA } from "../../utils/data";

// Takes a Cloudinary URL and adds face-detect + fill crop transformation
// Works only for Cloudinary URLs, safely passes other URLs through unchanged
const getCloudinaryFaceUrl = (url) => {
  if (!url || !url.includes("cloudinary.com")) return url;
  // Insert transformation after /upload/
  return url.replace("/upload/", "/upload/w_160,h_160,c_fill,g_face,q_auto,f_auto/");
};

const SideMenu = ({ activeMenu }) => {
  const { user, clearUser } = useContext(UserContext);
  const [menuItems, setMenuItems] = useState([]);
  const [showImageModal, setShowImageModal] = useState(false);
  const navigate = useNavigate();

  const handleClick = (route) => {
    if (route === "logout") {
      localStorage.clear();
      clearUser();
      navigate("/login");
      return;
    }
    navigate(route);
  };

  useEffect(() => {
    if (!user) { setMenuItems([]); return; }
    setMenuItems(user.role === "admin" ? SIDE_MENU_DATA : SIDE_MENU_USER_DATA);
  }, [user]);

  const profileImageSrc = user?.profileImageUrl
    ? getCloudinaryFaceUrl(user.profileImageUrl)
    : null;

  return (
    <>
      <div className="w-64 h-[calc(100vh-61px)] bg-white border-r border-gray-200/50 sticky top-[61px] z-20 overflow-y-auto">
        <div className="flex flex-col items-center mb-7 pt-5">

          {/* Profile image - clickable to view full */}
          <div className="relative group cursor-pointer" onClick={() => user?.profileImageUrl && setShowImageModal(true)}>
            {profileImageSrc ? (
              <img
                src={profileImageSrc}
                alt={user?.name || "Profile"}
                className="rounded-full w-20 h-20 object-cover bg-slate-200 ring-2 ring-slate-100 group-hover:ring-blue-300 transition"
              />
            ) : (
              <div className="rounded-full w-20 h-20 bg-slate-300 flex items-center justify-center text-2xl font-semibold text-slate-600">
                {user?.name?.charAt(0)?.toUpperCase() || "?"}
              </div>
            )}
            {user?.profileImageUrl && (
              <div className="absolute inset-0 rounded-full bg-black/20 opacity-0 group-hover:opacity-100 transition flex items-center justify-center">
                <span className="text-white text-[10px] font-medium">View</span>
              </div>
            )}
          </div>

          <span className="mt-2 text-[10px] font-semibold uppercase tracking-widest text-slate-400">
            {user?.role === "admin" ? "Admin" : "Member"}
          </span>
          <h5 className="text-gray-900 font-medium mt-1">{user?.name || ""}</h5>
          <p className="text-[12px] text-gray-400">{user?.email || ""}</p>
        </div>

        <div className="px-2">
          {menuItems.map((item, index) => {
            const isActive = activeMenu === item.label;
            return (
              <button
                key={`menu_${index}`}
                className={`w-full flex items-center gap-4 text-[15px] py-3 px-6 mb-3 rounded-lg cursor-pointer transition ${
                  isActive
                    ? "text-blue-600 bg-blue-50 font-medium"
                    : "text-slate-600 hover:bg-slate-50"
                }`}
                onClick={() => handleClick(item.path)}
              >
                <item.icon className="text-xl flex-shrink-0" />
                <span>{item.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Full image modal */}
      {showImageModal && user?.profileImageUrl && (
        <div
          className="fixed inset-0 bg-black/70 z-50 flex items-center justify-center p-4"
          onClick={() => setShowImageModal(false)}
        >
          <div className="relative max-w-sm w-full" onClick={(e) => e.stopPropagation()}>
            <img
              src={user.profileImageUrl}
              alt={user?.name || "Profile"}
              className="rounded-2xl w-full object-contain shadow-2xl"
            />
            <button
              onClick={() => setShowImageModal(false)}
              className="absolute top-2 right-2 bg-white/90 text-slate-800 rounded-full w-8 h-8 flex items-center justify-center text-sm font-bold hover:bg-white"
            >
              ✕
            </button>
          </div>
        </div>
      )}
    </>
  );
};

export default SideMenu;
