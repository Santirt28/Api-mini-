# Day 7 - API Directory App

## Description

A searchable React user directory that loads people and their company details from the JSONPlaceholder API.

## Features

- Fetches users from the JSONPlaceholder API.
- Searches users by name as you type.
- Displays each user in a card with their name, email, and company.


## Run locally

npm install
npm run dev

## Reflection

1. **Why is data fetching considered a side effect?**  
   Because it communicates with a system outside React, so it is not in the React rendering process.
2. **Why do we need a loading state?**  
   A network request takes time. Loading feedback lets people know the app is working instead of leaving them with a blank screen.

3. **Why do we need an error state?**  
   Requests can fail because of network problems or server responses. An error state explains what happened to the user.

4. **Why is filtering usually not done with `useEffect`?**  
   Filtered users can be calculated directly from the users and search term during render.and it does not need their own state.

5. **What was the hardest part of this project?**  
   The hardest part was connecting the asynchronous API request to the app’s states. I had to handle the response, show loading feedback, and display an error if the request failed.
