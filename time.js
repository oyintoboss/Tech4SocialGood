
/* JS comes here */
function runSpeechRecognition() {
  // get output div reference
  var output = document.getElementById("output");
  // get action element reference
  var action = document.getElementById("action");
  // get response element reference
  var response = document.getElementById("response");

  // new speech recognition object
  var SpeechRecognition = SpeechRecognition || webkitSpeechRecognition;
  var recognition = new SpeechRecognition();

  // This runs when the speech recognition service starts
  recognition.onstart = function () {
      action.innerHTML = "<small>listening, please speak...</small>";
  };

  recognition.onspeechend = function () {
      action.innerHTML = "<small>stopped listening, hope you are done...</small>";
      recognition.stop();
  }

  // This runs when the speech recognition service returns result
  recognition.onresult = function (event) {
      var transcript = event.results[0][0].transcript;
      var confidence = event.results[0][0].confidence;
      output.innerHTML = "<b>Text:</b> " + transcript + "<br/> <b>Confidence:</b> " + confidence * 100 + "%";
      output.classList.remove("hide");
      read(transcript)
  };

  // start recognition
  recognition.start();
  /* --------- JS Reads Out text -------- */
  function read(transcript) {
      var todayHours = "";
      var todayMinutes = "";
      // Create an object:
      var commands = {
          timecommand: 'time',
      };

      if (transcript.includes(commands.timecommand)) {
          var today = new Date();
          todayHours = today.getHours();
          var ampm = todayHours >= 12 ? 'pm' : 'am';
          todayMinutes = today.getMinutes();
          if (todayHours.toString().length == 1) todayHours = "0" + todayHours
          if (todayMinutes.toString().length == 1) todayMinutes = "0" + todayMinutes
          response.innerHTML = 'It is ' + todayHours + ":" + todayMinutes + " " + ampm + " right now";

      }
      else {
          response.innerHTML = 'Please say another valid word from the optional solutions relating to Climate Change or click the buttton below for another Climate Change Brick Game.';
      }
      
      var msg = response.innerHTML;
      let speech = new SpeechSynthesisUtterance();
      speech.lang = "en-US";

      speech.text = msg;
      speech.volume = 1;
      speech.rate = 1;
      speech.pitch = 25;
      window.speechSynthesis.speak(speech);

      response.classList.remove("hide");
      runSpeechRecognition();
  }
  /* --------- JS Reads Out text -------- */
}