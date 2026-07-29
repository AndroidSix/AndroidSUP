/** 设置页脚年份 */
function setYear() {
  const el = document.getElementById("year");
  if (el) {
    el.textContent = String(new Date().getFullYear());
  }
}

/** 首屏与滚动入场动画 */
function setupReveal() {
  const nodes = document.querySelectorAll("[data-reveal]");
  if (!nodes.length) return;

  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    nodes.forEach((node) => node.classList.add("is-in"));
    return;
  }

  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-in");
          io.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.18, rootMargin: "0px 0px -8% 0px" },
  );

  nodes.forEach((node) => io.observe(node));

  // 首屏立即触发，避免等待滚动
  requestAnimationFrame(() => {
    document.querySelectorAll(".hero [data-reveal]").forEach((node) => {
      node.classList.add("is-in");
    });
  });
}

setYear();
setupReveal();
