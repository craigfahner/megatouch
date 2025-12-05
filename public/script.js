//by craig fahner



let socket = io(); // lets you communication with a server

let handPose; // variable to store the model
let video; // variable to store video frames
let hands = []; // array to store hand poses (up to 2)

let myX = -1; // storing my own hand position (-1 means no hand tracked)
let myY = -1;

let theirX = -1; // variables to store other person's hand position if it is received
let theirY = -1;


socket.on("incomingTouch", (data) => { // receives other person's hand position
  theirX = data.x;
  theirY = data.y;
});

function sendPos() {
  let x = myX;
  let y = myY;
  socket.emit("touchChange", { x, y }); // sends my own hand position
}

// --- p5JS stuff ---

function preload() {
  // Load the handPose model
  handPose = ml5.handPose();
}

function setup() {
  createCanvas(window.innerWidth, window.innerHeight);
  noStroke();
  // Create the webcam video and hide it
  video = createCapture(VIDEO);
  video.size(640, 480);
  video.hide();
  // start detecting hands from the webcam video
  handPose.detectStart(video, gotHands);
  //background(0);
}

function draw() {
  background(0);
  fill(255);
  //draw other peoples' touches

  image(video, 0, 0, 640, 480);

  if (hands.length > 0) {
    // are there hands currently being tracked?
    let indexTip = hands[0].keypoints[8]; // store the index finger tip
    fill("white");
    circle(indexTip.x, indexTip.y, 20);
    myX = indexTip.x;
    myY = indexTip.y;
  } else {
    myX = -1;
    myY = -1;
  }
  sendPos(); // send my hand position

  // draw other person's fingertip
  if(theirX>-1 && theirY > -1){
    fill("red");
    circle(theirX,theirY, 20);
  }

}

// Callback function for when handPose outputs data
function gotHands(results) {
  // save the output to the hands variable
  hands = results;
}
