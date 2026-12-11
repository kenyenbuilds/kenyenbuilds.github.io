var img;
var colorPicker;
var slider;
var numberInput;
var teamInput;
var originalCanvas;
var x;
var y; 
var filename;
var initials ='ka'; // your initials
var choice = 'k'; // starting choice, so it is not empty
var screenbg = 250; // off white background
var lastscreenshot=61; // last screenshot never taken

function preload() {
// preload() runs once, it may make you wait
//  img = loadImage('cat.jpg');  // cat.jpg needs to be next to this .js file
// you can link to an image on your github account
  img = loadImage('https://kenyenbuilds.github.io/jersey.png');
}

function setup() {
createCanvas(600, 600);  // canvas size
image(img, 0, 0, width, height);


originalCanvas = get()



colorPicker = createColorPicker("#ed225d");
colorPicker.position(125, 610);

  slider = createSlider(1, 100, 20, 1);
  slider.position(280, 620);
  
  numberInput = createInput("1");
numberInput.position(450, 610);
numberInput.size(50);
numberInput.attribute("maxlength", "4");

teamInput = createInput("TEAM");
teamInput.position(520, 610);
teamInput.size(60);
teamInput.attribute("maxlength", "6");
}

function draw() {
  if (keyIsPressed) {
    choice = key; // set choice to the key that was pressed
    clear_print(); // check to see if it is clear screen or save image
  }
  if (mouseIsPressed){
    newkeyChoice(choice);  // if the mouse is pressed call newkeyChoice
  }
}

function newkeyChoice(toolChoice) { //toolchoice is the key that was pressed
  // the key mapping if statements that you can change to do anything you want.
  // just make sure each key option has the a stroke or fill and then what type of 
  // graphic function

 if (toolChoice == "k" || toolChoice == "K") {
    stroke(colorPicker.color());
    strokeWeight(slider.value());
    line(mouseX, mouseY, pmouseX, pmouseY);
   
  
  } else if (toolChoice == 's' || toolChoice == 'S') {
    // Tool S: horizontal jersey stripe 
    noStroke();
    fill(colorPicker.color());
    
    var stripeWidth = slider.value() * 3;
    var stripeHeight = slider.value();
    
    
  rect(
    mouseX - stripeWidth / 2,
    mouseY - stripeHeight / 2,
    stripeWidth,
    stripeHeight
    );
  } else if (toolChoice == "n" || toolChoice == "N") {
    // Tool N: jersey number 
    textAlign (CENTER, CENTER);
    textSize(slider.value() * 2);
    
     
    stroke(0);
    strokeWeight(3);
    fill(colorPicker.color());
    
    
    text(numberInput.value(), mouseX, mouseY);
    stroke('black')
  } else if (toolChoice == 'l' || toolChoice == "L") {
    // Tool L: team logo badge
    var logoSize = slider.value() * 3;

    // Outer black border
    stroke(0);
    strokeWeight (5);
    fill(255);
    ellipse(mouseX, mouseY, logoSize, logoSize);
    
    // Colored center 
    noStroke();
    fill(colorPicker.color());
    ellipse(
    mouseX,
    mouseY,
    logoSize * 0.75,
    logoSize * 0.75
  );
    
    // Star symbol in the center 
    fill(255);
    textAlign(CENTER, CENTER);
    textSize(logoSize * 0.4);
    text("*", mouseX, mouseY);
  } else if (toolChoice == '5') { // this tool calls a function
    stroke(0, 0, 255);
    testbox(20, 20, 200);
    testbox(200, 20, 20);
    
 // make testbox do something!
 //   line(mouseX, mouseY, pmouseX, pmouseY);
  } else if (toolChoice == "e" || toolChoice == "E") {
    // Tool E: eraser
    var eraserSize = slider.value();
    
    eraseAlongLine(
    pmouseX, 
    pmouseY,
    mouseX,
    mouseY,
    eraserSize
   );
    
  } else if (toolChoice == "d" || toolChoice == "D") {
    // Tool D: dotted jersey pattern
    noStroke();
    fill(colorPicker.color());
    
    var dotSize = slider.value() / 2;
    var spacing = slider.value() * 1.5;
    
    for (var row = -1; row <= 1; row++) {
      for (var col = -1; col <= 1; col++){
        ellipse(
        mouseX + col * spacing,
        mouseY + row * spacing,
        dotSize,
        dotSize,
      );
      }
    }
      
  } else if (toolChoice == "m" || toolChoice == "M") {
    // Tool M: mirror design
    stroke(colorPicker.color());
    strokeWeight(slider.value());

    // Draw on the noral side
    line(mouseX, mouseY, pmouseX, pmouseY);
    
    // Draw the mirrored side
    line(
        width - mouseX,
        mouseY,
        width - pmouseX,
        pmouseY
    );
  } else if (toolChoice == "w" || toolChoice == "W") {
    // Tool W: wave pattern
    noFill();
    stroke(colorPicker.color());
    strokeWeight(slider.value() / 3);
    
    
    var waveWidth = slider.value() * 4;
    var waveHeight = slider.value();
    
    beginShape();
    
    for (var i = -waveWidth; i <= waveWidth; i += 5) {
      var waveY = mouseY + sin(i * 0.15) * waveHeight;
      vertex(mouseX + i, waveY); 
    }
    
    endShape();

    
  }else if (toolChoice == "i" || toolChoice == "I") {
    // Tool I: team intials or team name
    textAlign(CENTER, CENTER);
    textSize(slider.value());
    
    
    stroke(0);
    strokeWeight(4);
    fill(colorPicker.color());
    
    text(teamInput.value(), mouseX, mouseY);
    
  }else if (toolChoice == "z" || toolChoice == "Z") { 
    // Tool Z: lightning bolt
    var boltSize = slider.value() * 3;
    
    fill(colorPicker.color());
    stroke(0);
    strokeWeight(3);
    
    beginShape();
    vertex(mouseX - boltSize * 0.2, mouseY - boltSize);
    vertex(mouseX + boltSize * 0.2, mouseY - boltSize);
    vertex(mouseX - boltSize * 0.05, mouseY - boltSize * 0.2);
    vertex(mouseX + boltSize * 0.35, mouseY - boltSize * 0.2);
    vertex(mouseX - boltSize * 0.3, mouseY + boltSize);
    vertex(mouseX - boltSize * 0.05, mouseY + boltSize * 0.2);
    vertex(mouseX - boltSize * 0.35, mouseY + boltSize * 0.2);
    endShape(CLOSE);
    
  }
 
} 
function testbox(r, g, b) {
// this is a test function that will show you how you can put your own functions into the sketch
  x = mouseX;
  y = mouseY;
  fill(r, g, b);
  rect(x-50, y-50, 100, 100);

}

