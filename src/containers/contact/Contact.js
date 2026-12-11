import React, {useContext} from "react";
import "./Contact.scss";
import {contactInfo, socialMediaLinks} from "../../portfolio";
import ContactForm from "./ContactForm";
import {Fade} from "react-reveal";
import StyleContext from "../../contexts/StyleContext";

export default function Contact() {
  const {isDark} = useContext(StyleContext);
  return (
    <Fade bottom duration={1000} distance="20px">
      <div className="main contact-margin-top" id="contact">
        <div className="contact-div-main">
          <div className="contact-header">
            <h2 className="heading contact-title">{contactInfo.title}</h2>
            <p
              className={
                isDark
                  ? "dark-mode contact-subtitle"
                  : "subTitle contact-subtitle"
              }
            >
              Please contact me directly at{" "}
              <a href={"mailto:" + contactInfo.email_address}>
                {contactInfo.email_address}
              </a>
              {socialMediaLinks.linkedin && (
                <>
                  {", "}
                  <a href={socialMediaLinks.linkedin}>connect on LinkedIn</a>
                </>
              )}{" "}
              or drop your info here.
            </p>
            {contactInfo.number && (
              <div className="contact-text-div">
                <a href={"tel:" + contactInfo.number}>{contactInfo.number}</a>
              </div>
            )}
            <ContactForm email={contactInfo.email_address} />
          </div>
          <img
            className="contact-profile-photo"
            alt="Tsiyon Abera"
            src={require("../../assets/images/contactPortrait.webp")}
            loading="lazy"
          />
        </div>
      </div>
    </Fade>
  );
}
