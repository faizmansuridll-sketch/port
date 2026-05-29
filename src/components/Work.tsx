import { useRef } from "react";
import "./styles/Work.css";
import WorkImage from "./WorkImage";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP);

const Work = () => {
  const isDragging = useRef(false);
  const hasDragged = useRef(false);
  const startX = useRef(0);
  const startScrollY = useRef(0);

  const handleMouseDown = (e: React.MouseEvent) => {
    isDragging.current = true;
    hasDragged.current = false;
    startX.current = e.clientX;
    startScrollY.current = window.scrollY;

    const section = document.querySelector(".work-section") as HTMLElement;
    if (section) {
      section.style.cursor = "grabbing";
    }
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDragging.current) return;
    const deltaX = e.clientX - startX.current;
    if (Math.abs(deltaX) > 5) {
      hasDragged.current = true;
    }
    const targetScrollY = startScrollY.current - deltaX;
    window.scrollTo(0, targetScrollY);
  };

  const handleMouseUpOrLeave = () => {
    isDragging.current = false;
    const section = document.querySelector(".work-section") as HTMLElement;
    if (section) {
      section.style.cursor = "grab";
    }
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    isDragging.current = true;
    hasDragged.current = false;
    startX.current = e.touches[0].clientX;
    startScrollY.current = window.scrollY;
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    if (!isDragging.current) return;
    const deltaX = e.touches[0].clientX - startX.current;
    if (Math.abs(deltaX) > 5) {
      hasDragged.current = true;
    }
    const targetScrollY = startScrollY.current - deltaX;
    window.scrollTo(0, targetScrollY);
  };

  const handleClickCapture = (e: React.MouseEvent) => {
    if (hasDragged.current) {
      e.preventDefault();
      e.stopPropagation();
    }
  };

  useGSAP(() => {
    let translateX: number = 0;

    function setTranslateX() {
      const box = document.getElementsByClassName("work-box");
      const rectLeft = document
        .querySelector(".work-container")!
        .getBoundingClientRect().left;
      const rect = box[0].getBoundingClientRect();
      const parentWidth = box[0].parentElement!.getBoundingClientRect().width;
      let padding: number =
        parseInt(window.getComputedStyle(box[0]).padding) / 2;
      translateX = rect.width * box.length - (rectLeft + parentWidth) + padding;
    }

    setTranslateX();

    let timeline = gsap.timeline({
      scrollTrigger: {
        trigger: ".work-section",
        start: "top top",
        end: `+=${translateX}`, // Use actual scroll width
        scrub: true,
        pin: true,
        id: "work",
      },
    });

    timeline.to(".work-flex", {
      x: -translateX,
      ease: "none",
    });

    // Clean up (optional, good practice)
    return () => {
      timeline.kill();
      ScrollTrigger.getById("work")?.kill();
    };
  }, []);

  return (
    <div
      className="work-section"
      id="work"
      onMouseDown={handleMouseDown}
      onMouseMove={handleMouseMove}
      onMouseUp={handleMouseUpOrLeave}
      onMouseLeave={handleMouseUpOrLeave}
      onTouchStart={handleTouchStart}
      onTouchMove={handleTouchMove}
      onTouchEnd={handleMouseUpOrLeave}
      onClickCapture={handleClickCapture}
      onDragStart={(e) => e.preventDefault()}
    >
      <div className="work-container section-container">
        <h2>
          My <span>Work</span>
        </h2>
        <div className="work-flex">
          {[
            {
              id: "01",
              name: "NHS Appointment Application",
              category: "Cloud Microservices",
              tools: "Java, Spring Boot, MySQL, Spring Security, JWT, AWS",
              image: "/images/nhs_appointment.png",
            },
            {
              id: "02",
              name: "Event-Driven Order Processing",
              category: "Distributed Systems",
              tools: "Java, Spring Boot, Apache Kafka, RabbitMQ, Microservices, Docker",
              image: "/images/order_processing.png",
            },
            {
              id: "03",
              name: "Secure Cloud Storage Service",
              category: "API & Information Security",
              tools: "Java, Spring Boot, Spring Security, AWS S3, OAuth2, Swagger",
              image: "/images/cloud_storage.png",
            },
            {
              id: "04",
              name: "MedSync – Integrated Healthcare Portal",
              category: "Full-Stack Web Development",
              tools: "Java, JSP, Servlets, JDBC, MySQL, Maven, HTML/CSS/Bootstrap, Apache Tomcat",
              image: "/images/medsync_portal.png",
              link: "https://github.com/faizmansuridll-sketch/MedSync-Integrated-Portal.git",
            },
          ].map((project, index) => (
            <div className="work-box" key={index}>
              <div className="work-info">
                <div className="work-title">
                  <h3>{project.id}</h3>

                  <div>
                    <h4>{project.name}</h4>
                    <p>{project.category}</p>
                  </div>
                </div>
                <h4>Tools and features</h4>
                <p>{project.tools}</p>
              </div>
              <WorkImage image={project.image} alt={project.name} link={project.link} />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Work;
