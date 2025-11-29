# Contributing to FoodShare Platform

Thank you for your interest in contributing to FoodShare! This document provides guidelines and information for contributors.

## 🤝 How to Contribute

### Reporting Issues
- Use the GitHub issue tracker to report bugs
- Provide detailed information about the issue
- Include steps to reproduce the problem
- Add screenshots if applicable

### Suggesting Features
- Open an issue with the "feature request" label
- Describe the feature and its benefits
- Explain how it aligns with our mission of reducing food waste

### Code Contributions

1. **Fork the Repository**
   ```bash
   git clone https://github.com/yourusername/foodshare-platform.git
   cd foodshare-platform
   ```

2. **Create a Feature Branch**
   ```bash
   git checkout -b feature/your-feature-name
   ```

3. **Make Your Changes**
   - Follow the existing code style
   - Add comments for complex logic
   - Update documentation if needed

4. **Test Your Changes**
   ```bash
   npm run dev
   npm run build
   ```

5. **Commit Your Changes**
   ```bash
   git add .
   git commit -m "Add: your descriptive commit message"
   ```

6. **Push and Create Pull Request**
   ```bash
   git push origin feature/your-feature-name
   ```

## 📋 Development Guidelines

### Code Style
- Use TypeScript for type safety
- Follow React best practices
- Use Tailwind CSS for styling
- Keep components small and focused
- Use meaningful variable and function names

### Component Structure
```typescript
// Component imports
import React from 'react';
import { ComponentProps } from './types';

// Component definition
const ComponentName: React.FC<ComponentProps> = ({ prop1, prop2 }) => {
  // Component logic
  
  return (
    // JSX
  );
};

export default ComponentName;
```

### Commit Message Format
- **Add**: New features
- **Fix**: Bug fixes
- **Update**: Changes to existing features
- **Remove**: Deleted features
- **Docs**: Documentation changes

### Testing
- Test all user flows before submitting
- Verify responsive design on different screen sizes
- Check accessibility features
- Test with demo accounts

## 🎯 Areas for Contribution

### High Priority
- Mobile app development
- Real-time notifications
- Advanced analytics dashboard
- Payment gateway integration
- Multi-language support

### Medium Priority
- Enhanced search and filtering
- Bulk operations for NGOs
- Email notification system
- Data export features
- Performance optimizations

### Low Priority
- UI/UX improvements
- Additional themes
- Social media integration
- Gamification features

## 🌱 Getting Started

### Prerequisites
- Node.js 16+ and npm
- Basic knowledge of React and TypeScript
- Understanding of Tailwind CSS
- Familiarity with Git

### Local Development Setup
1. Clone the repository
2. Install dependencies: `npm install`
3. Start development server: `npm run dev`
4. Open http://localhost:5173

### Demo Data
The application includes demo data for testing:
- Restaurant account: restaurant@demo.com / restaurant123
- NGO account: ngo@demo.com / ngo123
- Admin account: admin@foodwaste.com / admin123

## 📞 Questions?

- Open an issue for technical questions
- Email us at contact@foodshare.org for general inquiries
- Join our community discussions

## 📄 License

By contributing to FoodShare, you agree that your contributions will be licensed under the MIT License.

---

**Thank you for helping us reduce food waste and fight hunger! 🌍**