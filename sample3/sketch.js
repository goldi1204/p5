function setup() {
  createCanvas(600, 400);
}

function draw() {
  // 1. 마우스 클릭 이벤트: 마우스를 누르고 있으면 배경색 변경
  if (mouseIsPressed) {
    background(200, 220, 255); // 시원한 푸른색 배경
  } else {
    background(240); // 기본 배경
  }

  // 머리카락
  fill(50);
  noStroke();
  arc(300, 180, 220, 230, PI, PI*2);
  rect(193, 170, 14, 45, 5);
  rect(393, 170, 14, 45, 5);

  // 얼굴
  stroke(0);
  strokeWeight(2);
  fill(255, 224, 189);
  ellipse(300, 200, 200, 230);

  // 마우스 클릭 시 부끄러운 볼터치 효과
  if (mouseIsPressed) {
    noStroke();
    fill(255, 150, 150, 150);
    ellipse(240, 220, 35, 20);
    ellipse(360, 220, 35, 20);
  }

  // 귀걸이
  stroke(212, 175, 55);
  strokeWeight(2);
  noFill();
  ellipse(195, 210, 15, 25);
  ellipse(405, 210, 15, 25);
  fill(212, 175, 55);
  circle(195, 225, 8);
  circle(405, 225, 8);

  // 눈썹
  stroke(50);
  strokeWeight(4);
  line(240, 165, 275, 155);
  line(325, 155, 360, 165);

  // 눈 흰자
  fill(255);
  stroke(0);
  strokeWeight(2);
  ellipse(260, 190, 40, 30);
  ellipse(340, 190, 40, 30);

  // 마우스 이동 이벤트
  let pupilOffsetX = (mouseX - 300) / 30;
  let pupilOffsetY = (mouseY - 200) / 30;

  // 범위 제한
  if (pupilOffsetX > 8) pupilOffsetX = 8;
  if (pupilOffsetX < -8) pupilOffsetX = -8;
  if (pupilOffsetY > 5) pupilOffsetY = 5;
  if (pupilOffsetY < -5) pupilOffsetY = -5;

  fill(0); // 눈동자 색상
  circle(260 + pupilOffsetX, 190 + pupilOffsetY, 15);
  circle(340 + pupilOffsetX, 190 + pupilOffsetY, 15);

  // 코
  stroke(180, 140, 100);
  strokeWeight(2);
  noFill();
  line(300, 205, 285, 235);
  line(285, 235, 305, 240);

  // 키보드 이벤트(스페이스)
  if (keyIsPressed && key === ' ') {
    fill(255, 100, 100);
    stroke(0);
    ellipse(300, 270, 30, 40);
  } else {
    fill(255, 100, 100);
    stroke(0);
    arc(300, 260, 80, 50, 0, PI, PIE);
  }

  // 키보드 이벤트(G)
  let glassesY = 130;
  if (keyIsPressed && (key === 'g' || key === 'G')) {
    glassesY = 190;
  }

  noFill();
  strokeWeight(3);
  fill(0, 0, 0, 150);
  stroke(0, 0, 0);
  circle(260, glassesY, 55);
  circle(340, glassesY, 55);
  line(287, glassesY, 313, glassesY);

  // 옷
  fill(80, 80, 50);
  rect(200, 315, 200, 100, 50, 50, 0, 0);
}

// Save a 5-second gif when the user presses the 's' key.
function keyPressed() {
  if (key === 's' || key === 'S') {
    saveGif('mySketch', 5);
  }
}
