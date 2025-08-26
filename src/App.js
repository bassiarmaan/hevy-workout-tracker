import React, { useState, useCallback } from 'react';
import Papa from 'papaparse';
import { Upload, TrendingUp, Activity } from 'lucide-react';
import WorkoutChart from './components/WorkoutChart';
import './App.css';

function App() {
  const [workoutData, setWorkoutData] = useState(null);
  const [selectedExercise, setSelectedExercise] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const processWorkoutData = useCallback((csvData) => {
    try {
      // Parse the CSV data
      const parsed = Papa.parse(csvData, { header: true });
      
      if (parsed.errors.length > 0) {
        throw new Error('Invalid CSV format');
      }

      const data = parsed.data.filter(row => 
        row.exercise_title && 
        row.start_time && 
        row.reps
      );

      // Process each row to extract date and convert weight to number
      const processedData = data.map(row => {
        // Parse the date from Hevy format: "25 Aug 2025, 16:42"
        const dateParts = row.start_time.split(',')[0].split(' ');
        const year = dateParts[2];
        const month = new Date(Date.parse(dateParts[1] + " 1, 2000")).getMonth();
        const day = dateParts[0];
        const date = new Date(year, month, day);

        return {
          ...row,
          date: date,
          weight_lbs: row.weight_lbs ? parseFloat(row.weight_lbs) : 0,
          reps: parseInt(row.reps),
          set_index: parseInt(row.set_index)
        };
      });

      // Get unique exercises
      const exercises = [...new Set(processedData.map(row => row.exercise_title))].sort();

      setWorkoutData({
        raw: processedData,
        exercises: exercises
      });

      setSuccess(`Successfully loaded ${processedData.length} workout sets with ${exercises.length} different exercises!`);
      setError('');
    } catch (err) {
      setError('Failed to process CSV file. Please make sure it\'s a valid Hevy export.');
      setSuccess('');
    }
  }, []);

  const handleFileUpload = useCallback((event) => {
    const file = event.target.files[0];
    if (!file) return;

    setLoading(true);
    setError('');
    setSuccess('');

    const reader = new FileReader();
    reader.onload = (e) => {
      processWorkoutData(e.target.result);
      setLoading(false);
    };
    reader.onerror = () => {
      setError('Failed to read file');
      setLoading(false);
    };
    reader.readAsText(file);
  }, [processWorkoutData]);

  const handleDragOver = useCallback((e) => {
    e.preventDefault();
    e.currentTarget.classList.add('dragover');
  }, []);

  const handleDragLeave = useCallback((e) => {
    e.preventDefault();
    e.currentTarget.classList.remove('dragover');
  }, []);

  const handleDrop = useCallback((e) => {
    e.preventDefault();
    e.currentTarget.classList.remove('dragover');
    
    const file = e.dataTransfer.files[0];
    if (file && file.type === 'text/csv') {
      setLoading(true);
      setError('');
      setSuccess('');

      const reader = new FileReader();
      reader.onload = (e) => {
        processWorkoutData(e.target.result);
        setLoading(false);
      };
      reader.onerror = () => {
        setError('Failed to read file');
        setLoading(false);
      };
      reader.readAsText(file);
    } else {
      setError('Please upload a valid CSV file');
    }
  }, [processWorkoutData]);

  const getExerciseProgress = useCallback((exerciseName) => {
    if (!workoutData || !exerciseName) return null;

    // Filter data for the selected exercise
    const exerciseData = workoutData.raw.filter(row => 
      row.exercise_title === exerciseName
    );

    // Group by date and find the heaviest weight for each date
    const progressByDate = {};
    
    exerciseData.forEach(row => {
      const dateKey = row.date.toISOString().split('T')[0];
      
      if (!progressByDate[dateKey]) {
        progressByDate[dateKey] = {
          date: row.date,
          weight_lbs: row.weight_lbs || 0,
          reps: row.reps,
          sets: []
        };
      } else if ((row.weight_lbs || 0) > progressByDate[dateKey].weight_lbs) {
        // Update heaviest weight and reps if this set is heavier
        progressByDate[dateKey].weight_lbs = row.weight_lbs || 0;
        progressByDate[dateKey].reps = row.reps;
      }
      
      // Add all sets for this date
      progressByDate[dateKey].sets.push({
        weight_lbs: row.weight_lbs || 0,
        reps: row.reps,
        set_index: row.set_index
      });
    });

    // Sort sets by set_index for each date
    Object.values(progressByDate).forEach(dateData => {
      dateData.sets.sort((a, b) => a.set_index - b.set_index);
    });

    // Convert to array and sort by date
    return Object.values(progressByDate).sort((a, b) => a.date - b.date);
  }, [workoutData]);

  return (
    <div className="App">
      <div className="container">
        <div className="header">
          <h1>💪 Hevy Workout Tracker</h1>
          <p>Upload your Hevy CSV export to visualize your fitness progress over time</p>
          <div className="attribution">made by Armaan Bassi</div>
        </div>

        {error && <div className="error">{error}</div>}
        {success && <div className="success">{success}</div>}

        {!workoutData ? (
          <div className="card">
            <h2>Upload Your Workout Data</h2>
            <p style={{ marginBottom: '20px', color: '#6c757d' }}>
              Export your workout data from Hevy as CSV and upload it here to start tracking your progress.
            </p>
            
            <div style={{ 
              background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)', 
              padding: '20px', 
              borderRadius: '12px', 
              marginBottom: '20px',
              color: 'white'
            }}>
              <h3 style={{ marginBottom: '12px', fontSize: '18px' }}>📋 How to Export Your Data:</h3>
              <ol style={{ margin: 0, paddingLeft: '20px', lineHeight: '1.6' }}>
                <li style={{ marginBottom: '8px' }}>
                  <strong>Open Hevy App</strong> or go to <a 
                    href="https://hevy.com/settings?export" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    style={{ color: '#FFD700', textDecoration: 'underline', fontWeight: '600' }}
                  >
                    https://hevy.com/settings?export
                  </a>
                </li>
                <li style={{ marginBottom: '8px' }}>
                  <strong>Export Data</strong> - Click "Export Data" to download your workout history as CSV
                </li>
                <li style={{ marginBottom: '8px' }}>
                  <strong>Upload Here</strong> - Drag and drop the CSV file below or click to browse
                </li>
              </ol>
            </div>
            
            <div 
              className="file-upload"
              onDragOver={handleDragOver}
              onDragLeave={handleDragLeave}
              onDrop={handleDrop}
              onClick={() => document.getElementById('file-input').click()}
            >
              <Upload size={48} color="#667eea" />
              <h3 style={{ margin: '16px 0 8px 0' }}>Drop your CSV file here</h3>
              <p style={{ color: '#6c757d', marginBottom: '16px' }}>or click to browse</p>
              <button className="btn">
                <Upload size={20} />
                Choose File
              </button>
            </div>
            
            <input
              id="file-input"
              type="file"
              accept=".csv"
              onChange={handleFileUpload}
              style={{ display: 'none' }}
            />
          </div>
        ) : (
          <>
            <div className="card">
              <h2>Select Exercise</h2>
              <select 
                className="select"
                value={selectedExercise}
                onChange={(e) => setSelectedExercise(e.target.value)}
              >
                <option value="">Choose an exercise...</option>
                {workoutData.exercises.map(exercise => (
                  <option key={exercise} value={exercise}>{exercise}</option>
                ))}
              </select>
            </div>

            {selectedExercise && (
              <div className="card">
                <h2>
                  <TrendingUp size={24} style={{ marginRight: '8px', verticalAlign: 'middle' }} />
                  Progress: {selectedExercise}
                </h2>
                <WorkoutChart 
                  data={getExerciseProgress(selectedExercise)}
                  exerciseName={selectedExercise}
                />
              </div>
            )}
          </>
        )}



        {loading && (
          <div className="loading">
            Processing your workout data...
          </div>
        )}
      </div>
    </div>
  );
}

export default App;
