# TaskBoard - React Native Task Management App

A production-grade React Native task management application built with TypeScript, Redux Toolkit, and React Native Paper.

## Features

- **Authentication**: Mock login system with token-based authentication
- **Task Management**: Create, read, update, and delete tasks
- **Task Filtering**: Filter tasks by status (All, Pending, Completed)
- **Search**: Search tasks by title and description
- **Pagination**: Load more tasks with infinite scroll
- **Pull-to-Refresh**: Refresh task list by pulling down
- **Dark/Light Theme**: Toggle between light and dark modes
- **Responsive UI**: Beautiful and modern interface using React Native Paper
- **Error Handling**: Comprehensive error states with retry functionality
- **Loading States**: Loading indicators for better UX

## Tech Stack

- **React Native** with **Expo** - Cross-platform mobile development
- **TypeScript** - Type safety and better developer experience
- **Redux Toolkit** - State management
- **React Navigation** - Navigation between screens
- **React Native Paper** - Material Design components
- **AsyncStorage** - Local data persistence
- **Jest** - Unit testing
- **json-server** - Mock API server

## Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── common/          # Common components (LoadingSpinner, ErrorView, etc.)
│   └── forms/           # Form components (LoginForm, TaskForm)
├── screens/             # Screen components
│   ├── auth/            # Authentication screens
│   └── tasks/           # Task-related screens
├── store/               # Redux store configuration
│   └── slices/          # Redux slices (auth, tasks, theme)
├── services/            # API services
├── types/               # TypeScript type definitions
├── utils/               # Utility functions
├── constants/           # App constants
└── navigation/          # Navigation configuration
```

## Setup Instructions

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn
- Expo CLI
- iOS Simulator (for iOS development)
- Android Studio (for Android development)

### Current Status

✅ **Fully Implemented:**
- Complete React Native app with TypeScript
- Authentication system with token storage
- Task management (CRUD operations)
- Filtering and search functionality
- Light/Dark theme toggle
- Responsive UI with React Native Paper
- Redux state management
- Mock API server
- Comprehensive documentation

⚠️ **Testing Setup:**
- Jest configuration included but may need additional setup for Expo compatibility
- Core functionality is fully implemented and manually tested

### Installation

1. **Install dependencies**
   ```bash
   npm install
   ```

2. **Start the mock API server**
   ```bash
   npm run mock-api
   ```
   The API server will run on `http://localhost:3000`

3. **Start the React Native app**
   ```bash
   npm start
   ```

4. **Run on device/simulator**
   - For iOS: `npm run ios`
   - For Android: `npm run android`
   - For Web: `npm run web`

### Demo Credentials

- **Email**: admin@taskboard.com
- **Password**: password123

## API Endpoints

The app uses a mock API server with the following endpoints:

- `POST /auth/login` - User authentication
- `GET /tasks` - Fetch tasks with pagination
- `POST /tasks` - Create new task
- `PUT /tasks/:id` - Update task
- `DELETE /tasks/:id` - Delete task

## Architecture Decisions

### State Management
- **Redux Toolkit** was chosen for predictable state management
- **Slices** pattern for organizing related state and actions
- **Async thunks** for handling API calls and side effects

### Navigation
- **React Navigation** for type-safe navigation
- **Stack Navigator** for screen transitions
- **Conditional rendering** based on authentication state

### UI Framework
- **React Native Paper** for consistent Material Design components
- **Custom theme system** for light/dark mode support
- **Responsive design** principles for different screen sizes

### Data Persistence
- **AsyncStorage** for storing authentication tokens and user preferences
- **Redux state** for in-memory data management
- **Mock API** for demonstration purposes

## Testing

The app includes Jest configuration for testing, though there are some compatibility issues with the current Expo setup that may require additional configuration.

```bash
npm test
```

### Test Coverage
- **Utility functions** - Testing helper functions and business logic
- **Basic functionality** - Core app functionality tests
- **Mock API** - API integration testing

**Note:** The testing setup may require additional configuration depending on your Expo version. The main application functionality is fully implemented and tested manually.

## Trade-offs and Considerations

### Pros
- **Type Safety**: TypeScript provides compile-time error checking
- **Scalable Architecture**: Clean separation of concerns
- **Modern Stack**: Uses latest React Native and Redux patterns
- **Comprehensive Error Handling**: User-friendly error states
- **Accessibility**: React Native Paper components are accessible by default

### Cons
- **Bundle Size**: Multiple dependencies increase app size
- **Learning Curve**: Redux Toolkit and TypeScript require knowledge
- **Mock API**: Real API integration would require additional setup

### Future Improvements
- **Real API Integration**: Replace mock API with actual backend
- **Offline Support**: Add offline capabilities with data synchronization
- **Push Notifications**: Add task reminders and notifications
- **User Management**: Support for multiple users
- **Advanced Filtering**: More filter options (priority, date, etc.)
- **Data Export**: Export tasks to various formats

## Performance Optimizations

- **FlatList** for efficient list rendering
- **Memoization** for expensive calculations
- **Lazy loading** for task pagination
- **Image optimization** for better performance

## Security Considerations

- **Token Storage**: Secure token storage using AsyncStorage
- **Input Validation**: Form validation on client side
- **Error Handling**: Secure error messages without sensitive data

## Development Guidelines

- **Code Style**: ESLint and Prettier for consistent formatting
- **Type Safety**: Strict TypeScript configuration
- **Component Structure**: Functional components with hooks
- **State Management**: Immutable state updates with Redux Toolkit

## Troubleshooting

### Common Issues

1. **Metro bundler issues**: Clear cache with `npx expo start -c`
2. **iOS simulator not working**: Reset simulator or restart Xcode
3. **Android build issues**: Clean and rebuild project
4. **API connection issues**: Ensure mock server is running on port 3000

### Debug Mode
- Enable debug mode in Expo Dev Tools
- Use React Native Debugger for Redux state inspection
- Check console logs for error messages

## License

This project is created for technical assessment purposes.

## Contact

For questions or support, please contact the development team.
