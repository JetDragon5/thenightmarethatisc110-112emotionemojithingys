// dont use this one https://teachablemachine.withgoogle.com/models/wKvnQSofe/
// use thisone https://teachablemachine.withgoogle.com/models/RfWBYeCdr/model.json
// taechers machine link https://teachablemachine.withgoogle.com/models/5mxzZHkpx/model.json/

prediction_1 = ""
prediction_2 = ""

Webcam.set({
    width:350,
    height:300,
    image_format : 'png',
    png_quality:90
  });

camera = document.getElementById("camera");

Webcam.attach('#camera');

      
function takeSnapshot()
{
    Webcam.snap(function(data_uri) {
        document.getElementById("result").innerHTML = '<img id="capturedImage" src="'+data_uri+'"/>';
    });
}

  console.log('ml5 version:', ml5.version);
  
classifier = ml5.imageClassifier('https://teachablemachine.withgoogle.com/models/5mxzZHkpx/model.json',modelLoaded);

  function modelLoaded() {
    console.log('Model Loaded!');
  }
  
function speak(){
  var synth = window.speechSynthesis;
  speak_data_1 = "The first prediction is " + prediction_1;
  speak_data_2 = "And the second prediction is " + prediction_2;
  var utterThis = new SpeechSynthesisUtterance(speak_data_1 + speak_data_2);
  synth.speak(utterThis);
}


  function check()
  {
    var img = document.getElementById('capturedImage');
    classifier.classify(img, gotResult);
  }


function gotResult(error, results) {
  if (error) {
    console.error(error);
  } else {
    console.log(results);
    document.getElementById("emotionName1").innerHTML = results[0].label;
    document.getElementById("emotionName2").innerHTML = results[1].label;
    prediction_1 = results[0].label;
    prediction_2 = results[1].label;
    speak();
    if(results[0].label == "Happy"){
            document.getElementById("emojiSymbol1").innerHTML = "&#x1F642;"
        } else  if(results[0].label == "Happy+"){
            document.getElementById("emojiSymbol1").innerHTML = "&#x1F604;"
        } else  if(results[0].label == "Sad"){
            document.getElementById("emojiSymbol1").innerHTML = "&#x1F641;"
        } else  if(results[0].label == "Sad+"){
            document.getElementById("emojiSymbol1").innerHTML = "&#x1F62D;"
        } else  if(results[0].label == "Angry"){
            document.getElementById("emojiSymbol1").innerHTML = "&#x1F620;"
        } else  if(results[0].label == "Angry+"){
            document.getElementById("emojiSymbol1").innerHTML = "🤬"
        } else  if(results[0].label == "Suprised"){
            document.getElementById("emojiSymbol1").innerHTML = "&#x1F62E;"
        } else  if(results[0].label == "Scared"){
            document.getElementById("emojiSymbol1").innerHTML = "&#x1F628;"
        }


        if(results[1].label == "Happy"){
            document.getElementById("emojiSymbol2").innerHTML = "&#x1F642;"
        } else  if(results[1].label == "Happy+"){
            document.getElementById("emojiSymbol2").innerHTML = "&#x1F604;"
        } else  if(results[1].label == "Sad"){
            document.getElementById("emojiSymbol2").innerHTML = "&#x1F641;"
        } else  if(results[1].label == "Sad+"){
            document.getElementById("emojiSymbol2").innerHTML = "&#x1F62D;"
        } else  if(results[1].label == "Angry"){
            document.getElementById("emojiSymbol2").innerHTML = "&#x1F620;"
        } else  if(results[1].label == "Angry+"){
            document.getElementById("emojiSymbol2").innerHTML = "🤬"
        } else  if(results[1].label == "Suprised"){
            document.getElementById("emojiSymbol2").innerHTML = "&#x1F62E;"
        } else  if(results[1].label == "Scared"){
            document.getElementById("emojiSymbol2").innerHTML = "&#x1F628;"
        }
  }
}

