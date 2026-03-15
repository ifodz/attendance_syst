import React from 'react';
import { Doughnut } from 'react-chartjs-2';

function Statistics() {
  const data = {
    labels: ['حاضر', 'متأخر', 'غائب'],
    datasets: [{
      data: [10, 2, 3],
      backgroundColor: ['green', 'orange', 'red']
    }]
  };

  return (
    <div className="container mt-5">
      <h2>إحصائيات الحضور</h2>
      <Doughnut data={data} />
    </div>
  );
}

export default Statistics;