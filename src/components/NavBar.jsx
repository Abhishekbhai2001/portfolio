import Container from "react-bootstrap/Container";
import Nav from "react-bootstrap/Nav";
import Navbar from "react-bootstrap/Navbar";
import React, { useEffect, useState } from "react";
import logo from "../assets/img/logo.svg";
import linkedinIcon from "../assets/img/nav-icon1.svg";
import facebookIcon from "../assets/img/nav-icon2.svg";
import instagramIcon from "../assets/img/nav-icon3.svg";
import githubIcon from "../assets/img/github-logo.svg";
import { Link } from "react-router-dom";

function NavBar() {
  const [activeLink, setActiveLink] = useState("home");
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      if (window.scrollY > 50) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener("scroll", onScroll);

    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <Navbar expand="lg" className={scrolled ? "scrolled" : ""}>
      <Container>
        <Navbar.Brand href="#home">
          <img src={logo} alt="Logo" />
        </Navbar.Brand>
        <Navbar.Toggle aria-controls="basic-navbar-nav">
          <span className="navbar-toggler-icon"></span>
        </Navbar.Toggle>
        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="me-auto">
            <Nav.Link
              href="#home"
              className={
                activeLink === "home" ? "active navbar-link" : "navbar-link"
              }
              onClick={() => setActiveLink("home")}
            >
              Home
            </Nav.Link>
            <Nav.Link
              href="#skills"
              className={
                activeLink === "skills" ? "active navbar-link" : "navbar-link"
              }
              onClick={() => setActiveLink("skills")}
            >
              Skills
            </Nav.Link>
            <Nav.Link
              href="#projects"
              className={
                activeLink === "projects" ? "active navbar-link" : "navbar-link"
              }
              onClick={() => setActiveLink("projects")}
            >
              Projects
            </Nav.Link>
          </Nav>
          <span className="navbar-text">
            <div className="social-icon">
              <Link to="https://www.linkedin.com/in/abhishek-mukherjee-96405b2b8?utm_source=share_via&utm_content=profile&utm_medium=member_android" target="_blank">
                <img src={linkedinIcon} alt="" />
              </Link>
              <Link to="https://www.facebook.com/share/1CHAk3wYRW/" target="_blank">
                <img src={facebookIcon} alt="" />
              </Link>
              <Link to="https://www.instagram.com/abhishek_mukherjee_2001?igsh=MWNtYmJtZGZ1N2k5Zw==" target="_blank">
                <img src={instagramIcon} alt="" />
              </Link>
              <Link to="https://github.com/Abhishekbhai2001" target="_blank">
                <img src={githubIcon} alt="" />
              </Link>
            </div>
            <a href="https://media1.tenor.com/m/oDatqbJbCsMAAAAd/modi-lawdena-bhojyam-modi-meme.gif" target="_blank" rel="noopener noreferrer">
  <button className="vvd" onClick={() => console.log("connect")}>
    <span>Let's Connect</span>
  </button>
</a>
          </span>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}

export default NavBar;
