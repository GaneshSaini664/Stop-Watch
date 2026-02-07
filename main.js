let [seconds, minutes, hours] = [0, 0, 0];
    let display = document.getElementsByClassName("display")[0];
    let timer = null;

    function updateDisplay() {
      let h = hours < 10 ? "0" + hours : hours;
      let m = minutes < 10 ? "0" + minutes : minutes;
      let s = seconds < 10 ? "0" + seconds : seconds;
      display.innerHTML = `${h}:${m}:${s}`;
    }

    function runStopwatch() {
      seconds++;
      if (seconds == 60) {
        seconds = 0;
        minutes++;
        if (minutes == 60) {
          minutes = 0;
          hours++;
        }
      }
      updateDisplay();
    }

    function start() {
      if (timer !== null) {
        clearInterval(timer);
      }
      timer = setInterval(runStopwatch, 1000);
    }

    function stop() {
      clearInterval(timer);
    }

    function refresh() {
      clearInterval(timer);
      [seconds, minutes, hours] = [0, 0, 0];
      updateDisplay();
    }

    // Initialize display
    updateDisplay();