function clear_print() {
// this will do one of two things, x clears the screen by resetting the background
// p calls the routine saveme, which saves a copy of the screen
  if (key == "p" || key == "P") {
    saveme();
  }
}
  


function saveme(){
    //this will save the name as the intials, date, time and a millis counting number.
    // it will always be larger in value then the last one.
  filename= initials+ day() + hour() + minute() +second();
  
  if (second()!= lastscreenshot) { // don't take a screenshot if you just took one
    saveCanvas(filename, "jpg");
    lastscreenshot = second();
  }
}  
  function eraseAlongLine(x1, y1, x2, y2, size) {
    var distance = dist(x1, y1, x2, y2);
    var steps = max(1, ceil(distance / 4));
    
    
    for (var i = 0; i <= steps; i++) {
      var amount = i / steps;
      var x = lerp(x1, x2, amount);
      var y = lerp(y1, y2, amount);
      
      restoreBackground(x, y, size);
    }
  }
  
  function restoreBackground(x, y, size) {
  var left =max(0, x - size / 2);
  var top = max(0, y - size / 2);
  var right = min(width, x + size / 2);
  var bottom = min(height, y + size / 2);

  var patchWidth = right - left;
  var patchHeight = bottom - top;

  var sourceX = left / width * img.width;
  var sourceY = top / height * img.height;
  var sourceWidth = patchWidth / width * img.width;
  var sourceHeight = patchHeight / height * img.height;

  copy(
    img,
    sourceX,
    sourceY,
    sourceWidth,
    sourceHeight,
    left,
    top,
    patchWidth,
    patchHeight
  );
}
