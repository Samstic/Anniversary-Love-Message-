import React, { useState, useEffect } from 'react';
import { Heart, Sparkles, Upload, Play, Pause, Video, Image as ImageIcon, MessageCircleHeart, X, Plus, Eye, EyeOff } from 'lucide-react';
import { ThemeMode } from '../types';
import { romanticSynth } from '../utils/romanticAudio';
import { formatMediaUrl, fileToBase64 } from '../utils/mediaUtils';

export interface FloatingItem {
  id: string;
  type: 'video' | 'image' | 'text';
  url?: string;
  title?: string;
  text?: string;
  subtitle?: string;
  top: string;
  left: string;
  size: 'sm' | 'md' | 'lg';
  animationDelay: string;
  animationDuration: string;
  floatType: 'float-1' | 'float-2' | 'float-3' | 'float-4';
  rotation: string;
}

interface FloatingLoveFramesProps {
  theme?: ThemeMode;
  items?: FloatingItem[];
  onUpdateItems?: (items: FloatingItem[]) => void;
  isEditMode?: boolean;
  onOpenEditStudio?: () => void;
}

// Romantic default videos and images that render out of the box
export const DEFAULT_FLOATING_ITEMS: FloatingItem[] = [
  // Floating Videos (Looping muted mini clips)
  {
    id: 'vid-1',
    type: 'video',
    url: 'https://assets.mixkit.co/videos/preview/mixkit-couple-holding-hands-and-walking-in-a-park-41130-large.mp4',
    title: 'Warm Walks 💖',
    top: '8%',
    left: '4%',
    size: 'md',
    animationDelay: '0s',
    animationDuration: '22s',
    floatType: 'float-1',
    rotation: '-4deg',
  },
  {
    id: 'vid-2',
    type: 'video',
    url: 'https://assets.mixkit.co/videos/preview/mixkit-young-couple-in-love-hugging-and-laughing-41129-large.mp4',
    title: 'Your Laughter ✨',
    top: '65%',
    left: '82%',
    size: 'lg',
    animationDelay: '3s',
    animationDuration: '26s',
    floatType: 'float-2',
    rotation: '5deg',
  },
  {
    id: 'vid-3',
    type: 'video',
    url: 'https://assets.mixkit.co/videos/preview/mixkit-couple-walking-together-at-sunset-on-the-beach-41131-large.mp4',
    title: 'Sunset Magic 🌅',
    top: '12%',
    left: '80%',
    size: 'md',
    animationDelay: '1.5s',
    animationDuration: '24s',
    floatType: 'float-3',
    rotation: '3deg',
  },

  // Floating Pictures
  {
    id: 'img-1',
    type: 'image',
    url: 'https://images.unsplash.com/photo-1518199266791-5375a83190b7?auto=format&fit=crop&w=500&q=80',
    title: 'Holding Hands 🤝',
    top: '38%',
    left: '2%',
    size: 'sm',
    animationDelay: '2s',
    animationDuration: '20s',
    floatType: 'float-4',
    rotation: '-7deg',
  },
  {
    id: 'img-2',
    type: 'image',
    url: 'https://images.unsplash.com/photo-1516589178581-6cd7833ae3b2?auto=format&fit=crop&w=500&q=80',
    title: 'Pure Chemistry 🧪',
    top: '72%',
    left: '8%',
    size: 'md',
    animationDelay: '4s',
    animationDuration: '25s',
    floatType: 'float-1',
    rotation: '6deg',
  },
  {
    id: 'img-3',
    type: 'image',
    url: 'https://images.unsplash.com/photo-1522673607200-164d1b6ce486?auto=format&fit=crop&w=500&q=80',
    title: 'Forever Us 🌹',
    top: '42%',
    left: '85%',
    size: 'sm',
    animationDelay: '5s',
    animationDuration: '21s',
    floatType: 'float-2',
    rotation: '-3deg',
  },

  // Floating Love Text Frames
  {
    id: 'txt-1',
    type: 'text',
    text: 'You are my favorite thought 💖',
    subtitle: 'Always on my mind',
    top: '22%',
    left: '12%',
    size: 'sm',
    animationDelay: '1s',
    animationDuration: '19s',
    floatType: 'float-3',
    rotation: '3deg',
  },
  {
    id: 'txt-2',
    type: 'text',
    text: 'Every moment with you is magic ✨',
    subtitle: 'Pure bliss',
    top: '78%',
    left: '28%',
    size: 'md',
    animationDelay: '2.5s',
    animationDuration: '23s',
    floatType: 'float-4',
    rotation: '-5deg',
  },
  {
    id: 'txt-3',
    type: 'text',
    text: 'My heart chose you 🌹',
    subtitle: 'Now and forever',
    top: '5%',
    left: '60%',
    size: 'sm',
    animationDelay: '0.5s',
    animationDuration: '20s',
    floatType: 'float-1',
    rotation: '-2deg',
  },
  {
    id: 'txt-4',
    type: 'text',
    text: 'Forever & always yours ♾️',
    subtitle: 'Unconditional love',
    top: '82%',
    left: '62%',
    size: 'md',
    animationDelay: '3.5s',
    animationDuration: '27s',
    floatType: 'float-2',
    rotation: '4deg',
  },
  {
    id: 'txt-5',
    type: 'text',
    text: "You're the song my heart plays 🎶",
    subtitle: 'A sweet melody',
    top: '50%',
    left: '75%',
    size: 'sm',
    animationDelay: '4.5s',
    animationDuration: '22s',
    floatType: 'float-3',
    rotation: '-6deg',
  },
  {
    id: 'txt-6',
    type: 'text',
    text: 'My safest place is in your arms 🫂',
    subtitle: 'Home with you',
    top: '55%',
    left: '10%',
    size: 'md',
    animationDelay: '1.8s',
    animationDuration: '24s',
    floatType: 'float-4',
    rotation: '2deg',
  },
];

