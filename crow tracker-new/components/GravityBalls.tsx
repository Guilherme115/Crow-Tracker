import React, { useEffect, useRef } from 'react';

const GravityBalls: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const c = canvas.getContext('2d', { alpha: false }); // Optimization: Disable alpha channel if background is opaque (though we need transparency here, keeping for ref)
    if (!c) return;

    let animationFrameId: number;
    let width = canvas.width = canvas.parentElement?.offsetWidth || window.innerWidth;
    let height = canvas.height = canvas.parentElement?.offsetHeight || window.innerHeight;

    const colors = ['#CCFF00', '#F2F2F2', '#333333', '#1a1a1a'];
    const gravity = 0.4; // Slightly lower gravity for floatier feel
    const friction = 0.9; // More bounce
    const mouse = { x: -1000, y: -1000 };

    // Physics Utils
    const randomIntFromRange = (min: number, max: number) => Math.floor(Math.random() * (max - min + 1) + min);
    const randomColor = (colors: string[]) => colors[Math.floor(Math.random() * colors.length)];

    function getDistance(x1: number, y1: number, x2: number, y2: number) {
        const xDist = x2 - x1;
        const yDist = y2 - y1;
        return Math.sqrt(Math.pow(xDist, 2) + Math.pow(yDist, 2));
    }

    function rotate(velocity: { x: number; y: number }, angle: number) {
        const rotatedVelocities = {
            x: velocity.x * Math.cos(angle) - velocity.y * Math.sin(angle),
            y: velocity.x * Math.sin(angle) + velocity.y * Math.cos(angle)
        };
        return rotatedVelocities;
    }

    function resolveCollision(particle: Ball, otherParticle: Ball) {
        const xVelocityDiff = particle.velocity.x - otherParticle.velocity.x;
        const yVelocityDiff = particle.velocity.y - otherParticle.velocity.y;
        const xDist = otherParticle.x - particle.x;
        const yDist = otherParticle.y - particle.y;

        // Prevent accidental overlap of particles
        if (xVelocityDiff * xDist + yVelocityDiff * yDist >= 0) {
            const angle = -Math.atan2(otherParticle.y - particle.y, otherParticle.x - particle.x);
            const m1 = particle.mass;
            const m2 = otherParticle.mass;
            const u1 = rotate(particle.velocity, angle);
            const u2 = rotate(otherParticle.velocity, angle);
            const v1 = { x: u1.x * (m1 - m2) / (m1 + m2) + u2.x * 2 * m2 / (m1 + m2), y: u1.y };
            const v2 = { x: u2.x * (m1 - m2) / (m1 + m2) + u1.x * 2 * m1 / (m1 + m2), y: u2.y };
            const vFinal1 = rotate(v1, -angle);
            const vFinal2 = rotate(v2, -angle);

            particle.velocity.x = vFinal1.x;
            particle.velocity.y = vFinal1.y;
            otherParticle.velocity.x = vFinal2.x;
            otherParticle.velocity.y = vFinal2.y;
        }
    }

    class Ball {
      x: number;
      y: number;
      velocity: { x: number; y: number };
      radius: number;
      color: string;
      mass: number;
      opacity: number;

      constructor(x: number, y: number, radius: number, color: string) {
        this.x = x;
        this.y = y;
        this.velocity = {
            x: Math.random() - 0.5, // Slower initial horizontal velocity
            y: Math.random() - 0.5
        };
        this.radius = radius;
        this.color = color;
        this.mass = 1;
        this.opacity = 0;
      }

      draw() {
        if (!c) return;
        c.beginPath();
        c.arc(this.x, this.y, this.radius, 0, Math.PI * 2, false);
        c.save();
        c.globalAlpha = this.opacity;
        c.fillStyle = this.color;
        c.fill();
        c.restore();
        c.strokeStyle = this.color;
        c.stroke();
        c.closePath();
      }

      update(balls: Ball[]) {
        this.draw();

        // Smooth fade in
        if (this.opacity < 1) {
            this.opacity += 0.02;
        }

        // Collision with other balls
        for (let i = 0; i < balls.length; i++) {
            if (this === balls[i]) continue;
            // Simple bounding box check before expensive distance check
            if (Math.abs(this.x - balls[i].x) > this.radius + balls[i].radius) continue;
            if (Math.abs(this.y - balls[i].y) > this.radius + balls[i].radius) continue;

            if (getDistance(this.x, this.y, balls[i].x, balls[i].y) - this.radius * 2 < 0) {
                resolveCollision(this, balls[i]);
            }
        }

        // Floor collision
        if (this.y + this.radius + this.velocity.y > height) {
            this.velocity.y = -this.velocity.y * friction;
            this.y = height - this.radius; // Snap to bottom to prevent sticking
        } else {
            this.velocity.y += gravity;
        }

        // Walls collision
        if (this.x + this.radius + this.velocity.x > width || this.x - this.radius <= 0) {
            this.velocity.x = -this.velocity.x;
        }

        // Mouse interaction (Smoother impulse)
        if (mouse.x > 0 && mouse.y > 0 && getDistance(mouse.x, mouse.y, this.x, this.y) < 120) {
            if (mouse.x < this.x) {
                this.velocity.x += 2;
            } else {
                this.velocity.x -= 2;
            }
            this.velocity.y -= 2;
        }

        this.x += this.velocity.x;
        this.y += this.velocity.y;
      }
    }

    let balls: Ball[] = [];

    function init() {
        balls = [];
        // Optimized density: Fewer balls, but slightly larger radius for better visual fill
        // Cap max balls to 60 to ensure 60fps on most devices
        const maxBalls = 60;
        const calculatedBalls = Math.floor(width / 35); 
        const numberOfBalls = Math.min(calculatedBalls, maxBalls);
        
        for (let i = 0; i < numberOfBalls; i++) {
            const radius = randomIntFromRange(15, 35); // Larger balls
            let x = randomIntFromRange(radius, width - radius);
            let y = randomIntFromRange(0, height - radius);
            const color = randomColor(colors);

            // Safe spawn logic to avoid infinite loops
            let attempts = 0;
            if (i !== 0) {
                for (let j = 0; j < balls.length; j++) {
                    if (getDistance(x, y, balls[j].x, balls[j].y) - radius * 2 < 0) {
                        x = randomIntFromRange(radius, width - radius);
                        y = randomIntFromRange(0, height - radius);
                        j = -1;
                        attempts++;
                        if (attempts > 50) break; // Give up trying to place perfectly to avoid hang
                    }
                }
            }
            balls.push(new Ball(x, y, radius, color));
        }
    }

    function animate() {
        if (!c) return;
        animationFrameId = requestAnimationFrame(animate);
        c.clearRect(0, 0, width, height);
        
        // Batch updates
        for (let i = 0; i < balls.length; i++) {
          balls[i].update(balls);
        }
    }

    const handleResize = () => {
      width = canvas.width = canvas.parentElement?.offsetWidth || window.innerWidth;
      height = canvas.height = canvas.parentElement?.offsetHeight || window.innerHeight;
      init();
    };

    const handleMouseMove = (event: MouseEvent) => {
        const rect = canvas.getBoundingClientRect();
        mouse.x = event.clientX - rect.left;
        mouse.y = event.clientY - rect.top;
    };
    
    const handleMouseLeave = () => {
        mouse.x = -1000;
        mouse.y = -1000;
    };

    window.addEventListener('resize', handleResize);
    // Attach mouse events to window or specific container if needed, 
    // but canvas specific events are better for performance if the canvas covers the area
    window.addEventListener('mousemove', handleMouseMove); 
    canvas.addEventListener('mouseleave', handleMouseLeave);

    init();
    animate();

    // CLEANUP FUNCTION - Crucial for performance
    return () => {
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('mousemove', handleMouseMove);
      canvas.removeEventListener('mouseleave', handleMouseLeave);
      cancelAnimationFrame(animationFrameId);
    };

  }, []);

  return <canvas ref={canvasRef} className="absolute inset-0 w-full h-full pointer-events-auto" />;
};

export default GravityBalls;