import React from "react";
import { ArrowUp } from "lucide-react";

const ScrollToTop = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <button
      id="toTop"
      onClick={scrollToTop}
      aria-label="Back to top"
      className="fixed bottom-6 right-6 w-11 h-11 rounded-full text-white grid place-items-center shadow-lg bg-orange-500 hover:bg-orange-600 transition-colors duration-300 z-50"
    >
      <ArrowUp className="w-4 h-4" />
    </button>
  );
};

export default ScrollToTop;
