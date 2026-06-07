function setup() {
  createCanvas(600, 400);
}

function draw() {
  background(240); //배경

  //머리카락
  fill(50);
  noStroke();
  arc(300, 180, 220, 230, PI, PI*2);
  rect(193, 170, 14, 45, 5);
  rect(393, 170, 14, 45, 5);

  //얼굴
  stroke(0);
  strokeWeight(2);
  fill(255, 224, 189);
  ellipse(300, 200, 200, 230);

  //귀걸이
  stroke(212, 175, 55);
  strokeWeight(2);
  noFill();
  ellipse(195, 210, 15, 25);
  ellipse(405, 210, 15, 25);
  fill(212, 175, 55);
  circle(195, 225, 8);
  circle(405, 225, 8);

  //선글라스
  noFill();
  strokeWeight(3);
  fill(0, 0, 0, 150);
  stroke(0, 0, 0);
  circle(260, 130, 55);
  circle(340, 130, 55);
  line(287, 130, 313, 130);

  //눈썹
  stroke(50);
  strokeWeight(4);
  line(240, 165, 275, 155);
  line(325, 155, 360, 165);

  //눈
  fill(255);
  stroke(0);
  strokeWeight(2);
  ellipse(260, 190, 40, 30);
  ellipse(340, 190, 40, 30);
  fill(0);
  circle(260, 190, 15);
  circle(340, 190, 15);

  //코
  stroke(180, 140, 100);
  strokeWeight(2);
  noFill();
  line(300, 205, 285, 235);
  line(285, 235, 305, 240);

  //입
  fill(255, 100, 100);
  stroke(0);
  arc(300, 260, 80, 50, 0, PI, PIE);

  //옷
  fill(80, 80, 50);
  rect(200, 315, 200, 100, 50, 50, 0, 0);
}
