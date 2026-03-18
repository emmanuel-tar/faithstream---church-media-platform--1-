import React, { useState } from 'react';
import { Star, Send, AlertCircle, CheckCircle } from 'lucide-react';
import { Feedback } from '../types';
import { feedbackService } from '../services/feedback';

interface FeedbackFormProps {
  mediaId: string;
  userId: string;
  onFeedbackSubmitted?: () => void;
}

const FeedbackForm: React.FC<FeedbackFormProps> = ({ mediaId, userId, onFeedbackSubmitted }) => {
  const [rating, setRating] = useState<number>(0);
  const [comment, setComment] = useState<string>('');
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!rating) {
      setErrorMessage('Please select a rating');
      return;
    }

    setIsSubmitting(true);
    setSuccessMessage(null);
    setErrorMessage(null);

    try {
const feedback: Omit<Feedback, 'id' | 'createdAt'> = {
  mediaId,
  userId,
  comment,
  rating,
  isApproved: false
};

      await feedbackService.addFeedback(feedback);
      setSuccessMessage('Thank you for your feedback!');
      setRating(0);
      setComment('');
      setIsSubmitting(false);

      if (onFeedbackSubmitted) {
        onFeedbackSubmitted();
      }
    } catch (error) {
      setErrorMessage('Failed to submit feedback. Please try again.');
      setIsSubmitting(false);
    }
  };

  const handleStarClick = (star: number) => {
    setRating(star);
    setErrorMessage(null);
  };

  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <h3 className="text-lg font-semibold mb-4 text-gray-800">Leave Feedback</h3>
      
      <div className="mb-4">
        <div className="flex items-center justify-between mb-2">
          <span className="text-sm text-gray-600">Rate this content:</span>
          <div className="flex items-center gap-1">
            {Array.from({ length: 5 }, (_, i) => (
              <button
                key={i}
                onClick={() => handleStarClick(i + 1)}
                className="p-1 hover:bg-yellow-300 rounded-lg transition-colors"
                aria-label={`Set rating to ${i + 1} stars`}
              >
                <Star 
                  size={20} 
                  fill={rating >= i + 1 ? '#fbbf24' : 'none'} 
                  stroke={rating >= i + 1 ? '#fbbf24' : '#d1d5db'}
                  strokeWidth={2}
                />
              </button>
            ))}
          </div>
        </div>
        {rating > 0 && (
          <div className="text-sm text-yellow-600 font-medium">
            {rating} {rating === 1 ? 'star' : 'stars'}
          </div>
        )}
      </div>

      <div className="mb-4">
        <textarea
          rows={3}
          placeholder="Share your thoughts..."
          value={comment}
          onChange={(e) => setComment(e.target.value)}
          className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          disabled={isSubmitting}
        ></textarea>
      </div>

      <div className="flex items-center justify-between">
        <div>
          {successMessage && (
            <div className="text-sm text-green-600 font-medium">
              <CheckCircle size={16} className="inline-block mr-1" />
              {successMessage}
            </div>
          )}
          {errorMessage && (
            <div className="text-sm text-red-600 font-medium">
              <AlertCircle size={16} className="inline-block mr-1" />
              {errorMessage}
            </div>
          )}
        </div>
        <button
          onClick={handleSubmit}
          disabled={isSubmitting || !rating}
          className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
        >
          {isSubmitting ? 'Submitting...' : 'Submit Feedback'}
        </button>
      </div>
    </div>
  );
};

export default FeedbackForm;