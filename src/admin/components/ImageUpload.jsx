import { useState, useRef } from 'react';
import { Upload, X, Image as ImageIcon, Link } from 'lucide-react';

// Compress & convert image to base64 in the browser
function compressAndConvert(file, maxWidth = 1200, quality = 0.82) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = (e) => {
      const img = new Image();
      img.onload = () => {
        let { width, height } = img;
        if (width > maxWidth) {
          height = Math.round((height * maxWidth) / width);
          width = maxWidth;
        }
        const canvas = document.createElement('canvas');
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');
        ctx.drawImage(img, 0, 0, width, height);
        const base64 = canvas.toDataURL('image/jpeg', quality);
        resolve(base64);
      };
      img.onerror = reject;
      img.src = e.target.result;
    };
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}

export default function ImageUpload({ value = '', onChange, label = 'تصویر' }) {
  const [processing, setProcessing] = useState(false);
  const [error, setError] = useState('');
  const [urlInput, setUrlInput] = useState(false);
  const inputRef = useRef();

  const handleFile = async (file) => {
    if (!file) return;
    if (!file.type.startsWith('image/')) {
      setError('Please select an image file');
      return;
    }
    if (file.size > 15 * 1024 * 1024) {
      setError('File size must be under 15MB');
      return;
    }
    setError('');
    setProcessing(true);
    try {
      const base64 = await compressAndConvert(file);
      onChange(base64);
    } catch {
      setError('Error processing image');
    } finally {
      setProcessing(false);
    }
  };

  const handleInputChange = (e) => handleFile(e.target.files[0]);
  const handleDrop = (e) => {
    e.preventDefault();
    handleFile(e.dataTransfer.files[0]);
  };
  const handleClear = () => {
    onChange('');
    if (inputRef.current) inputRef.current.value = '';
  };

  const isBase64 = value && value.startsWith('data:');

  return (
    <div className="space-y-3">
      <label className="form-label">{label}</label>

      {/* Drop zone */}
      <label
        className={`flex flex-col items-center justify-center gap-3 border-2 border-dashed rounded-xl p-6 cursor-pointer transition-all ${
          processing
            ? 'border-primary-400 bg-primary-50/50 dark:bg-primary-500/10'
            : 'border-border-subtle hover:border-primary-400 hover:bg-primary-50/30 dark:hover:bg-primary-500/[.06]'
        }`}
        onDrop={handleDrop}
        onDragOver={(e) => e.preventDefault()}
        onDragEnter={(e) => e.preventDefault()}
      >
        <input
          ref={inputRef}
          type="file"
          accept="image/*"
          onChange={handleInputChange}
          className="hidden"
        />
        {processing ? (
          <>
            <div className="w-8 h-8 border-[3px] border-primary-400 border-t-primary-600 dark:border-t-primary-300 rounded-full animate-spin" />
            <p className="text-sm text-primary-600 dark:text-primary-300 font-medium">Processing...</p>
          </>
        ) : (
          <>
            <div className="w-12 h-12 bg-primary-50 dark:bg-primary-500/15 rounded-2xl flex items-center justify-center">
              <Upload className="w-6 h-6 text-primary-500 dark:text-primary-300" />
            </div>
            <div className="text-center">
              <p className="text-sm font-semibold text-body-strong">Click or drop image here</p>
              <p className="text-xs text-body-faint mt-1">PNG, JPG, WebP — max 15MB — auto-compressed</p>
            </div>
          </>
        )}
      </label>

      {error && (
        <p className="text-xs text-red-600 dark:text-red-300 bg-red-50 dark:bg-red-500/10 border border-red-200/60 dark:border-red-500/25 px-3 py-2 rounded-lg">{error}</p>
      )}

      {/* URL input toggle */}
      {!urlInput && !value && (
        <button
          type="button"
          onClick={() => setUrlInput(true)}
          className="text-xs text-body-muted hover:text-primary-600 dark:hover:text-primary-300 transition-colors inline-flex items-center gap-1"
        >
          <Link className="w-3 h-3" />
          Or paste an image URL
        </button>
      )}

      {urlInput && !value && (
        <div className="flex gap-2">
          <input
            type="text"
            placeholder="https://example.com/image.jpg"
            className="form-input text-sm flex-1"
            onKeyDown={(e) => {
              if (e.key === 'Enter' && e.target.value.trim()) {
                onChange(e.target.value.trim());
                setUrlInput(false);
              }
            }}
          />
          <button
            type="button"
            onClick={() => setUrlInput(false)}
            className="p-2 text-body-muted hover:text-body-strong"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      )}

      {/* Preview */}
      {value && (
        <div className="relative rounded-xl overflow-hidden border border-border-subtle bg-surface-sunken">
          <img
            src={value}
            alt="preview"
            className="w-full h-40 object-cover"
            onError={(e) => {
              e.target.style.display = 'none';
              setError('Image failed to load');
            }}
          />
          <div className="absolute top-2 end-2 flex gap-2">
            {isBase64 && (
              <span className="bg-emerald-600 text-white text-2xs px-2 py-1 rounded-full font-medium shadow-sm">
                Stored in DB
              </span>
            )}
            <button
              type="button"
              onClick={handleClear}
              className="w-8 h-8 bg-red-500 hover:bg-red-600 text-white rounded-full flex items-center justify-center shadow transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
