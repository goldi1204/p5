function setup() {
  // cnavas 크기는 600x400
  createCanvas(600, 400);
}

function draw() {
  // 남색 배경
  background(20, 30, 60);

  // 대각선 별똥별
  stroke(255, 255, 150);
  strokeWeight(10);
  line(0, 400, 600, 0);
  line(0, 350, 600, -50);

  // 태양, 달
  noStroke();
  fill(255, 100, 80); // 붉은색 계열
  ellipse(450, 150, 200, 200);

  fill(255, 200, 50); // 노란색 계열
  ellipse(400, 180, 150, 150);

  // 산
  noStroke();
  fill(50, 150, 200); // 파란색 계열
  triangle(50, 400, 250, 100, 450, 400);

  fill(100, 200, 150); // 초록색 계열
  triangle(200, 400, 350, 200, 500, 400);

  // 빌딩
  fill(200, 80, 150); // 보라색 계열
  rect(80, 250, 120, 150);

  fill(250, 230, 100); // 노란색 계열 사각형
  rect(120, 200, 60, 60);

  // 회색 원, 사각형
  stroke(150, 200);
  strokeWeight(3);
  noFill();
  ellipse(150, 230, 40, 40);
  rect(420, 280, 80, 80);

  // 별
  noStroke();
  fill(255);
  ellipse(100, 100, 15, 15);
  ellipse(150, 80, 10, 10);
  ellipse(300, 150, 20, 20);
  ellipse(550, 120, 12, 12);
}
