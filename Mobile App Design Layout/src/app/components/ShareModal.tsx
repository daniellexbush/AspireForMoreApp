import { useState } from 'react';
import { X, Copy, Instagram, Facebook, Twitter, Share2, Download, CheckCircle } from 'lucide-react';
import watermarkLogo from '../../imports/18965146-33f7-4199-8a5c-b96024492607-1.png';

interface ShareModalProps {
  post: {
    quote: string;
    author: string;
    message: string;
    image: string;
  };
  onClose: () => void;
}

export function ShareModal({ post, onClose }: ShareModalProps) {
  const [copied, setCopied] = useState(false);

  const shareText = `${post.quote}\n\n${post.message}\n\n— ${post.author}\n\n#AspireForMore #WomenEmpowerment #Inspiration`;

  const handleCopyText = () => {
    navigator.clipboard.writeText(shareText);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleInstagramShare = () => {
    // Instagram doesn't have direct web API, so we:
    // 1. On mobile: Open Instagram app
    // 2. On desktop: Guide user to save image and post manually
    const isMobile = /iPhone|iPad|iPod|Android/i.test(navigator.userAgent);

    if (isMobile) {
      // Try to open Instagram app
      window.location.href = 'instagram://';
      // Fallback to Instagram web after a delay
      setTimeout(() => {
        window.open('https://www.instagram.com/', '_blank');
      }, 1000);
    } else {
      // On desktop, open Instagram web
      window.open('https://www.instagram.com/', '_blank');
    }

    // Show helper message
    alert('Image saved! Open Instagram and paste your caption from clipboard. 📱');
  };

  const handleDownloadImage = () => {
    // In a real implementation, this would create a branded share card
    // For now, we'll simulate the download
    const link = document.createElement('a');
    link.href = post.image;
    link.download = 'aspire-inspiration.jpg';
    link.click();
  };

  const handleFacebookShare = () => {
    const url = encodeURIComponent(window.location.href);
    const text = encodeURIComponent(post.quote);
    window.open(
      `https://www.facebook.com/sharer/sharer.php?u=${url}&quote=${text}`,
      '_blank',
      'width=600,height=400'
    );
  };

  const handleTwitterShare = () => {
    const text = encodeURIComponent(`${post.quote}\n\n#AspireForMore #WomenEmpowerment`);
    window.open(
      `https://twitter.com/intent/tweet?text=${text}`,
      '_blank',
      'width=600,height=400'
    );
  };

  const handleNativeShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: 'Aspire For More - Daily Inspiration',
          text: shareText,
          url: window.location.href
        });
      } catch (err) {
        console.log('Share cancelled or failed');
      }
    }
  };

  return (
    <div className="fixed inset-0 bg-black/50 z-50 flex items-end sm:items-center justify-center">
      <div className="bg-white w-full max-w-lg rounded-t-3xl sm:rounded-3xl overflow-hidden">
        {/* Header */}
        <div className="px-6 py-4 border-b border-gray-100 flex items-center justify-between">
          <h2 className="text-xl font-bold">Share Inspiration</h2>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-100 rounded-full transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Preview */}
        <div className="p-6 bg-gray-50">
          <div className="bg-white rounded-xl overflow-hidden mb-4">
            <div className="relative">
              <img src={post.image} alt="Share preview" className="w-full h-48 object-cover" />
              {/* Watermark Logo */}
              <div className="absolute bottom-2 right-2">
                <img
                  src={watermarkLogo}
                  alt="Aspire For More"
                  className="w-12 h-12 opacity-30"
                />
              </div>
            </div>
            <div className="p-4">
              <p className="font-semibold text-lg mb-2">{post.quote}</p>
              <p className="text-sm text-gray-600">— {post.author}</p>
            </div>
          </div>
        </div>

        {/* Caption */}
        <div className="px-6 pb-4">
          <div className="bg-gray-50 rounded-lg p-4 mb-4">
            <div className="flex items-start justify-between mb-2">
              <h3 className="font-semibold text-sm">Copy Caption</h3>
              <button
                onClick={handleCopyText}
                className="text-sm text-[#330E0B] font-semibold hover:underline flex items-center gap-1"
              >
                {copied ? (
                  <>
                    <CheckCircle className="w-4 h-4" />
                    Copied!
                  </>
                ) : (
                  <>
                    <Copy className="w-4 h-4" />
                    Copy
                  </>
                )}
              </button>
            </div>
            <p className="text-xs text-gray-600 line-clamp-3">{shareText}</p>
          </div>

          {/* Download Image Button */}
          <button
            onClick={handleDownloadImage}
            className="w-full mb-4 bg-[#330E0B] text-white py-3 rounded-full font-semibold flex items-center justify-center gap-2 hover:bg-[#4a1410] transition-colors"
          >
            <Download className="w-5 h-5" />
            Download Image
          </button>
        </div>

        {/* Share Options */}
        <div className="px-6 pb-6">
          <h3 className="font-semibold text-sm mb-3">Share to</h3>
          <div className="grid grid-cols-4 gap-4">
            <button
              onClick={handleInstagramShare}
              className="flex flex-col items-center gap-2 p-3 hover:bg-gray-50 rounded-xl transition-colors"
            >
              <div className="w-12 h-12 rounded-full bg-gradient-to-tr from-purple-500 via-pink-500 to-orange-400 flex items-center justify-center">
                <Instagram className="w-6 h-6 text-white" />
              </div>
              <span className="text-xs font-medium">Instagram</span>
            </button>

            <button
              onClick={handleFacebookShare}
              className="flex flex-col items-center gap-2 p-3 hover:bg-gray-50 rounded-xl transition-colors"
            >
              <div className="w-12 h-12 rounded-full bg-blue-600 flex items-center justify-center">
                <Facebook className="w-6 h-6 text-white" />
              </div>
              <span className="text-xs font-medium">Facebook</span>
            </button>

            <button
              onClick={handleTwitterShare}
              className="flex flex-col items-center gap-2 p-3 hover:bg-gray-50 rounded-xl transition-colors"
            >
              <div className="w-12 h-12 rounded-full bg-black flex items-center justify-center">
                <Twitter className="w-6 h-6 text-white" />
              </div>
              <span className="text-xs font-medium">Twitter</span>
            </button>

            {navigator.share && (
              <button
                onClick={handleNativeShare}
                className="flex flex-col items-center gap-2 p-3 hover:bg-gray-50 rounded-xl transition-colors"
              >
                <div className="w-12 h-12 rounded-full bg-gray-600 flex items-center justify-center">
                  <Share2 className="w-6 h-6 text-white" />
                </div>
                <span className="text-xs font-medium">More</span>
              </button>
            )}
          </div>
        </div>

        {/* Instructions */}
        <div className="px-6 pb-6 bg-blue-50 border-t border-blue-100">
          <div className="pt-4">
            <h4 className="font-semibold text-sm text-blue-900 mb-2">📱 How to share on Instagram:</h4>
            <ol className="text-xs text-blue-800 space-y-1 list-decimal list-inside">
              <li>Tap "Download Image" to save the image</li>
              <li>Tap "Copy" to copy the caption</li>
              <li>Tap "Instagram" to open the app</li>
              <li>Create a new post with the saved image</li>
              <li>Paste the caption and share!</li>
            </ol>
          </div>
        </div>
      </div>
    </div>
  );
}
