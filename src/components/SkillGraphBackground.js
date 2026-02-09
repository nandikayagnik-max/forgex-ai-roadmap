import { useEffect, useRef } from "react";

export default function ConstellationBackground() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const nodes = [
  { x: 200, y: canvas.height / 2, label: "My Profile", color: "#00F2FF", dx: 0.3, dy: 0.2 },
  { x: 350, y: canvas.height / 2 + 60, label: "Node.js", color: "#00F2FF", dx: -0.2, dy: 0.25 },
  { x: canvas.width - 300, y: 200, label: "AI Research", color: "#A855F7", dx: 0.15, dy: -0.2 },
  { x: canvas.width - 180, y: 320, label: "AI Reinforcement", color: "#A855F7", dx: -0.25, dy: 0.15 },
  { x: canvas.width - 350, y: 400, label: "Figma", color: "#FACC15", dx: 0.2, dy: 0.1 },
  { x: canvas.width - 150, y: 450, label: "FinTech", color: "#A855F7", dx: -0.15, dy: -0.2 },
  { x: canvas.width - 250, y: 550, label: "UX Design", color: "#FACC15", dx: 0.2, dy: -0.1 },
  { x: canvas.width - 400, y: 300, label: "Python", color: "#FACC15", dx: -0.2, dy: 0.2 },
];

    const connections = [
      [0,1],
      [1,2],[1,3],[1,4],[1,5],
      [2,3],[2,4],[3,5],[4,6],[5,7]
    ];

    function drawNode(node) {
      ctx.beginPath();
      ctx.arc(node.x, node.y, 18, 0, Math.PI * 2);
      ctx.fillStyle = node.color;
      ctx.shadowColor = node.color;
      ctx.shadowBlur = 15;
      ctx.fill();
      ctx.shadowBlur = 0;

      ctx.fillStyle = "#fff";
      ctx.font = "14px sans-serif";
      ctx.fillText(node.label, node.x + 25, node.y + 5);
    }

    function drawConnections() {
      ctx.strokeStyle = "rgba(0,242,255,0.15)";
      ctx.lineWidth = 1;

      connections.forEach(([a,b]) => {
        ctx.beginPath();
        ctx.moveTo(nodes[a].x, nodes[a].y);
        ctx.lineTo(nodes[b].x, nodes[b].y);
        ctx.stroke();
      });
    }

    function animate() {
      ctx.clearRect(0,0,canvas.width,canvas.height);
      drawConnections();
      nodes.forEach(drawNode);
      requestAnimationFrame(animate);
    }

    animate()
    nodes.forEach(node => {
  node.x += node.dx;
  node.y += node.dy;

  if (node.x < 0 || node.x > canvas.width) node.dx *= -1;
  if (node.y < 0 || node.y > canvas.height) node.dy *= -1;
});;
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full z-0"
    />
  );
}