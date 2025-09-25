function updateData() {
        fetch('/data')
          .then(response => {
            if (!response.ok) {
              throw new Error('Network response was not ok');
            }
            return response.json();
          })
          .then(data => {
            console.log('Data received:', data);
            
            // Update sensor values
            document.getElementById('temp').textContent = data.temperature || 0;
            document.getElementById('humi').textContent = data.humidity || 0;
            document.getElementById('moisture').textContent = data.moisture || 0;
            document.getElementById('light').textContent = data.light || 0;
            document.getElementById('gas').textContent = data.gas || 0;
            
            // Update DHT status
            const dhtStatus = document.getElementById('dhtStatus');
            if (data.temperature === null || data.humidity === null) {
              dhtStatus.textContent = '❌ Lỗi cảm biến';
              dhtStatus.className = 'warning';
            } else {
              dhtStatus.textContent = '✅ Hoạt động tốt';
              dhtStatus.className = 'normal';
            }
            
            // Update gas alert
            const gasAlert = document.getElementById('gasAlert');
            if (data.gas > data.gasThreshold) {
              gasAlert.textContent = '🚨 PHÁT HIỆN KHÍ GAS!';
              gasAlert.className = 'warning';
            } else {
              gasAlert.textContent = '✅ Bình thường';
              gasAlert.className = 'normal';
            }
            
            // Update button states
            updateButtonStates();
          })
          .catch(error => {
            console.error('Error fetching data:', error);
            document.getElementById('dhtStatus').textContent = '❌ Lỗi kết nối';
          });
      }

      function updateButtonStates() {
        // This function will be expanded when we add state tracking
      };

      function toggleWaterMode() {
        fetch('/control?param=waterMode')
          .then(response => {
            if (response.ok) {
              updateData();
            }
          });
      }

      function togglePump() {
        fetch('/control?param=pump')
          .then(response => {
            if (response.ok) {
              updateData();
            }
          });
      }

      function toggleLightMode() {
        fetch('/control?param=lightMode')
          .then(response => {
            if (response.ok) {
              updateData();
            }
          });
      }

      function toggleLight() {
        fetch('/control?param=light')
          .then(response => {
            if (response.ok) {
              updateData();
            }
          });
      }

      function toggleBuzzer() {
        fetch('/control?param=buzzer')
          .then(response => {
            if (response.ok) {
              updateData();
            }
          });
      }

      function updateLightThreshold(value) {
        fetch('/control?param=lightThreshold&value=' + value);
        document.getElementById('lightThresh').textContent = value;
      }

      function updateMoistureThreshold(value) {
        fetch('/control?param=moistureThreshold&value=' + value);
        document.getElementById('moistThresh').textContent = value;
      }

      function updateGasThreshold(value) {
        fetch('/control?param=gasThreshold&value=' + value);
        document.getElementById('gasThresh').textContent = value;
      }

      // Update data every 2 seconds
      setInterval(updateData, 2000);
      
      // Initial data load
      updateData();
