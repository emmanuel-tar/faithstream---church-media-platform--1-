import React, { useState, useCallback } from 'react';
import { Upload, X, Mic, Video, Check, AlertCircle, Calendar, Tag, User, FileText } from 'lucide-react';
import { Media } from '../types';

interface SermonFormProps {
  onSermonAdded: (sermon: Media) => void;
  onClose: () => void;
  initialSermon?: Media;
  isEditMode?: boolean;
}

const SermonForm: React.FC<SermonFormProps> = ({ 
  onSermonAdded, 
  onClose,
