import Papa from 'papaparse';
import { GOOGLE_SHEET_URL, AUTH_GOOGLE_SHEET_URL } from '../constants';
import { Comment, AuthUser } from '../types';

const requiredAuthHeaders = ['Username', 'Password', 'StudentID'];
const requiredCommentHeaders = ['StudentID', 'StudentName', 'Date', 'Subject', 'Comment', 'Teacher'];

// Helper to trim all string properties of an object, preventing whitespace issues.
const trimObjectStrings = (obj: any): any => {
  if (!obj) return obj;
  const newObj: { [key: string]: any } = {};
  for (const key in obj) {
    if (typeof obj[key] === 'string') {
      newObj[key] = obj[key].trim();
    } else {
      newObj[key] = obj[key];
    }
  }
  return newObj;
};

export const fetchUsers = (): Promise<AuthUser[]> => {
  return new Promise((resolve, reject) => {
    Papa.parse(AUTH_GOOGLE_SHEET_URL, {
      download: true,
      header: true,
      skipEmptyLines: true,
      complete: (results: any) => {
        if (results.errors.length) {
          console.error("PapaParse Errors (Auth Sheet):", results.errors);
          reject(new Error('Lỗi khi đọc dữ liệu xác thực. Vui lòng kiểm tra lại đường dẫn và đảm bảo Google Sheet đã được công khai.'));
          return;
        }

        const headers = results.meta.fields || [];
        const missingHeaders = requiredAuthHeaders.filter(h => !headers.includes(h));
        if (missingHeaders.length > 0) {
          reject(new Error(`File Google Sheet xác thực bị thiếu các cột bắt buộc: ${missingHeaders.join(', ')}.`));
          return;
        }

        const trimmedData = results.data.map(trimObjectStrings);
        resolve(trimmedData as AuthUser[]);
      },
      error: (error: Error) => {
        reject(error);
      }
    });
  });
};


export const fetchStudentData = (): Promise<Comment[]> => {
  return new Promise((resolve, reject) => {
    Papa.parse(GOOGLE_SHEET_URL, {
      download: true,
      header: true,
      skipEmptyLines: true,
      complete: (results: any) => {
        if (results.errors.length) {
          console.error("PapaParse Errors (Comments Sheet):", results.errors);
          reject(new Error('Lỗi khi đọc dữ liệu nhận xét. Vui lòng kiểm tra lại đường dẫn và đảm bảo Google Sheet đã được công khai.'));
          return;
        }
        
        const headers = results.meta.fields || [];
        const missingHeaders = requiredCommentHeaders.filter(h => !headers.includes(h));
        if (missingHeaders.length > 0) {
            reject(new Error(`File Google Sheet nhận xét bị thiếu các cột bắt buộc: ${missingHeaders.join(', ')}.`));
            return;
        }

        const data = results.data.map((row: any) => {
          const trimmedRow = trimObjectStrings(row);
          return {
            studentId: trimmedRow.StudentID,
            studentName: trimmedRow.StudentName,
            date: trimmedRow.Date,
            subject: trimmedRow.Subject,
            comment: trimmedRow.Comment,
            teacher: trimmedRow.Teacher,
          };
        });
        resolve(data);
      },
      error: (error: Error) => {
        reject(error);
      }
    });
  });
};