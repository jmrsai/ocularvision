# Ocular Vision - AI-Powered Eye Health Application

## Overview

Ocular Vision is a comprehensive AI-powered eye health application that provides vision testing, diagnosis, and therapy through interactive games and advanced digital tools. The app provides:

- **AI-Powered Disease Detection**: Analyze eye photos for conditions like cataracts, glaucoma, and diabetic retinopathy
- **Advanced Digital Eye Testing**: Interactive tests for visual acuity (Snellen chart), color vision (Ishihara), contrast sensitivity, and Amsler grid
- **Pediatric Vision Gaming**: Engaging therapy games for children with amblyopia (Lazy Eye Labyrinth) and tracking issues (Eye Tracking Adventure)
- **Sports Vision Enhancement**: Reaction time drills and dynamic acuity tests for athletes
- **AI Chatbot Assistant**: Conversational interface for eye health queries and guidance
- **Medication Tracker**: Schedule and track eye medication dosages with reminders
- **Personalized Therapy Plans**: Customized vision therapy programs based on test results
- **Community Forum**: Connect with others and share eye health experiences
- **Progress Tracking**: User profiles with test history and progress visualization

The application uses React 19 with Vite for the frontend and Flask for the backend AI processing services.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Technology Stack**: React 19 with Vite as the build tool

**Key Design Decisions**:
- **React Router DOM**: Multi-page navigation for different game modules and screening sections
- **Framer Motion**: Smooth animations for gamified interactions and transitions, enhancing user engagement in health-focused games
- **Component-based UI**: Modular game components for vision tests, therapy exercises, and screening tools
- **Dark Mode Support**: CSS custom properties enable theme switching for reduced eye strain during extended use
- **Responsive Design**: Mobile-first approach critical for accessibility in health applications

**State Management**: Component-level state with React hooks (no global state management library currently implemented)

**Rationale**: The lightweight Vite + React setup provides fast development and optimal performance for interactive game experiences. Framer Motion was chosen over CSS animations for complex game mechanics and smooth transitions between screening modules.

### Backend Architecture

**Technology Stack**: Flask (Python) with REST API design

**Key Components**:
- **Health Check Endpoint** (`/api/health`): Service availability monitoring
- **Eye Analysis Endpoint** (`/api/analyze-eye`): Processes base64-encoded eye images for AI analysis
- **Chatbot Endpoint** (`/api/chatbot`): Conversational interface for eye health guidance (incomplete implementation)

**Image Processing Pipeline**:
- Base64 decoding for image transmission
- PIL (Pillow) for image manipulation
- NumPy for potential array operations
- OpenCV (headless) prepared for computer vision tasks

**CORS Configuration**: Enabled for cross-origin requests, allowing frontend-backend communication during development

**Rationale**: Flask provides a lightweight, flexible framework suitable for ML/AI integration. The REST API design allows for future mobile app development. Currently implements placeholder AI analysis; designed for future integration with actual computer vision models for eye condition detection.

**Trade-offs**:
- Pros: Simple deployment, easy Python ML library integration, minimal overhead
- Cons: Limited scalability compared to async frameworks (FastAPI), no database persistence yet
- Alternative considered: FastAPI (rejected for simplicity at current stage)

### Data Storage

**Current State**: No persistent database implemented

**Planned Architecture**:
- User profiles with progress tracking
- Game scores and achievements
- Vision test results history
- Therapy session logs

**Expected Solution**: Client-side storage (localStorage) for MVP, with migration path to backend database (likely PostgreSQL or MongoDB) for multi-device sync and data analytics

**Rationale**: Deferred database implementation allows rapid prototyping of game mechanics. LocalStorage sufficient for single-device testing of gamification features.

### Authentication & Authorization

**Current State**: No authentication system implemented

**Planned Features**:
- User registration and login
- Profile management
- Secure health data handling (HIPAA considerations for medical data)

**Expected Implementation**: JWT-based authentication with secure token storage, given the sensitive nature of health information

### Design Patterns

**Frontend Patterns**:
- Component composition for reusable game modules
- Custom hooks for game logic separation
- CSS modules/custom properties for theming

**Backend Patterns**:
- RESTful API design
- Error handling with try-except blocks
- JSON response standardization

## External Dependencies

### Frontend Libraries

**Core Framework**:
- `react` (19.1.1) & `react-dom`: UI framework
- `vite` (7.1.7): Build tool and dev server

**Routing & Navigation**:
- `react-router-dom` (7.9.3): Multi-page navigation for game modules

**UI & Animation**:
- `framer-motion` (12.23.22): Game animations and transitions
- `react-icons` (5.5.0): Icon library for UI elements

**Data Visualization**:
- `recharts` (3.2.1): Progress tracking charts and analytics visualization

**HTTP Client**:
- `axios` (1.12.2): API communication with Flask backend

**Utilities**:
- `date-fns` (4.1.0): Date formatting for progress tracking

### Backend Libraries

**Web Framework**:
- `flask` (3.0.0): Core web framework
- `flask-cors` (4.0.0): Cross-origin resource sharing
- `werkzeug` (3.0.1): WSGI utilities (Flask dependency)

**Image Processing & AI**:
- `pillow` (10.1.0): Image manipulation and decoding
- `numpy` (1.26.2): Numerical operations for image arrays
- `opencv-python-headless` (4.8.1.78): Computer vision capabilities (prepared for future AI model integration)

**Rationale for OpenCV**: Headless version chosen for server deployment without GUI dependencies, essential for cloud hosting of vision analysis features

### Development Tools

- `eslint`: Code quality enforcement
- `@vitejs/plugin-react`: Vite-React integration
- ESLint plugins for React hooks and refresh

### Third-Party Services

**Currently Integrated**: None

**Planned Integrations**:
- **AI/ML Model Service**: For actual eye condition detection (placeholder currently returns mock data)
- **Cloud Storage**: For user-uploaded eye images
- **Analytics Service**: For tracking game engagement and therapy effectiveness
- **Notification Service**: For reminder alerts (blink breaks, exercise schedules)

### API Endpoints

**Backend API Structure**:
- `GET /api/health`: Health check
- `POST /api/analyze-eye`: Eye image analysis (accepts base64 images)
- `POST /api/chatbot`: Conversational AI (incomplete)

**Server Configuration**:
- Frontend dev server: Port 5000 (configured in vite.config.js)
- Backend API: Default Flask port (5000, potential conflict requires resolution)
- CORS: Fully enabled for development