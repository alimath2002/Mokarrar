// 1. Get all elements with the class
const elements = document.getElementsByClassName('counterNumber');

// 2. Convert to array so we can use forEach
const elementsArray = Array.from(elements);

// 3. Create one observer for all of them
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const el = entry.target;
      const target = parseInt(el.getAttribute('data-target'), 10);
      const Time = parseInt(el.getAttribute('TimeInSeconds'), 10);

      let current = 0;

      // Start counting up
      const interval = setInterval(() => {
        if (current < target) {
          current++;
          el.textContent = new Intl.NumberFormat('ar-EG').format(current);
        } else {
          clearInterval(interval);
        }
      }, Time);

      // Stop watching this element so it only runs once
      observer.unobserve(el);
    }
  });
});

// 4. Start observing each element
elementsArray.forEach(el => observer.observe(el));