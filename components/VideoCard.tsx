"use client";

import { Video, Comment } from "@/types/video";
import { useRef, useState, useEffect } from "react";
import { Heart, MessageCircle, Send, Music, Volume2, VolumeX, Play, Pause, X, Plus } from "lucide-react";

interface Props {
  video: Video;
  isActive: boolean;
  isMuted: boolean;
  setIsMuted: (muted: boolean) => void;
}

export default function VideoCard({ video, isActive, isMuted, setIsMuted }: Props) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);
  const [liked, setLiked] = useState(false);
  const [likesCount, setLikesCount] = useState(video.likesCount);
  const [showComments, setShowComments] = useState(false);
  const [showShareToast, setShowShareToast] = useState(false);
  const [playPauseIndicator, setPlayPauseIndicator] = useState<"play" | "pause" | null>(null);

  const [comments, setComments] = useState<Comment[]>(video.comments ?? []);
  const [commentsCount, setCommentsCount] = useState(video.commentsCount);
  const [newComment, setNewComment] = useState("");

  useEffect(() => {
    const videoElement = videoRef.current;
    if (!videoElement) return;

    if (isActive) {
      const playPromise = videoElement.play();
      if (playPromise !== undefined) {
        playPromise
          .then(() => {
            setPlaying(true);
          })
          .catch((err) => {
            console.log("Autoplay was prevented by browser security policy. Muting to autoplay.", err);
            videoElement.muted = true;
            setIsMuted(true);
            videoElement.play().then(() => setPlaying(true)).catch(console.error);
          });
      }
    } else {
      videoElement.pause();
      setPlaying(false);
    }
  }, [isActive, setIsMuted]);

  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.muted = isMuted;
    }
  }, [isMuted]);

  const togglePlayPause = () => {
    const videoElement = videoRef.current;
    if (!videoElement) return;

    if (playing) {
      videoElement.pause();
      setPlaying(false);
      setPlayPauseIndicator("pause");
    } else {
      videoElement.play().catch(console.error);
      setPlaying(true);
      setPlayPauseIndicator("play");
    }

    setTimeout(() => {
      setPlayPauseIndicator(null);
    }, 600);
  };

  const handleLike = () => {
    if (liked) {
      setLiked(false);
      setLikesCount((prev) => prev - 1);
    } else {
      setLiked(true);
      setLikesCount((prev) => prev + 1);
    }
  };

  const handleShare = () => {
    const shareUrl = `${window.location.origin}/video/${video.id}`;
    navigator.clipboard.writeText(shareUrl).then(() => {
      setShowShareToast(true);
      setTimeout(() => {
        setShowShareToast(false);
      }, 2000);
    });
  };

  const handleAddComment = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newComment.trim()) return;

    const newCommentObj: Comment = {
      id: Date.now(),
      userName: "user_viewer",
      avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&auto=format&fit=crop&q=80",
      text: newComment,
      time: "Vừa xong",
    };

    setComments((prev) => [newCommentObj, ...prev]);
    setCommentsCount((prev) => prev + 1);
    setNewComment("");
  };

  const formatNumber = (num: number) => {
    if (num >= 1000) {
      return (num / 1000).toFixed(1) + "K";
    }
    return num.toString();
  };

  return (
    <div className="video-slide" data-id={video.id}>
      <div className="video-wrapper">
        <video
          ref={videoRef}
          src={video.videoUrl}
          loop
          playsInline
          className="video-player"
          onClick={togglePlayPause}
        />

        {playPauseIndicator && (
          <div className="click-feedback-overlay">
            <div className="feedback-icon-container">
              {playPauseIndicator === "play" ? (
                <Play className="feedback-icon" size={48} fill="white" />
              ) : (
                <Pause className="feedback-icon" size={48} fill="white" />
              )}
            </div>
          </div>
        )}

        <button
          className="mute-btn-floating"
          onClick={(e) => {
            e.stopPropagation();
            setIsMuted(!isMuted);
          }}
          aria-label={isMuted ? "Unmute video" : "Mute video"}
        >
          {isMuted ? (
            <VolumeX className="mute-icon" size={20} />
          ) : (
            <Volume2 className="mute-icon" size={20} />
          )}
        </button>

        {showShareToast && (
          <div className="share-toast">
            <span>Đã sao chép liên kết video! 🔗</span>
          </div>
        )}

        <div className="video-info-overlay">
          <div className="author-row">
            <img
              src={video.authorAvatar}
              alt={video.authorName}
              className="author-avatar"
            />
            <span className="author-name">@{video.authorName}</span>
          </div>

          <p className="video-description">{video.description}</p>
        </div>

        <div className="action-bar-overlay">
          <div className="action-item">
            <button
              className={`action-btn-circle ${liked ? "liked" : ""}`}
              onClick={handleLike}
              aria-label="Thích video"
            >
              <Heart
                className="action-icon"
                size={26}
                fill={liked ? "var(--color-accent-pink)" : "transparent"}
              />
            </button>
            <span className="action-count">{formatNumber(likesCount)}</span>
          </div>

          <div className="action-item">
            <button
              className="action-btn-circle"
              onClick={() => setShowComments(true)}
              aria-label="Mở bình luận"
            >
              <MessageCircle className="action-icon" size={26} />
            </button>
            <span className="action-count">{formatNumber(commentsCount)}</span>
          </div>

          <div className="action-item">
            <button
              className="action-btn-circle"
              onClick={handleShare}
              aria-label="Chia sẻ video"
            >
              <Send className="action-icon" size={24} />
            </button>
            <span className="action-count">{formatNumber(video.sharesCount)}</span>
          </div>
        </div>

        <div className={`comments-drawer ${showComments ? "open" : ""}`}>
          <div className="comments-header">
            <h3>Bình luận ({commentsCount})</h3>
            <button
              className="close-drawer-btn"
              onClick={() => setShowComments(false)}
            >
              <X size={20} />
            </button>
          </div>

          <div className="comments-body">
            {comments.map((comment) => (
              <div key={comment.id} className="comment-item">
                <img
                  src={comment.avatar}
                  alt={comment.userName}
                  className="comment-avatar"
                />
                <div className="comment-content">
                  <span className="comment-author">@{comment.userName}</span>
                  <p className="comment-text">{comment.text}</p>
                  <span className="comment-time">{comment.time}</span>
                </div>
              </div>
            ))}
          </div>

          <form onSubmit={handleAddComment} className="comment-form">
            <input
              type="text"
              placeholder="Thêm bình luận..."
              value={newComment}
              onChange={(e) => setNewComment(e.target.value)}
              className="comment-input"
            />
            <button type="submit" className="comment-submit-btn">
              Gửi
            </button>
          </form>
        </div>

        {showComments && (
          <div
            className="drawer-backdrop"
            onClick={() => setShowComments(false)}
          />
        )}
      </div>
    </div>
  );
}