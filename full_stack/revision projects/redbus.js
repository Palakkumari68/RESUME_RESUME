 const animatedElements = document.querySelectorAll('.animate');

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('show');
        } else {
          // remove this line if you want animation only once
          entry.target.classList.remove('show');
        }
      });
    },
    {
      threshold: 0.2
    }
  );

  animatedElements.forEach(el => observer.observe(el));

// seven2


document.addEventListener('DOMContentLoaded', () => {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('show');
        } else {
          entry.target.classList.remove('show'); // replay on re-scroll
        }
      });
    },
    { threshold: 0.2 }
  );

  document.querySelectorAll('.seven2').forEach(el => {
    observer.observe(el);
  });
});
















