# Day 7 - API Directory App

## Description

A searchable React user directory that loads people and their company details from the JSONPlaceholder API.

## Features

- Fetches users from `https://jsonplaceholder.typicode.com/users` when the app loads.
- Shows loading, request error, and empty search-result states.
- Filters the fetched users by name as you type.
- Displays each person's name, email, and company.
- Uses separate `SearchBar`, `UserList`, and `UserCard` components.
- Responsive layout with a clear, accessible search interface.
- Keeps user cards still when hovered, without animation.

## Run locally

```bash
npm install
npm run dev
```

## Reflection

1. **Why is data fetching considered a side effect?**  
   It communicates with a system outside React and can cause changes beyond rendering. It should run after rendering, so `useEffect` is an appropriate place for it.

2. **Why do we need a loading state?**  
   A network request takes time. Loading feedback lets people know the app is working instead of leaving them with a blank screen.

3. **Why do we need an error state?**  
   Requests can fail because of network problems or server responses. An error state explains what happened instead of silently showing an empty directory.

4. **Why is filtering usually not done with `useEffect`?**  
   Filtered users can be calculated directly from the users and search term during render. Storing that derived value in state adds synchronization work and can make the UI stale.

5. **What was the hardest part of this project?**  
   Making the asynchronous request states feel intentional while keeping search results derived from the current input and fetched users.
