
import React, { useMemo } from 'react';
import { useAuth } from '../context/AuthContext';
import Header from './Header';
import CommentCard from './CommentCard';
import { parseDate } from '../utils/date';

const Dashboard: React.FC = () => {
  const { user } = useAuth();

  const sortedComments = useMemo(() => {
    if (!user?.comments) return [];
    return [...user.comments].sort((a, b) => {
      const dateB = parseDate(b.date);
      const dateA = parseDate(a.date);
      
      const timeB = dateB.getTime();
      const timeA = dateA.getTime();

      if (isNaN(timeB) && isNaN(timeA)) return 0;
      if (isNaN(timeB)) return 1;
      if (isNaN(timeA)) return -1;

      return timeB - timeA;
    });
  }, [user?.comments]);

  if (!user) {
    return null; // Or a loading spinner, though PrivateRoute should prevent this
  }

  return (
    <div className="min-h-screen bg-gray-100">
      <Header studentName={user.name} />
      <main className="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
        <div className="px-4 py-6 sm:px-0">
          <h1 className="text-2xl font-semibold text-gray-800 mb-4">Nhận xét gần đây</h1>
          {sortedComments.length > 0 ? (
            <div className="space-y-4">
              {sortedComments.map((comment, index) => (
                <CommentCard key={index} comment={comment} />
              ))}
            </div>
          ) : (
            <div className="text-center py-10 bg-white rounded-lg shadow">
              <svg className="mx-auto h-12 w-12 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                <path vectorEffect="non-scaling-stroke" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
              <h3 className="mt-2 text-sm font-medium text-gray-900">Không có nhận xét</h3>
              <p className="mt-1 text-sm text-gray-500">Chưa có nhận xét nào được ghi lại cho học sinh này.</p>
            </div>
          )}
        </div>
      </main>
    </div>
  );
};

export default Dashboard;