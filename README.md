# 💪 Hevy Workout Tracker

A beautiful React webapp that allows you to upload your Hevy workout CSV export and visualize your fitness progress over time. Track your heaviest weights, see your progress trends, and analyze all your sets for each workout session.

## ✨ Features

- **📁 Easy CSV Upload**: Drag and drop or click to upload your Hevy CSV export
- **📊 Interactive Charts**: Beautiful line charts showing weight progress over time
- **🎯 Exercise Selection**: Choose from all exercises in your workout history
- **📈 Progress Tracking**: See your heaviest weight for each exercise by date
- **🔍 Detailed Tooltips**: Hover over data points to see all sets for that workout
- **📱 Responsive Design**: Works perfectly on desktop and mobile devices
- **🎨 Modern UI**: Beautiful gradient design with smooth animations

## 🚀 Getting Started

### Prerequisites

- Node.js (version 14 or higher)
- npm or yarn

### Installation

1. **Clone or download this repository**
   ```bash
   git clone <repository-url>
   cd hevy-workout-tracker
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm start
   ```

4. **Open your browser**
   Navigate to `http://localhost:3000`

## 📋 How to Use

### 1. Export Your Data from Hevy

1. Open the Hevy app
2. Go to Settings → Export Data
3. Export your workout data as CSV
4. Download the CSV file to your computer

### 2. Upload to the App

1. Open the Hevy Workout Tracker in your browser
2. Drag and drop your CSV file onto the upload area, or click to browse
3. Wait for the data to process

### 3. Select an Exercise

1. Choose an exercise from the dropdown menu
2. View your progress chart with weight on the left axis and reps on the right axis
3. Hover over data points to see all sets for that workout session

### 4. Analyze Your Progress

- **Blue line**: Your heaviest weight for each workout
- **Purple line**: Number of reps for your heaviest set
- **Summary stats**: Total workouts, starting weight, current weight, and overall progress

## 🛠️ Technology Stack

- **React 18**: Modern React with hooks
- **Chart.js**: Interactive charts and visualizations
- **Papa Parse**: Fast CSV parsing
- **Lucide React**: Beautiful icons
- **CSS3**: Modern styling with gradients and animations

## 📁 Project Structure

```
src/
├── components/
│   └── WorkoutChart.js    # Chart component with tooltips
├── App.js                 # Main application component
├── App.css               # App-specific styles
├── index.js              # React entry point
└── index.css             # Global styles
```

## 🎯 Key Features Explained

### Data Processing
- Parses Hevy CSV format automatically
- Extracts dates, weights, and reps
- Groups data by exercise and date
- Finds the heaviest weight for each workout session

### Interactive Charts
- **Dual Y-axis**: Weight (left) and reps (right)
- **Hover tooltips**: Shows all sets for each data point
- **Responsive design**: Adapts to screen size
- **Smooth animations**: Enhanced user experience

### Data Visualization
- **Progress tracking**: See your strength gains over time
- **Set details**: View all sets performed on each date
- **Summary statistics**: Quick overview of your progress

## 🔧 Customization

### Styling
The app uses CSS custom properties and can be easily customized by modifying:
- `src/index.css` for global styles
- `src/App.css` for component-specific styles

### Chart Configuration
Chart options can be modified in `src/components/WorkoutChart.js`:
- Colors and themes
- Chart dimensions
- Tooltip content
- Axis configurations

## 📱 Browser Support

- Chrome (recommended)
- Firefox
- Safari
- Edge

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 🙏 Acknowledgments

- **Hevy**: For providing the workout tracking platform
- **Chart.js**: For the excellent charting library
- **React Community**: For the amazing ecosystem

---

**Happy lifting! 💪**

*Track your progress, celebrate your gains, and keep pushing your limits.*