export const FloatingLoveFrames: React.FC<FloatingLoveFramesProps> = ({
  theme = 'dark',
  items: externalItems,
  onUpdateItems,
  isEditMode = false,
  onOpenEditStudio,
}) => {
  const [internalItems, setInternalItems] = useState<FloatingItem[]>(() => {
    const saved = localStorage.getItem('romantic_floating_items');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        return DEFAULT_FLOATING_ITEMS;
      }
    }
    return DEFAULT_FLOATING_ITEMS;
  });

  const activeItems = externalItems || internalItems;

  const [activePreview, setActivePreview] = useState<FloatingItem | null>(null);
  const [showUploader, setShowUploader] = useState(false);
  // Memories always show on app load by default until manually hidden during the session
  const [isHidden, setIsHidden] = useState<boolean>(false);

  // Dragging / Moving state for memory frames
  const [dragOffsets, setDragOffsets] = useState<Record<string, { x: number; y: number }>>({});
  const [zIndices, setZIndices] = useState<Record<string, number>>({});
  const [highestZ, setHighestZ] = useState<number>(30);
  const [draggingId, setDraggingId] = useState<string | null>(null);

  const dragStartRef = React.useRef<{
    x: number;
    y: number;
    initialOffsetX: number;
    initialOffsetY: number;
    hasMoved: boolean;
  }>({ x: 0, y: 0, initialOffsetX: 0, initialOffsetY: 0, hasMoved: false });

  const toggleHideMemories = () => {
    romanticSynth.playLightClick(140);
    setIsHidden((prev) => !prev);
  };

  const handleResetPositions = () => {
    romanticSynth.playLightClick(120);
    setDragOffsets({});
  };

  const handlePointerDown = (item: FloatingItem, e: React.PointerEvent) => {
    // Bring dragged frame to top
    const newZ = highestZ + 1;
    setHighestZ(newZ);
    setZIndices((prev) => ({ ...prev, [item.id]: newZ }));

    const currentOffset = dragOffsets[item.id] || { x: 0, y: 0 };
    dragStartRef.current = {
      x: e.clientX,
      y: e.clientY,
      initialOffsetX: currentOffset.x,
      initialOffsetY: currentOffset.y,
      hasMoved: false,
    };
    setDraggingId(item.id);

    try {
      (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
    } catch (err) {
      // fallback if capture not supported
    }
  };

  const handlePointerMove = (item: FloatingItem, e: React.PointerEvent) => {
    if (draggingId !== item.id) return;

    const deltaX = e.clientX - dragStartRef.current.x;
    const deltaY = e.clientY - dragStartRef.current.y;

    if (Math.hypot(deltaX, deltaY) > 4) {
      dragStartRef.current.hasMoved = true;
    }

    const newX = dragStartRef.current.initialOffsetX + deltaX;
    const newY = dragStartRef.current.initialOffsetY + deltaY;

    setDragOffsets((prev) => ({
      ...prev,
      [item.id]: { x: newX, y: newY },
    }));
  };

  const handlePointerUp = (item: FloatingItem, e: React.PointerEvent) => {
    if (draggingId === item.id) {
      try {
        (e.currentTarget as HTMLElement).releasePointerCapture(e.pointerId);
      } catch (err) {
        // fallback
      }
      setDraggingId(null);

      // If user tapped without dragging, trigger preview modal
      if (!dragStartRef.current.hasMoved) {
        handleItemClick(item);
      }
    }
  };

  // Sync internal items to localStorage
  useEffect(() => {
    if (!externalItems) {
      try {
        localStorage.setItem('romantic_floating_items', JSON.stringify(internalItems));
      } catch (e) {
        // storage quota safe
      }
    }
  }, [internalItems, externalItems]);

  const updateItemList = (newItems: FloatingItem[]) => {
    if (onUpdateItems) {
      onUpdateItems(newItems);
    } else {
      setInternalItems(newItems);
    }
  };

  // Handle local file uploads (converts images to base64 so they persist!)
  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;

    romanticSynth.playLightClick(150);

    const newUploadedItems: FloatingItem[] = [];

    for (let index = 0; index < files.length; index++) {
      const file = files[index];
      const isVideo = file.type.startsWith('video/');
      const isImage = file.type.startsWith('image/');

      if (!isVideo && !isImage) continue;

      let fileUrl = '';
      if (isImage) {
        try {
          fileUrl = await fileToBase64(file);
        } catch (err) {
          fileUrl = URL.createObjectURL(file);
        }
      } else {
        fileUrl = URL.createObjectURL(file);
      }

      const floatTypes: FloatingItem['floatType'][] = ['float-1', 'float-2', 'float-3', 'float-4'];
      const randomFloat = floatTypes[Math.floor(Math.random() * floatTypes.length)];
      const randomTop = `${Math.floor(Math.random() * 65 + 10)}%`;
      const randomLeft = `${Math.floor(Math.random() * 75 + 5)}%`;
      const randomRot = `${Math.floor(Math.random() * 14 - 7)}deg`;

      newUploadedItems.push({
        id: `user-upload-${Date.now()}-${index}`,
        type: isVideo ? 'video' : 'image',
        url: fileUrl,
        title: file.name.split('.')[0] || (isVideo ? 'Our Video 💕' : 'Our Memory 📸'),
        top: randomTop,
        left: randomLeft,
        size: 'sm',
        animationDelay: `${index * 0.4}s`,
        animationDuration: `${20 + Math.random() * 8}s`,
        floatType: randomFloat,
        rotation: randomRot,
      });
    }

    updateItemList([...newUploadedItems, ...activeItems]);
    setShowUploader(false);
  };

  const handleItemClick = (item: FloatingItem) => {
    romanticSynth.playLightClick(180);
    setActivePreview(item);
  };

  return (
    <>
      {/* Floating Container (Non-blocking background overlay) */}
      {!isHidden && (
        <div className="fixed inset-0 pointer-events-none z-10 overflow-hidden select-none transition-opacity duration-500">
          {activeItems.map((item) => {
            // Smaller size classes as requested
            const sizeClasses =
              item.size === 'sm'
                ? 'w-12 sm:w-24 text-[8px] sm:text-[10px]'
                : item.size === 'lg'
                ? 'w-20 sm:w-36 text-[10px] sm:text-xs'
                : 'w-16 sm:w-28 text-[9px] sm:text-xs';

            const formattedUrl = formatMediaUrl(item.url, item.type);
            const drag = dragOffsets[item.id] || { x: 0, y: 0 };
            const itemZIndex = zIndices[item.id] || 20;
            const isDraggingThis = draggingId === item.id;

            return (
              <div
                key={item.id}
                className="absolute pointer-events-auto touch-none select-none gpu-accelerated"
                style={{
                  top: item.top,
                  left: item.left,
                  transform: `translate3d(${drag.x}px, ${drag.y}px, 0)`,
                  zIndex: itemZIndex,
                  cursor: isDraggingThis ? 'grabbing' : 'grab',
                }}
                onPointerDown={(e) => handlePointerDown(item, e)}
                onPointerMove={(e) => handlePointerMove(item, e)}
                onPointerUp={(e) => handlePointerUp(item, e)}
                onPointerCancel={(e) => handlePointerUp(item, e)}
              >
                {/* Floating animated wrapper inside draggable outer container */}
                <div
                  className={`transition-all duration-300 ease-out hover:scale-125 hover:opacity-100 ${
                    isDraggingThis ? 'scale-125 shadow-2xl brightness-110 z-50' : `animate-${item.floatType}`
                  }`}
                  style={{
                    animationDelay: item.animationDelay,
                    animationDuration: item.animationDuration,
                    transform: `rotate(${item.rotation})`,
                  }}
                >
                  {/* Media or Text Card with Romantic Frame */}
                  <div
                    className={`group relative rounded-lg sm:rounded-xl p-1 border backdrop-blur-md shadow-lg transition-all ${
                      theme === 'light'
                        ? 'bg-white/85 border-pink-300/80 shadow-pink-200/50 hover:border-amber-400 text-pink-950'
                        : 'bg-[#1a0a14]/85 border-pink-500/40 shadow-pink-950/70 hover:border-amber-300 text-pink-100'
                    } ${sizeClasses}`}
                  >
                    {/* Heart Badge Corner Pin */}
                    <div className="absolute -top-1 -right-1 sm:-top-1.5 sm:-right-1.5 z-20 w-3.5 h-3.5 sm:w-4 sm:h-4 rounded-full bg-gradient-to-r from-pink-500 to-amber-400 flex items-center justify-center shadow-md">
                      <Heart className="w-2 h-2 sm:w-2.5 sm:h-2.5 text-stone-950 fill-stone-950" />
                    </div>

                    {item.type === 'video' && formattedUrl && (
                      <div className="relative rounded-md sm:rounded-lg overflow-hidden aspect-[4/5] bg-black/40">
                        <video
                          src={formattedUrl}
                          autoPlay
                          loop
                          muted
                          playsInline
                          className="w-full h-full object-cover pointer-events-none"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent pointer-events-none" />
                        {item.title && (
                          <span className="absolute bottom-0.5 left-1 right-1 text-[8px] sm:text-[10px] font-semibold text-white truncate drop-shadow-md">
                            {item.title}
                          </span>
                        )}
                      </div>
                    )}

                    {item.type === 'image' && formattedUrl && (
                      <div className="relative rounded-md sm:rounded-lg overflow-hidden aspect-[4/5] bg-pink-950/20">
                        <img
                          src={formattedUrl}
                          alt={item.title || 'Floating memory'}
                          className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105 pointer-events-none"
                          loading="lazy"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent pointer-events-none" />
                        {item.title && (
                          <span className="absolute bottom-0.5 left-1 right-1 text-[8px] sm:text-[10px] font-semibold text-white truncate drop-shadow-md">
                            {item.title}
                          </span>
                        )}
                      </div>
                    )}

                    {item.type === 'text' && (
                      <div className="p-1 sm:p-2 flex flex-col items-center text-center justify-center min-h-[42px] sm:min-h-[65px] relative">
                        <Sparkles className="w-2.5 h-2.5 text-amber-400 mb-0.5 animate-pulse" />
                        <p className="font-serif font-bold text-[9px] sm:text-[11px] leading-tight tracking-tight">
                          {item.text}
                        </p>
                        {item.subtitle && (
                          <span
                            className={`text-[7px] sm:text-[9px] mt-0.5 italic font-light truncate max-w-full ${
                              theme === 'light' ? 'text-stone-600' : 'text-stone-300/80'
                            }`}
                          >
                            {item.subtitle}
                          </span>
                        )}
                      </div>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Upload Media Floating Trigger Pill at Top Left - ONLY visible when Edit Mode is active! */}
      {isEditMode && (
        <div className="fixed top-20 left-3 sm:left-6 z-40 flex items-center gap-2">
          <button
            onClick={() => {
              romanticSynth.playLightClick(120);
              setShowUploader(true);
            }}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full backdrop-blur-md border text-xs font-medium shadow-lg transition-all active:scale-95 ${
              theme === 'light'
                ? 'bg-white/90 border-pink-300 text-pink-700 hover:bg-pink-100 shadow-pink-200/50'
                : 'bg-pink-950/80 border-pink-500/40 text-pink-200 hover:bg-pink-900/80 shadow-pink-950/60'
            }`}
            title="Add your photos or videos to floating frames"
          >
            <Plus className="w-3.5 h-3.5 text-amber-400" />
            <span className="hidden sm:inline">Add Your Media</span>
            <span className="sm:hidden">Upload</span>
          </button>

          {onOpenEditStudio && (
            <button
              onClick={() => {
                romanticSynth.playLightClick(150);
                onOpenEditStudio();
              }}
              className="px-3 py-1.5 rounded-full bg-gradient-to-r from-pink-500 to-amber-400 text-stone-950 font-bold text-xs shadow-lg"
            >
              Edit Studio
            </button>
          )}
        </div>
      )}

      {/* Dedicated Button to Hide or Show Floating Memories + Reset Spots */}
      <div className="fixed bottom-4 left-3 sm:left-6 z-40 flex items-center gap-2">
        <button
          onClick={toggleHideMemories}
          className={`flex items-center gap-1.5 px-3 py-1.5 sm:px-3.5 sm:py-2 rounded-full backdrop-blur-md border text-xs font-semibold shadow-xl transition-all hover:scale-105 active:scale-95 ${
            isHidden
              ? 'bg-pink-950/90 border-amber-400/80 text-amber-300 animate-bounce'
              : theme === 'light'
              ? 'bg-white/90 border-pink-300 text-stone-800 hover:bg-pink-100 shadow-pink-200/50'
              : 'bg-[#1e0e1a]/90 border-pink-500/40 text-stone-200 hover:bg-pink-900/40 shadow-pink-950/60'
          }`}
          title={isHidden ? 'Click to show floating memories' : 'Click to hide floating memories'}
        >
          {isHidden ? (
            <>
              <Eye className="w-3.5 h-3.5 text-amber-300" />
              <span>Show Floating Memories</span>
            </>
          ) : (
            <>
              <EyeOff className="w-3.5 h-3.5 text-pink-400" />
              <span>Hide Memories</span>
            </>
          )}
        </button>

        {!isHidden && Object.keys(dragOffsets).length > 0 && (
          <button
            onClick={handleResetPositions}
            className={`px-3 py-1.5 sm:py-2 rounded-full backdrop-blur-md border text-[11px] font-medium shadow-lg transition-all hover:scale-105 active:scale-95 ${
              theme === 'light'
                ? 'bg-white/90 border-pink-200 text-stone-700 hover:bg-pink-100'
                : 'bg-pink-950/80 border-pink-500/30 text-stone-300 hover:bg-pink-900/60'
            }`}
            title="Reset moved memory frames back to initial spots"
          >
            Reset Spots 🔄
          </button>
        )}
      </div>

      {/* Upload Modal */}
      {showUploader && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-md animate-in fade-in duration-200">
          <div
            className={`w-full max-w-md rounded-2xl p-6 border shadow-2xl relative ${
              theme === 'light'
                ? 'bg-white border-pink-300 text-stone-900'
                : 'bg-[#1e1019] border-pink-500/40 text-stone-100'
            }`}
          >
            <button
              onClick={() => setShowUploader(false)}
              className="absolute top-4 right-4 p-1 text-stone-400 hover:text-stone-200"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex items-center gap-2 mb-4">
              <Upload className="w-5 h-5 text-amber-400" />
              <h3 className="font-serif font-bold text-lg">Add Videos or Photos</h3>
            </div>

            <p className="text-xs text-stone-400 mb-6 leading-relaxed">
              Select your favorite video clips or photos from your device. They will immediately float gracefully as framed romantic memories across the screen!
            </p>

            <label
              className={`flex flex-col items-center justify-center w-full h-36 rounded-2xl border-2 border-dashed cursor-pointer transition-colors p-4 text-center ${
                theme === 'light'
                  ? 'border-pink-300 bg-pink-50/50 hover:bg-pink-100/50'
                  : 'border-pink-500/40 bg-pink-950/40 hover:bg-pink-900/40'
              }`}
            >
              <div className="flex items-center gap-3 mb-2 text-pink-400">
                <Video className="w-6 h-6" />
                <ImageIcon className="w-6 h-6" />
              </div>
              <span className="text-xs font-semibold text-pink-300 mb-1">
                Click or Drop Videos & Photos Here
              </span>
              <span className="text-[10px] text-stone-400">
                Supports MP4, MOV, WEBM, JPG, PNG
              </span>
              <input
                type="file"
                multiple
                accept="video/*,image/*"
                onChange={handleFileUpload}
                className="hidden"
              />
            </label>

            <div className="mt-6 flex justify-end">
              <button
                onClick={() => setShowUploader(false)}
                className="px-4 py-2 rounded-full text-xs font-semibold bg-stone-700 hover:bg-stone-600 text-stone-200"
              >
                Done
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Expanded Preview Modal when clicking a floating frame */}
      {activePreview && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-md animate-in fade-in duration-200">
          <div
            className={`w-full max-w-lg rounded-3xl p-5 sm:p-6 border shadow-2xl relative flex flex-col items-center text-center ${
              theme === 'light'
                ? 'bg-white border-pink-300 text-stone-900 shadow-pink-200/80'
                : 'bg-[#1f0f1a] border-pink-500/50 text-stone-100 shadow-pink-950/90'
            }`}
          >
            <button
              onClick={() => setActivePreview(null)}
              className="absolute top-4 right-4 p-1.5 rounded-full bg-black/40 text-white hover:bg-black/60 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            {activePreview.type === 'video' && (
              <div className="w-full rounded-2xl overflow-hidden aspect-[4/5] max-h-[60vh] bg-black mb-4">
                <video
                  src={formatMediaUrl(activePreview.url, 'video')}
                  controls
                  autoPlay
                  className="w-full h-full object-contain"
                />
              </div>
            )}

            {activePreview.type === 'image' && (
              <div className="w-full rounded-2xl overflow-hidden aspect-[4/5] max-h-[60vh] bg-black/20 mb-4">
                <img
                  src={formatMediaUrl(activePreview.url, 'image')}
                  alt={activePreview.title || 'Memory'}
                  className="w-full h-full object-contain"
                />
              </div>
            )}

            {activePreview.type === 'text' && (
              <div className="py-8 px-4">
                <MessageCircleHeart className="w-10 h-10 text-pink-500 mx-auto mb-3 animate-bounce" />
                <h3 className="text-xl sm:text-2xl font-serif font-bold mb-2">
                  {activePreview.text}
                </h3>
                {activePreview.subtitle && (
                  <p className="text-sm text-pink-400 italic">{activePreview.subtitle}</p>
                )}
              </div>
            )}

            {activePreview.title && (
              <h4 className="font-serif font-bold text-lg text-amber-300 mb-1">
                {activePreview.title}
              </h4>
            )}

            <button
              onClick={() => setActivePreview(null)}
              className="mt-3 px-6 py-2 rounded-full bg-gradient-to-r from-pink-500 to-amber-400 text-stone-950 font-bold text-xs shadow-lg"
            >
              Close Memory
            </button>
          </div>
        </div>
      )}
    </>
  );
};

