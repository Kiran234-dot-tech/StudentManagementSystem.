# Student Management System — React Frontend

## 1. Project Overview

The **Student Management System** is a React-based frontend application designed to manage student records through a simple and user-friendly interface.

The application supports viewing, adding, editing, deleting, searching, and filtering student records. It was initially developed and tested using dummy data. API integration code was then introduced in preparation for connecting the application to a Spring Boot backend and a database.

**Current status:** React frontend development and learning phases are complete. Spring Boot and database integration will be completed later.

## 2. Technologies Used

- **React** — UI development and component-based architecture
- **JavaScript** — Application logic and state management
- **React Router** — Navigation between pages
- **Bootstrap** — Styling and responsive layouts
- **Fetch API** — HTTP requests to the backend
- **React Hooks** — `useState`, `useEffect`, and custom hooks
- **Spring Boot** — Planned backend integration
- **MySQL** — Planned database integration

## 3. Project Development — 10 Phases

### Phase 0: Project Setup

- Created the React application using Vite.
- Installed and configured Bootstrap.
- Organized components, pages, hooks, and data files.
- Set up React Router for navigation.

### Phase 1: Students List

- Created the Students page.
- Displayed student records in a table.
- Used `map()` to render student records.
- Used unique keys for rendered elements.

### Phase 2: Student Details

- Created a Student Details page.
- Implemented dynamic routes using student IDs.
- Used `useParams()` to retrieve route parameters.
- Used `find()` to locate a student.

### Phase 3: Edit Student

- Created the Edit Student form.
- Used controlled inputs and `useState`.
- Updated student records using `map()`.
- Learned to preserve object properties using the spread operator.

### Phase 4: Add Student

- Created the Add Student form.
- Managed form inputs using React state.
- Added new student records to the list.
- Reset the form after successful submission in the frontend workflow.

### Phase 5: Delete Student

- Implemented student deletion.
- Added a confirmation before deleting.
- Used `filter()` to remove a student from the list.
- Handled the empty student list.

### Phase 6: Search and Filter

- Implemented student search.
- Added filtering by major.
- Used `filter()`, `includes()`, `toLowerCase()`, and `trim()`.
- Combined search and filter conditions.
- Handled cases where no matching students are found.

### Phase 7: API Integration

Learned how React communicates with a backend using HTTP requests.

- `GET` — Retrieve student records.
- `POST` — Create a student.
- `PUT` — Update a student.
- `DELETE` — Delete a student.
- Used `fetch()` to send requests.
- Used `JSON.stringify()` to send JSON data.
- Used `response.json()` to read JSON responses.
- Checked `response.ok` and handled request failures.
- Used `try`, `catch`, and `finally`.

**Status:** API integration code was introduced, but successful communication with a running Spring Boot server has not yet been verified.

### Phase 8: Custom Hook

- Created a reusable `useFetch` custom hook.
- Used `useState` to manage data, loading, and error states.
- Used `useEffect` to fetch data.
- Used a URL dependency to rerun the effect when the URL changes.
- Returned `{ data, loading, error }` from the hook.

The custom hook is intended to reduce repeated GET-fetching logic.

### Phase 9: Loading and Error Handling

Learned and prepared handling for:

- Loading indicators while requests are running.
- Error messages when API requests fail.
- Empty student lists.
- Search results with no matches.
- Disabling submit buttons while requests are in progress.
- Clearing forms after successful submissions.

**Status:** These behaviors were explored and implemented in the frontend workflow; complete validation against a running backend remains pending.

### Phase 10: Final UI and Cleanup

- Reviewed navigation and page structure.
- Removed unused imports and starter code.
- Reviewed forms, CRUD operations, search, and filtering.
- Identified the remaining integration and testing work.

The final end-to-end test against Spring Boot and MySQL is deferred until the backend is available.

## 4. Main Features

- View all students.
- View individual student details.
- Add a student.
- Edit student information.
- Delete a student with confirmation.
- Search students by name, email, or major.
- Filter students by major.
- Display empty-state messages.
- Prepare for API loading and error handling.

## 5. How the Application Works

### Frontend workflow

1. The user opens the application.
2. React Router displays the requested page.
3. React state manages the student records and form inputs.
4. The user performs an action such as adding, editing, deleting, searching, or filtering.
5. React updates the UI based on the relevant state.

### Planned full-stack workflow

Once the backend is ready:

1. React sends an HTTP request using `fetch()`.
2. Spring Boot receives and processes the request.
3. Spring Boot communicates with the MySQL database.
4. The backend returns a response.
5. React handles the response and updates the UI.

## 6. Running the React Application

### Prerequisites

- Node.js and npm installed.
- The project dependencies installed.

### Commands

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Open the local URL displayed in the terminal, usually:

```text
http://localhost:5173
```

**Important:** The application can run without Spring Boot, but backend-dependent features require either mock data or a working API. The current API code requests `http://localhost:8080/students`, which will fail if the backend is not running.

## 7. Current Limitations

- The React frontend was initially developed and tested with dummy data.
- Spring Boot has not yet been successfully connected.
- MySQL database integration is pending.
- CRUD operations against persistent backend data are not yet verified.
- Authentication and JWT are planned for a later stage.

## 8. Future Enhancements

1. Learn Spring Boot fundamentals.
2. Create student REST APIs.
3. Connect Spring Boot to MySQL.
4. Implement backend CRUD operations.
5. Connect the React frontend to the backend.
6. Verify loading, error, and CRUD behavior against real API responses.
7. Add validation and authentication using Spring Security and JWT.
8. Deploy the full-stack application.

## 9. Learning Outcome

Through this project, I practiced React component development, routing, state management, controlled forms, array operations, search and filtering, API request handling, and custom hooks.

The next stage is to build the backend using Spring Boot and MySQL and integrate it with the existing React frontend.

---

**Project:** Student Management System  
**Current stage:** React frontend completed; backend integration pending  
**Next learning stage:** Spring Boot and REST API development
