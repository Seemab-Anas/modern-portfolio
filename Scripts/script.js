function loco() {
  gsap.registerPlugin(ScrollTrigger);

  const locoScroll = new LocomotiveScroll({
    el: document.querySelector("main"),
    smooth: true,
    lerp: 0.08,
  });
  locoScroll.on("scroll", ScrollTrigger.update);

  ScrollTrigger.scrollerProxy("main", {
    scrollTop(value) {
      return arguments.length
        ? locoScroll.scrollTo(value, 0, 0)
        : locoScroll.scroll.instance.scroll.y;
    },
    getBoundingClientRect() {
      return {
        top: 0,
        left: 0,
        width: window.innerWidth,
        height: window.innerHeight,
      };
    },
    pinType: document.querySelector("main").style.transform
      ? "transform"
      : "fixed",
  });

  ScrollTrigger.addEventListener("refresh", () => locoScroll.update());
  ScrollTrigger.refresh();
}
loco();

function cards() {
  gsap.registerPlugin(ScrollTrigger);

  let tl = gsap.timeline({
    scrollTrigger: {
      trigger: ".Why-us",
      start: "top top",
      end: "+=200%",
      scroller: "main",
      scrub: 2,
      pin: true,
      // markers: true,
    },
  });

  tl.to(".ad1", {
    y: "-170vh",
    duration: 10,
  }).to(".ad2", {
    y: "-170vh",
    duration: 10,
  }).to(".ad3", {
    y: "-170vh",
    duration: 10,
  });
}
cards();

function updateLocalTime() {
    const now = new Date();

    const options = {
        hour: '2-digit',
        minute: '2-digit',
        hour12: true
    };
    const timeString = now.toLocaleTimeString('en-US', options);

    const timeZone = Intl.DateTimeFormat().resolvedOptions().timeZone;
    const offset = now.getTimezoneOffset() / -60; 

    const offsetString = `GMT${offset >= 0 ? '+' : ''}${offset}`;

    document.getElementById('local-time').textContent = `${timeString} ${offsetString} (${timeZone})`;
}

setInterval(updateLocalTime, 60000);
updateLocalTime();


window.addEventListener('load', () => {

  gsap.to("#loader", {y: "-100%", duration: 1, ease: "power2.inOut", onComplete: () => {
      const tl3 = gsap.timeline();
      tl3.from(".hero-sec h1", {y: 100, opacity: 0, duration: 1, delay:1, ease: "ease"});
      tl3.from("nav", {y: -100, opacity: 0, duration: 1, ease: "ease"});
      tl3.from(".logo-slider", {opacity: 0, duration: 1, ease: "ease"}, "-=0.5");
  }});
});

(function() {
  emailjs.init("pCX9qeHrMqyFJPQ9a");
})();

document.getElementById('contact-form').addEventListener('submit', function(event) {
  event.preventDefault();
  sendEmail();
});

function sendEmail() {
  const param = {
    from_name: document.getElementById("name").value,
    from_email: document.getElementById("email").value,
    message: document.getElementById("message").value,
    from_phone: document.getElementById("phone").value,
    subject: "New message from " + document.getElementById("name").value
  };

  emailjs.send("service_sqfjf1w", "template_4y9wbya", param)
    .then(function(response) {
      alert("Messege Sent Successfully");
      document.getElementById("contact-form").reset();
    }, function(error) {
      alert("Failed to send email. Error: " + JSON.stringify(error));
    });
}