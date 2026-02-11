'use client';

import { useState, useEffect } from 'react';
import { Heart } from 'lucide-react';
import { useLikeStatus, useLikeMutation } from '@/hooks/api';

interface LikeButtonProps {
  userIgn: string;
}

export function LikeButton({ userIgn }: LikeButtonProps) {
  const { data: likeStatus, isLoading } = useLikeStatus(userIgn);
  const likeMutation = useLikeMutation(userIgn);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  // 에러 발생 시 메시지 표시
  useEffect(() => {
    if (likeMutation.error) {
      console.error('Like mutation error:', likeMutation.error);
      const status = likeMutation.error.status;
      if (status === 401) {
        setErrorMessage('로그인이 필요합니다');
      } else {
        setErrorMessage(`오류: ${likeMutation.error.message || '좋아요 처리 중 오류가 발생했습니다'}`);
      }
      // 3초 후 메시지 숨기기
      const timer = setTimeout(() => setErrorMessage(null), 3000);
      return () => clearTimeout(timer);
    }
  }, [likeMutation.error]);

  const handleClick = () => {
    if (!likeMutation.isPending) {
      setErrorMessage(null);
      console.log('Like button clicked, calling mutate...');
      likeMutation.mutate(undefined, {
        onSuccess: (data) => {
          console.log('Like mutation success:', data);
        },
        onError: (error) => {
          console.error('Like mutation error in callback:', error);
        },
      });
    }
  };

  const isLiked = likeStatus?.liked ?? false;
  const likeCount = likeStatus?.likeCount ?? 0;

  return (
    <div className="relative">
      <button
        onClick={handleClick}
        disabled={isLoading || likeMutation.isPending}
        className={`like-btn ${isLiked ? 'liked' : ''} disabled:opacity-50`}
      >
        <Heart
          size={20}
          className={`transition-all ${isLiked ? 'fill-red-400' : ''} ${
            likeMutation.isPending ? 'animate-pulse' : ''
          }`}
        />
        <span className="font-medium">{likeCount}</span>
      </button>
      {/* 에러 메시지 */}
      {errorMessage && (
        <div className="absolute top-full left-1/2 -translate-x-1/2 mt-2 px-3 py-1.5 bg-red-500/90 text-white text-xs rounded-lg whitespace-nowrap">
          {errorMessage}
        </div>
      )}
    </div>
  );
}

export default LikeButton;
