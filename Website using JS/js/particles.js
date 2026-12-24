/* Katha Clips — Interactive Particle Typography Canvas (Vanilla JS) */
(function () {
  "use strict";

  const CONFIG = {
    text: "Katha Clips",
    fontSize: 106,
    fontFamily: "Poppins, -apple-system, BlinkMacSystemFont, sans-serif",
    fontWeight: 700,
    particleSize: 1.35,
    particleDensity: 4,
    dispersionStrength: 14,
    returnSpeed: 0.085,
  };

  function Particle(x, y, size, color, dispersion, returnSpd) {
    this.x = x + (Math.random() - 0.5) * 8;
    this.y = y + (Math.random() - 0.5) * 8;
    this.originX = x;
    this.originY = y;
    this.vx = (Math.random() - 0.5) * 3;
    this.vy = (Math.random() - 0.5) * 3;
    this.size = size;
    this.color = color;
    this.dispersion = dispersion;
    this.returnSpd = returnSpd;
  }

  Particle.prototype.update = function (mouseX, mouseY) {
    const dx = mouseX - this.x;
    const dy = mouseY - this.y;
    const distance = Math.sqrt(dx * dx + dy * dy);
    const interactionRadius = 110;

    if (distance > 0 && distance < interactionRadius && mouseX !== -1000 && mouseY !== -1000) {
      const forceDirectionX = dx / distance;
      const forceDirectionY = dy / distance;
      const force = (interactionRadius - distance) / interactionRadius;
      this.vx -= forceDirectionX * force * this.dispersion;
      this.vy -= forceDirectionY * force * this.dispersion;
    }

    this.vx += (this.originX - this.x) * this.returnSpd;
    this.vy += (this.originY - this.y) * this.returnSpd;

    this.vx *= 0.85;
    this.vy *= 0.85;

    const distToOrigin = Math.hypot(this.x - this.originX, this.y - this.originY);
    if (distToOrigin < 0.8 && Math.random() > 0.96) {
      this.vx += (Math.random() - 0.5) * 0.14;
      this.vy += (Math.random() - 0.5) * 0.14;
    }

    this.x += this.vx;
    this.y += this.vy;
  };

  Particle.prototype.draw = function (ctx) {
    ctx.fillStyle = this.color;
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
    ctx.fill();
  };

  function getTextColor() {
    return document.documentElement.classList.contains("dark") ? "#F2EFE9" : "#0F1720";
  }

  function initParticles() {
    const container = document.getElementById("kc-particle-wrap");
    const canvas = document.getElementById("kc-particle-canvas");
    if (!container || !canvas) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const coarsePointer = window.matchMedia("(hover: none) and (pointer: coarse)").matches;

    if (reducedMotion || coarsePointer) {
      container.classList.add("kc-particle-wrap--static");
      container.removeAttribute("role");
      container.removeAttribute("aria-label");
      container.innerHTML =
        '<span class="kc-particle-fallback" style="font-family:' +
        CONFIG.fontFamily +
        ";font-weight:" +
        CONFIG.fontWeight +
        ";font-size:clamp(2.4rem, 10vw, " +
        CONFIG.fontSize +
        "px);color:" +
        getTextColor() +
        '">' +
        CONFIG.text +
        "</span>";
      const mo = new MutationObserver(function () {
        const span = container.querySelector(".kc-particle-fallback");
        if (span) span.style.color = getTextColor();
      });
      mo.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });
      return;
    }

    const ctx = canvas.getContext("2d", { willReadFrequently: true });
    if (!ctx) return;

    let particles = [];
    let mouseX = -1000;
    let mouseY = -1000;
    let containerWidth = 0;
    let containerHeight = 0;
    let isVisible = true;
    let rafId = 0;

    const init = function () {
      containerWidth = container.clientWidth;
      containerHeight = container.clientHeight;
      if (containerWidth === 0 || containerHeight === 0) return;

      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(containerWidth * dpr);
      canvas.height = Math.floor(containerHeight * dpr);
      canvas.style.width = containerWidth + "px";
      canvas.style.height = containerHeight + "px";

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const textColor = getTextColor();
      ctx.clearRect(0, 0, containerWidth, containerHeight);
      ctx.fillStyle = textColor;

      let effectiveFontSize = Math.min(CONFIG.fontSize, containerWidth * 0.165);
      ctx.font = CONFIG.fontWeight + " " + effectiveFontSize + "px " + CONFIG.fontFamily;
      const measured = ctx.measureText(CONFIG.text);
      if (measured.width > containerWidth * 0.88 && measured.width > 0) {
        effectiveFontSize = effectiveFontSize * ((containerWidth * 0.88) / measured.width);
        ctx.font = CONFIG.fontWeight + " " + effectiveFontSize + "px " + CONFIG.fontFamily;
      }

      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText(CONFIG.text, containerWidth / 2, containerHeight / 2);

      const textCoordinates = ctx.getImageData(0, 0, canvas.width, canvas.height);
      particles = [];

      const scaleRatio = Math.max(0.55, Math.min(1, effectiveFontSize / CONFIG.fontSize));
      const effectiveDensity = Math.max(2, CONFIG.particleDensity * scaleRatio);
      const effectiveParticleSize = Math.max(0.95, CONFIG.particleSize * Math.max(0.72, scaleRatio));

      const step = Math.max(1, Math.floor(effectiveDensity * dpr));
      for (let y = 0; y < textCoordinates.height; y += step) {
        for (let x = 0; x < textCoordinates.width; x += step) {
          const index = (y * textCoordinates.width + x) * 4;
          const alpha = textCoordinates.data[index + 3] || 0;
          if (alpha > 110) {
            particles.push(
              new Particle(
                x / dpr,
                y / dpr,
                effectiveParticleSize,
                textColor,
                CONFIG.dispersionStrength,
                CONFIG.returnSpeed,
              ),
            );
          }
        }
      }
    };

    const animate = function () {
      if (isVisible) {
        ctx.clearRect(0, 0, containerWidth, containerHeight);
        for (let i = 0; i < particles.length; i += 1) {
          particles[i].update(mouseX, mouseY);
          particles[i].draw(ctx);
        }
      }
      rafId = requestAnimationFrame(animate);
    };

    canvas.addEventListener("mousemove", function (e) {
      const rect = canvas.getBoundingClientRect();
      mouseX = e.clientX - rect.left;
      mouseY = e.clientY - rect.top;
    });

    canvas.addEventListener("mouseleave", function () {
      mouseX = -1000;
      mouseY = -1000;
    });

    const startSimulation = async function () {
      try {
        if (document.fonts && document.fonts.ready) {
          await document.fonts.ready;
          await document.fonts
            .load(CONFIG.fontWeight + " " + CONFIG.fontSize + "px " + CONFIG.fontFamily)
            .catch(function () {});
        }
      } catch (_err) {
        // Proceed with fallback font
      }
      init();
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(animate);
    };

    startSimulation();

    if ("ResizeObserver" in window) {
      const ro = new ResizeObserver(function () {
        init();
      });
      ro.observe(container);
    } else {
      window.addEventListener("resize", init);
    }

    if ("IntersectionObserver" in window) {
      const io = new IntersectionObserver(
        function (entries) {
          isVisible = entries[0] ? entries[0].isIntersecting : true;
        },
        { threshold: 0.05 },
      );
      io.observe(container);
    }

    const themeObserver = new MutationObserver(function () {
      init();
    });
    themeObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["class"],
    });
  }

  window.KC = window.KC || {};
  window.KC.initParticles = initParticles;
})();
