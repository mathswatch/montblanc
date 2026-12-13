import React from "react";

const LOGO_URL =
"https://media.base44.com/images/public/6a783a6c05c8ecf01ed6fbb9/e448a4d6a_image.png";

export default function Logo({ variant = "light", className = "" }) {
  // variant is accepted for backwards compatibility but unused — the official
  // logo artwork sits on a white plate so it reads on light and dark backgrounds.
  return (
    <div className={`inline-flex items-center bg-white px-3 py-2 shadow-sm rounded-md ${className}`}>
      <img src={LOGO_URL} alt="Montblanc Bathrooms" className="h-16 w-auto object-contain" />
    </div>);

}