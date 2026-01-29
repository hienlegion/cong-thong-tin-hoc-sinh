
import React from 'react';
import { Comment } from '../types';
import { parseDate } from '../utils/date';

interface CommentCardProps {
  comment: Comment;
}

const SubjectIcon: React.FC<{ subject: string }> = ({ subject }) => {
  const subjectLower = subject.toLowerCase();
  let icon;

  if (subjectLower.includes('toán')) {
    icon = <path strokeLinecap="round" strokeLinejoin="round" d="M9 17.25v1.007a3 3 0 0 1-.879 2.122L7.5 21h9l-1.621-.621A3 3 0 0 1 15 18.257V17.25m6-12V15a2.25 2.25 0 0 1-2.25 2.25H5.25A2.25 2.25 0 0 1 3 15V5.25m18 0A2.25 2.25 0 0 0 18.75 3H5.25A2.25 2.25 0 0 0 3 5.25m18 0V12a2.25 2.25 0 0 1-2.25 2.25H5.25A2.25 2.25 0 0 1 3 12V5.25" />;
  } else if (subjectLower.includes('văn') || subjectLower.includes('ngữ')) {
    icon = <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.042A8.967 8.967 0 0 0 6 3.75c-1.052 0-2.062.18-3 .512v14.25A8.987 8.987 0 0 1 6 18c2.305 0 4.408.867 6 2.292m0-14.25a8.966 8.966 0 0 1 6-2.292c1.052 0 2.062.18-3 .512v14.25A8.987 8.987 0 0 0 18 18a8.967 8.967 0 0 0-6 2.292m0-14.25v14.25" />;
  } else if (subjectLower.includes('anh')) {
    icon = <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 21l5.25-11.25L21 21m-9-3h7.5M3 5.621a48.474 48.474 0 0 1 6-.371m0 0c1.12 0 2.233.038 3.334.114M9 5.25V3m3.334 2.364C11.176 10.658 7.69 15.08 3 17.502m9.334-12.138c.896.061 1.785.147 2.666.257m-4.589 8.495a18.023 18.023 0 0 1-3.827-5.802" />;
  } else {
    icon = <path strokeLinecap="round" strokeLinejoin="round" d="M16.862 4.487l1.687-1.688a1.875 1.875 0 112.652 2.652L10.582 16.07a4.5 4.5 0 01-1.897 1.13L6 18l.8-2.685a4.5 4.5 0 011.13-1.897l8.932-8.931zm0 0L19.5 7.125M18 14v4.75A2.25 2.25 0 0115.75 21H5.25A2.25 2.25 0 013 18.75V8.25A2.25 2.25 0 015.25 6H10" />;
  }

  return (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6 text-white">
      {icon}
    </svg>
  );
};

const CommentCard: React.FC<CommentCardProps> = ({ comment }) => {
  const date = parseDate(comment.date);
  const formattedDate = !isNaN(date.getTime())
    ? date.toLocaleDateString('vi-VN', { year: 'numeric', month: 'long', day: 'numeric' })
    : 'Ngày không hợp lệ';

  return (
    <div className="bg-white rounded-lg shadow-lg overflow-hidden transition-transform transform hover:-translate-y-1">
      <div className="p-5">
        <div className="flex items-start justify-between">
          <div className="flex items-center space-x-4">
            <div className="bg-indigo-500 rounded-full p-3">
              <SubjectIcon subject={comment.subject} />
            </div>
            <div>
              <p className="text-lg font-bold text-gray-800">{comment.subject}</p>
              <p className="text-sm text-gray-500">{formattedDate}</p>
            </div>
          </div>
          <div className="text-right">
             <p className="text-sm text-gray-700">Giáo viên</p>
             <p className="font-semibold text-gray-900">{comment.teacher}</p>
          </div>
        </div>
        <div className="mt-4 pl-4 border-l-4 border-indigo-200">
          <p className="text-gray-700 leading-relaxed">{comment.comment}</p>
        </div>
      </div>
    </div>
  );
};

export default CommentCard;