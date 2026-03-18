import { Feedback, FeedbackStats } from '../types';

class FeedbackService {
  private feedbacks: Feedback[] = [];

  async addFeedback(feedback: Omit<Feedback, 'id' | 'createdAt'>): Promise<Feedback> {
    const newFeedback: Feedback = {
      ...feedback,
      id: Date.now().toString(),
      createdAt: new Date().toISOString(),
      isApproved: false
    };
    this.feedbacks.push(newFeedback);
    return newFeedback;
  }

  async getFeedbackByMediaId(mediaId: string): Promise<Feedback[]> {
    return this.feedbacks.filter(fb => fb.mediaId === mediaId);
  }

  async getFeedbackStatsByMediaId(mediaId: string): Promise<FeedbackStats> {
    const mediaFeedbacks = await this.getFeedbackByMediaId(mediaId);
    const totalComments = mediaFeedbacks.filter(fb => fb.comment.trim() !== '').length;
    const totalRatings = mediaFeedbacks.filter(fb => fb.rating > 0).length;
    const totalRatingSum = mediaFeedbacks.reduce((sum, fb) => sum + fb.rating, 0);
    const averageRating = totalRatings > 0 ? totalRatingSum / totalRatings : 0;

    return {
      averageRating: Math.round(averageRating * 10) / 10,
      totalComments,
      totalRatings: totalRatings
    };
  }

  async getAllFeedback(): Promise<Feedback[]> {
    return this.feedbacks;
  }

  async approveFeedback(feedbackId: string): Promise<boolean> {
    const feedback = this.feedbacks.find(fb => fb.id === feedbackId);
    if (feedback) {
      feedback.isApproved = true;
      return true;
    }
    return false;
  }

  async deleteFeedback(feedbackId: string): Promise<boolean> {
    const index = this.feedbacks.findIndex(fb => fb.id === feedbackId);
    if (index !== -1) {
      this.feedbacks.splice(index, 1);
      return true;
    }
    return false;
  }
}

export const feedbackService = new FeedbackService();