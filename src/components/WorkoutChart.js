import React, { useMemo } from 'react';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler
} from 'chart.js';
import { Line, Bar } from 'react-chartjs-2';

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler
);

const WorkoutChart = ({ data, exerciseName }) => {
  const chartData = useMemo(() => {
    if (!data || data.length === 0) return null;

    const labels = data.map(item => 
      item.date.toLocaleDateString('en-US', { 
        month: 'short', 
        day: 'numeric',
        year: 'numeric'
      })
    );

    const weights = data.map(item => item.weight_lbs || 0);
    const reps = data.map(item => item.reps);

    return {
      labels,
      datasets: [
        {
          label: 'Heaviest Weight (lbs)',
          data: weights,
          borderColor: '#FF6B6B',
          backgroundColor: 'rgba(255, 107, 107, 0.1)',
          borderWidth: 3,
          pointBackgroundColor: '#FF6B6B',
          pointBorderColor: '#ffffff',
          pointBorderWidth: 2,
          pointRadius: 6,
          pointHoverRadius: 8,
          pointHoverBackgroundColor: '#FF5252',
          pointHoverBorderColor: '#ffffff',
          pointHoverBorderWidth: 3,
          fill: true,
          tension: 0.4,
          yAxisID: 'y',
        },
        {
          label: 'Reps',
          data: reps,
          borderColor: '#4ECDC4',
          backgroundColor: 'rgba(78, 205, 196, 0.1)',
          borderWidth: 2,
          pointBackgroundColor: '#4ECDC4',
          pointBorderColor: '#ffffff',
          pointBorderWidth: 2,
          pointRadius: 4,
          pointHoverRadius: 6,
          pointHoverBackgroundColor: '#26A69A',
          pointHoverBorderColor: '#ffffff',
          pointHoverBorderWidth: 2,
          fill: false,
          tension: 0.2,
          yAxisID: 'y1',
        }
      ]
    };
  }, [data]);

  const options = useMemo(() => ({
    responsive: true,
    maintainAspectRatio: false,
    interaction: {
      mode: 'index',
      intersect: false,
    },
    plugins: {
              legend: {
          position: 'top',
          labels: {
            usePointStyle: true,
            padding: 20,
            font: {
              size: 14,
              weight: '600'
            }
          }
        },
              title: {
          display: true,
          text: `${exerciseName} Progress Over Time`,
          font: {
            size: 18,
            weight: '700'
          },
          color: '#2C3E50',
          padding: {
            top: 10,
            bottom: 20
          }
        },
              tooltip: {
          backgroundColor: 'rgba(44, 62, 80, 0.95)',
          titleColor: '#ffffff',
          bodyColor: '#ffffff',
          borderColor: '#FF6B6B',
          borderWidth: 2,
          cornerRadius: 12,
          displayColors: false,
          padding: 16,
          titleFont: {
            size: 14,
            weight: '600'
          },
          bodyFont: {
            size: 13
          },
        callbacks: {
          title: function(context) {
            return context[0].label;
          },
          label: function(context) {
            const dataIndex = context.dataIndex;
            const dataPoint = data[dataIndex];
            
            if (context.datasetIndex === 0) {
              // Weight dataset
              let tooltipText = dataPoint.weight_lbs > 0 ? `Heaviest: ${dataPoint.weight_lbs} lbs` : 'Bodyweight exercise';
              
              // Add all sets for this date in a vertical format
              if (dataPoint.sets && dataPoint.sets.length > 0) {
                tooltipText += '\n\nAll sets:';
                dataPoint.sets.forEach((set, index) => {
                  if (set.weight_lbs > 0) {
                    tooltipText += `\n  Set ${set.set_index + 1}: ${set.weight_lbs} lbs × ${set.reps} reps`;
                  } else {
                    tooltipText += `\n  Set ${set.set_index + 1}: ${set.reps} reps (bodyweight)`;
                  }
                });
              }
              
              return tooltipText;
            } else {
              // Reps dataset
              return `Reps: ${dataPoint.reps}`;
            }
          }
        }
      }
    },
            scales: {
          x: {
            display: true,
            title: {
              display: true,
              text: 'Date',
              font: {
                size: 14,
                weight: '600'
              },
              color: '#2C3E50'
            },
            grid: {
              color: 'rgba(44, 62, 80, 0.1)',
              drawBorder: false
            },
            ticks: {
              font: {
                size: 12
              },
              color: '#34495E'
            }
          },
          y: {
            type: 'linear',
            display: true,
            position: 'left',
            title: {
              display: true,
              text: 'Weight (lbs)',
              font: {
                size: 14,
                weight: '600'
              },
              color: '#2C3E50'
            },
            grid: {
              color: 'rgba(44, 62, 80, 0.1)',
              drawBorder: false
            },
            ticks: {
              font: {
                size: 12
              },
              color: '#34495E'
            }
          },
          y1: {
            type: 'linear',
            display: true,
            position: 'right',
            title: {
              display: true,
              text: 'Reps',
              font: {
                size: 14,
                weight: '600'
              },
              color: '#2C3E50'
            },
            grid: {
              drawOnChartArea: false,
            },
            ticks: {
              stepSize: 1,
              font: {
                size: 12
              },
              color: '#34495E'
            }
          }
        }
  }), [data, exerciseName]);

  if (!chartData) {
    return (
      <div className="loading">
        No data available for this exercise
      </div>
    );
  }

  return (
    <div className="chart-container">
      <Line data={chartData} options={options} />
      
      {data && data.length > 0 && (
        <>
          <div style={{ marginTop: '20px', padding: '20px', background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)', borderRadius: '12px', color: 'white' }}>
            <h4 style={{ marginBottom: '16px', fontSize: '18px' }}>📊 Progress Summary</h4>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '20px' }}>
              <div style={{ textAlign: 'center', padding: '12px', background: 'rgba(255, 255, 255, 0.1)', borderRadius: '8px' }}>
                <div style={{ fontSize: '24px', fontWeight: 'bold', marginBottom: '4px' }}>{data.length}</div>
                <div style={{ fontSize: '14px', opacity: 0.9 }}>Total Workouts</div>
              </div>
              <div style={{ textAlign: 'center', padding: '12px', background: 'rgba(255, 255, 255, 0.1)', borderRadius: '8px' }}>
                <div style={{ fontSize: '24px', fontWeight: 'bold', marginBottom: '4px' }}>
                  {data[0].weight_lbs > 0 ? `${data[0].weight_lbs} lbs` : 'Bodyweight'}
                </div>
                <div style={{ fontSize: '14px', opacity: 0.9 }}>Starting Weight</div>
              </div>
              <div style={{ textAlign: 'center', padding: '12px', background: 'rgba(255, 255, 255, 0.1)', borderRadius: '8px' }}>
                <div style={{ fontSize: '24px', fontWeight: 'bold', marginBottom: '4px' }}>
                  {data[data.length - 1].weight_lbs > 0 ? `${data[data.length - 1].weight_lbs} lbs` : 'Bodyweight'}
                </div>
                <div style={{ fontSize: '14px', opacity: 0.9 }}>Current Weight</div>
              </div>
              <div style={{ textAlign: 'center', padding: '12px', background: 'rgba(255, 255, 255, 0.1)', borderRadius: '8px' }}>
                <div style={{ fontSize: '24px', fontWeight: 'bold', marginBottom: '4px', color: data[data.length - 1].weight_lbs - data[0].weight_lbs > 0 ? '#4ECDC4' : '#FF6B6B' }}>
                  {data[0].weight_lbs === 0 && data[data.length - 1].weight_lbs === 0 ? 'Bodyweight' : 
                   data[data.length - 1].weight_lbs - data[0].weight_lbs > 0 ? `+${data[data.length - 1].weight_lbs - data[0].weight_lbs} lbs` : 
                   `${data[data.length - 1].weight_lbs - data[0].weight_lbs} lbs`}
                </div>
                <div style={{ fontSize: '14px', opacity: 0.9 }}>Total Progress</div>
              </div>
            </div>
          </div>

          {/* Detailed Workout Breakdown */}
          <div style={{ marginTop: '20px', padding: '20px', background: '#f8f9fa', borderRadius: '12px' }}>
            <h4 style={{ marginBottom: '16px', color: '#2C3E50', fontSize: '18px' }}>🏋️ Workout Breakdown</h4>
            <div style={{ maxHeight: '400px', overflowY: 'auto' }}>
              {data.map((workout, index) => (
                <div key={index} style={{ 
                  marginBottom: '16px', 
                  padding: '16px', 
                  background: 'white', 
                  borderRadius: '8px', 
                  border: '1px solid #e9ecef',
                  boxShadow: '0 2px 4px rgba(0,0,0,0.05)'
                }}>
                  <div style={{ 
                    display: 'flex', 
                    justifyContent: 'space-between', 
                    alignItems: 'center', 
                    marginBottom: '12px',

                  }}>
                    <div style={{ fontWeight: '600', color: '#2C3E50' }}>
                      {workout.date.toLocaleDateString('en-US', { 
                        weekday: 'long', 
                        year: 'numeric', 
                        month: 'long', 
                        day: 'numeric' 
                      })}
                    </div>
                                         <div style={{ 
                       background: '#FF6B6B', 
                       color: 'white', 
                       padding: '4px 12px', 
                       borderRadius: '20px', 
                       fontSize: '14px',
                       fontWeight: '600'
                     }}>
                       {workout.weight_lbs > 0 ? `Heaviest: ${workout.weight_lbs} lbs × ${workout.reps} reps` : `Heaviest: ${workout.reps} reps (bodyweight)`}
                     </div>
                  </div>
                  
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(120px, 1fr))', gap: '8px' }}>
                                         {workout.sets.map((set, setIndex) => (
                       <div key={setIndex} style={{ 
                         padding: '8px 12px', 
                         background: set.weight_lbs === workout.weight_lbs ? '#FF6B6B' : '#4ECDC4',
                         color: 'white',
                         borderRadius: '6px',
                         textAlign: 'center',
                         fontSize: '14px',
                         fontWeight: '500'
                       }}>
                         {set.weight_lbs > 0 ? 
                           `Set ${set.set_index + 1}: ${set.weight_lbs} lbs × ${set.reps}` :
                           `Set ${set.set_index + 1}: ${set.reps} reps (bodyweight)`
                         }
                       </div>
                     ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </>
      )}
    </div>
  );
};

export default WorkoutChart;
