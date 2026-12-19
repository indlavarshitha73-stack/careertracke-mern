# CareerTrack Testing Plan

**Important:** This file is a test plan/template. Execute each test and update the actual result and status before submission. Do not mark tests as passed without performing them.

## Environment
- Frontend: http://localhost:5173
- Backend: http://localhost:5000
- Database: MongoDB Atlas / configured MongoDB instance
- API client: Postman

## Manual test cases

| ID | Area | Test | Expected result | Actual result | Status |
|---|---|---|---|---|---|
| FE-01 | Frontend | Open dashboard | Dashboard loads or shows clear API error | Pending | Not run |
| FE-02 | Form | Submit with required fields empty | Required-field messages appear | Pending | Not run |
| FE-03 | Form | Enter negative salary | Validation message appears | Pending | Not run |
| FE-04 | Form | Enter malformed job URL | URL validation message appears | Pending | Not run |
| FE-05 | CRUD | Create valid application | New record appears in list | Pending | Not run |
| FE-06 | CRUD | Edit existing application | Updated values appear | Pending | Not run |
| FE-07 | CRUD | Delete existing application | Record is removed after confirmation | Pending | Not run |
| FE-08 | Search | Search company or role | Matching records are shown | Pending | Not run |
| FE-09 | Filter | Select status and job type | Only matching records appear | Pending | Not run |
| FE-10 | Dashboard | Add/update/delete records | Statistics reflect current database | Pending | Not run |
| BE-01 | API | GET /api/health | 200 and health JSON | Pending | Not run |
| BE-02 | API | POST valid application | 201 and created record | Pending | Not run |
| BE-03 | API | POST missing required field | 400 with helpful message | Pending | Not run |
| BE-04 | API | GET /api/applications | 200 and array | Pending | Not run |
| BE-05 | API | GET invalid ID | 400 | Pending | Not run |
| BE-06 | API | GET nonexistent valid ID | 404 | Pending | Not run |
| BE-07 | API | PUT valid record | 200 and updated record | Pending | Not run |
| BE-08 | API | DELETE existing record | 200 and success message | Pending | Not run |
| DB-01 | Database | Create record | Record exists in MongoDB | Pending | Not run |
| DB-02 | Database | Restart app and reload list | Record remains stored | Pending | Not run |
| DB-03 | Database | Update and delete record | Database reflects changes | Pending | Not run |
| ERR-01 | Error | Stop backend while frontend is open | Clear connection error; UI remains usable | Pending | Not run |
| ERR-02 | Error | Configure invalid Mongo URI | Server reports startup failure | Pending | Not run |

## API sample payload
```json
{
  "companyName": "Example Technologies",
  "jobRole": "Software Developer Intern",
  "location": "Hyderabad",
  "jobType": "Internship",
  "salary": 15000,
  "appliedDate": "2026-12-18",
  "status": "Applied",
  "jobLink": "https://example.com/jobs/123",
  "notes": "Technical assessment pending"
}
```

## Test execution record
For each failed test, record:
1. Reproduction steps.
2. Actual error or response.
3. Root cause.
4. Fix applied.
5. Retest result.

## Browser checks
- Desktop width and mobile width.
- No blank page or uncaught console errors.
- Form keyboard navigation and labels.
- Loading, empty, and API failure states.
