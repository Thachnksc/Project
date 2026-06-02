export interface Comment {
  id: number;
  userName: string;
  avatar: string;
  text: string;
  time: string;
}

export interface Video {
  id: number;
  videoUrl: string;
  authorName: string;
  authorAvatar: string;
  description: string;
  likesCount: number;
  commentsCount: number;
  sharesCount: number;
  comments: Comment[];
}