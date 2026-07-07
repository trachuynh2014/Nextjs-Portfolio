"use client";

const DownloadPdfButton = () => {
  return (
    <button
      type="button"
      onClick={() => window.print()}
      className="font-mono text-[13px] text-gold border border-gold rounded-full px-5 py-2 hover:bg-gold hover:text-bg transition-colors"
    >
      Download PDF
    </button>
  );
};

export default DownloadPdfButton;
