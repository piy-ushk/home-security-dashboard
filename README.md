# Home Security Dashboard

This project is an interactive web dashboard for an offline AI-powered home-intrusion system. It provides real-time monitoring and management of home security through various components and features.

## Project Structure

```
home-security-dashboard
├── public
│   └── index.html
├── src
│   ├── components
│   │   ├── layout
│   │   │   ├── Header.tsx
│   │   │   ├── Sidebar.tsx
│   │   │   └── Layout.tsx
│   │   ├── dashboard
│   │   │   ├── AlertCard.tsx
│   │   │   ├── CameraFeed.tsx
│   │   │   ├── StatusPanel.tsx
│   │   │   └── Timeline.tsx
│   │   └── shared
│   │       ├── Button.tsx
│   │       └── Card.tsx
│   ├── pages
│   │   ├── Dashboard.tsx
│   │   ├── Alerts.tsx
│   │   └── Settings.tsx
│   ├── types
│   │   └── index.ts
│   ├── utils
│   │   └── api.ts
│   ├── App.tsx
│   └── index.tsx
├── tailwind.config.js
├── package.json
├── tsconfig.json
└── README.md
```

## Setup Instructions

1. **Clone the repository:**
   ```bash
   git clone <repository-url>
   cd home-security-dashboard
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Run the application:**
   ```bash
   npm start
   ```

4. **Open your browser:**
   Navigate to `http://localhost:3000` to view the dashboard.

## Features

- **Real-time Alerts:** Monitor intrusion, animal, and misplaced-object alerts with color-coded notifications.
- **Camera Feed:** View live camera feeds and access full-resolution images with AI-generated descriptions.
- **System Health Monitoring:** Check the status of the system, including the last image capture time and sensor events.
- **User-Friendly Interface:** Navigate through a collapsible sidebar and a responsive layout designed with Tailwind CSS.

## Technologies Used

- React
- TypeScript
- Tailwind CSS
- Flask (for backend API, if applicable)
- OpenCV (for image processing, if applicable)

## Contributing

Contributions are welcome! Please open an issue or submit a pull request for any enhancements or bug fixes.

## License

This project is licensed under the MIT License. See the LICENSE file for more details.