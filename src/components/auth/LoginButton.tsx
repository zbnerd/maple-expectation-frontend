'use client';

import { useState } from 'react';
import { LogIn, LogOut, User } from 'lucide-react';
import { useAuth } from '@/providers';
import { LoginModal } from './LoginModal';

export function LoginButton() {
  const { isLoggedIn, isLoading, userIgn, logout } = useAuth();
  const [showModal, setShowModal] = useState(false);
  const [showMenu, setShowMenu] = useState(false);

  if (isLoading) {
    return (
      <div className="px-4 py-2 bg-gray-700 rounded-lg text-gray-400 text-sm">
        로딩중...
      </div>
    );
  }

  if (isLoggedIn) {
    return (
      <div className="relative">
        <button
          onClick={() => setShowMenu(!showMenu)}
          className="flex items-center gap-2 px-4 py-2 bg-maple-gold/20 border border-maple-gold/30 rounded-lg text-maple-gold hover:bg-maple-gold/30 transition-colors"
        >
          <User size={18} />
          <span className="font-medium">{userIgn}</span>
        </button>

        {/* 드롭다운 메뉴 */}
        {showMenu && (
          <>
            <div
              className="fixed inset-0 z-40"
              onClick={() => setShowMenu(false)}
            />
            <div className="absolute right-0 top-full mt-2 z-50 glass-dark rounded-lg py-2 min-w-[150px]">
              <button
                onClick={() => {
                  logout();
                  setShowMenu(false);
                }}
                className="w-full px-4 py-2 text-left text-sm text-gray-300 hover:bg-white/10 flex items-center gap-2"
              >
                <LogOut size={16} />
                로그아웃
              </button>
            </div>
          </>
        )}
      </div>
    );
  }

  return (
    <>
      <button
        onClick={() => setShowModal(true)}
        className="flex items-center gap-2 px-4 py-2 bg-maple-gold text-black font-medium rounded-lg hover:bg-yellow-500 transition-colors"
      >
        <LogIn size={18} />
        로그인
      </button>

      <LoginModal isOpen={showModal} onClose={() => setShowModal(false)} />
    </>
  );
}

export default LoginButton;
