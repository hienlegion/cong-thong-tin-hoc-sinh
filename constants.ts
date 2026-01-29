
// IMPORTANT: Replace this URL with your own Google Sheet CSV link for student comments.
// 1. Open your Google Sheet.
// 2. Go to File > Share > Publish to web.
// 3. In the "Link" tab, select the sheet with comments.
// 4. Choose "Comma-separated values (.csv)" from the dropdown.
// 5. Click "Publish" and copy the generated URL here.
// The columns should be: StudentID, StudentName, Date, Subject, Comment, Teacher
export const GOOGLE_SHEET_URL = 'https://docs.google.com/spreadsheets/d/e/2PACX-1vTpsXqXriqkZP09lE7P3SKEOR800GZjnJTydSrj5fhTMW4bQ83sCTpFdhj5DWCJQlAtST4n1DKb1u_X/pub?output=csv';

// IMPORTANT: This is the export link for your authentication Google Sheet.
// To get your own link:
// 1. Get the shareable link of your Google Sheet, e.g., https://docs.google.com/spreadsheets/d/SHEET_ID/edit?usp=sharing
// 2. Construct the export link by replacing "/edit?usp=sharing" with "/export?format=csv"
//    e.g., https://docs.google.com/spreadsheets/d/SHEET_ID/export?format=csv
// The columns in this sheet must be: Username, Password, StudentID
export const AUTH_GOOGLE_SHEET_URL = 'https://docs.google.com/spreadsheets/d/e/2PACX-1vTTnk-v4hGxlOaXsgtDw_ggzAZ90qXcIqLuUYm1GKtETNz5TbPVD9pZd4nhadC9ziXBzN550Qzcs-2-/pub?output=csv';
