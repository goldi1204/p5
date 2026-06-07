function setup() {
  // cnavas 크기는 600x400
  createCanvas(600, 400);
  colorMode(RGB);
}

function draw() {
  // 남색 배경
  background(20, 30, 60);

  // 대각선 별똥별
  let moveOffset = (frameCount * 4) % 1000;
  stroke(255, 255, 150);
  strokeWeight(10);
  push();
  translate(moveOffset - 300, -moveOffset + 300);
  line(0, 400, 600, 0);
  line(0, 350, 600, -50);
  pop();

  // 태양, 달
  noStroke();

  let colorT = (sin(millis() * 0.002) + 1) / 2;
  let colorStart = color(255, 100, 80);
  let colorEnd = color(255, 200, 100);
  fill(lerpColor(colorStart, colorEnd, colorT));

  // 크기 변화 설정
  let sunSize = 200 + sin(frameCount * 0.05) * 15;
  ellipse(450, 150, sunSize, sunSize);

  // 달
  fill(255, 200, 50);
  ellipse(400, 180, 150, 150);

  // 산
  noStroke();
  fill(50, 150, 200);
  triangle(50, 400, 250, 100, 450, 400);
  fill(100, 200, 150);
  triangle(200, 400, 350, 200, 500, 400);

  // 빌딩
  fill(200, 80, 150);
  rect(80, 250, 120, 150);
  fill(250, 230, 100);
  rect(120, 200, 60, 60);

  // 3. 회색 원, 사각형
  stroke(150, 200);
  strokeWeight(3);
  noFill();

  push();
  translate(150, 230); // 원의 중심점으로 기준 이동
  rotate(frameCount * 0.02);
  let circleSize = 40 + cos(frameCount * 0.05) * 10; // 크기 변화
  ellipse(0, 0, circleSize, circleSize);
  pop();

  push();
  translate(460, 320);
  rotate(-frameCount * 0.03);
  rect(-40, -40, 80, 80);
  pop();

  // 4. 별 (색상/투명도 변화: random 사용)
  noStroke();
  fill(255, random(100, 255)); // 투명도가 랜덤하게 바뀌며 반짝임
  ellipse(100, 100, 15, 15);
  fill(255, random(100, 255));
  ellipse(150, 80, 10, 10);
  fill(255, random(100, 255));
  ellipse(300, 150, 20, 20);
  fill(255, random(100, 255));
  ellipse(550, 120, 12, 12);
}

function keyPressed() {
  if (key === 's' || key === 'S') {
    saveGif('assignment_3.gif', 4);
  }
}
