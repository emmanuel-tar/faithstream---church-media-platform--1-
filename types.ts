export enum Category {
  SERMON = 'Sermon',
  WORSHIP = 'Worship',
  BIBLE_STUDY = 'Bible Study',
  CONFERENCE = 'Conference',
  YOUTH = 'Youth'
}

export enum AdminRole {
  FULL_ACCESS = 'Full Access',
  EDITOR = 'Editor',
  VIEWER = 'Viewer'
}

export interface Media {
  id: string;
  title: string;
  preacher: string;
  category: Category;
  description?: string;
  datePreached: string;
  fileUrl: string;
  thumbnailUrl: string;
  duration: string;
  playCount: number;
  downloadCount: number;
  createdAt: string;
}

export interface Admin {
  id: string;
  email: string;
  role: AdminRole;
}

export interface AuthState {
  isAdmin: boolean;
  user: Admin | null;
}

export interface Feedback {
  id: string;
  mediaId: string;
  userId: string;
  comment: string;
  rating: number; // 1-5 stars
  createdAt: string;
  isApproved: boolean;
}

export interface FeedbackStats {
  averageRating: number;
  totalComments: number;
  totalRatings: number;
}
