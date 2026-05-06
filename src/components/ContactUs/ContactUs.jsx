import { useState } from 'react';
import Footer from '../Footer/Footer';

export default function ContactForm() {
  const [result, setResult] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Client-side validation
  const validateForm = (formData) => {
    const name = formData.get('name')?.trim();
    const email = formData.get('email')?.trim();
    const message = formData.get('message')?.trim();

    if (!name || name.length < 2) {
      return "Name must be at least 2 characters long";
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email || !emailRegex.test(email)) {
      return "Please enter a valid email address";
    }

    if (!message || message.length < 10) {
      return "Message must be at least 10 characters long";
    }

    return null; // Valid
  };

  const onSubmit = async (event) => {
    event.preventDefault();

    if (isSubmitting) return;

    setResult("");
    setIsSubmitting(true);

    try {
      const formData = new FormData(event.target);

      // Client-side validation
      const validationError = validateForm(formData);
      if (validationError) {
        setResult(validationError);
        setIsSubmitting(false);
        return;
      }

      setResult("Sending....");

      // Get API key from environment variables
      const accessKey = import.meta.env.VITE_WEB3FORMS_ACCESS_KEY;
      if (!accessKey) {
        setResult("Configuration error. Please try again later.");
        setIsSubmitting(false);
        return;
      }

      formData.append("access_key", accessKey);

      // Add honeypot field for basic spam protection
      formData.append("_captcha", "false");
      formData.append("_next", window.location.href);

      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: formData,
        headers: {
          'Accept': 'application/json'
        }
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json();

      if (data.success) {
        setResult("Form Submitted Successfully");
        event.target.reset();
      } else {
        setResult(data.message || "Failed to send message. Please try again.");
      }
    } catch (error) {
      console.error('Contact form submission error:', error);
      setResult("Network error. Please check your connection and try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <>
      <div className="contact-section">
        <div className="contact-container">
          <div className="contact-header">
            <div className="contact-accent-line" />
            <h2 className="contact-title">Contact Us</h2>
            <p className="contact-subtitle">
              Let's discuss how we can help transform your data into actionable insights.
            </p>
          </div>

          {result && result !== "Sending...." && (
            <div className={`result-box ${result === "Form Submitted Successfully" ? 'success-box' : 'error-box'}`}>
              <p className={`result-text ${result === "Form Submitted Successfully" ? 'success-text' : 'error-text'}`}>
                {result === "Form Submitted Successfully"
                  ? "Thank you! Your message has been sent successfully."
                  : result}
              </p>
            </div>
          )}

          <form onSubmit={onSubmit} className="contact-form">
            <div className="input-group">
              <label>Name</label>
              <input type="text" name="name" placeholder="Your name" required />
            </div>
            <div className="input-group">
              <label>Email</label>
              <input type="email" name="email" placeholder="your@email.com" required />
            </div>
            <div className="input-group">
              <label>Message</label>
              <textarea name="message" placeholder="Enter your message here..." required></textarea>
            </div>
            <button
              type="submit"
              className="submit-btn"
              disabled={isSubmitting}
              style={{
                opacity: isSubmitting ? 0.7 : 1,
                cursor: isSubmitting ? 'not-allowed' : 'pointer',
                transform: isSubmitting ? 'none' : undefined
              }}
            >
              {isSubmitting ? "Sending..." : "Submit Form"}
            </button>
          </form>
        </div>

        <style>{`
          .contact-section {
            padding: 160px 20px 80px 20px;
            background: linear-gradient(180deg, #ffffff 0%, #f8f9fc 100%);
            min-height: 100vh;
            display: flex;
            align-items: flex-start;
            justify-content: center;
            box-sizing: border-box;
          }
          .contact-container {
            max-width: 600px;
            width: 100%;
          }
          .contact-header {
            text-align: center;
            margin-bottom: 40px;
          }
          .contact-accent-line {
            width: 50px;
            height: 3px;
            background: linear-gradient(90deg, #F97316, #FF6B35);
            margin: 0 auto 25px;
            border-radius: 2px;
          }
          .contact-title {
            font-size: clamp(1.8rem, 4vw, 2.5rem);
            font-weight: 700;
            color: #1a1a2e;
            margin-bottom: 12px;
            letter-spacing: -0.02em;
          }
          .contact-subtitle {
            color: rgba(26, 26, 46, 0.6);
            font-size: 1rem;
            line-height: 1.6;
          }
          .contact-form {
            background: #ffffff;
            border-radius: 20px;
            padding: 40px;
            border: 1px solid rgba(249, 115, 22, 0.1);
            box-shadow: 0 10px 50px rgba(249, 115, 22, 0.08);
          }
          .input-group {
            margin-bottom: 20px;
          }
          .input-group label {
            display: block;
            color: rgba(26, 26, 46, 0.8);
            font-size: 0.9rem;
            font-weight: 500;
            margin-bottom: 8px;
            letter-spacing: 0.02em;
          }
          .input-group input,
          .input-group textarea {
            width: 100%;
            padding: 14px 18px;
            background: #f8f9fc;
            border: 1px solid rgba(249, 115, 22, 0.15);
            border-radius: 10px;
            color: #1a1a2e;
            font-size: 1rem;
            outline: none;
            transition: all 0.3s ease;
            box-sizing: border-box;
            font-family: inherit;
          }
          .input-group input:focus,
          .input-group textarea:focus {
            border: 1px solid rgba(249, 115, 22, 0.5);
            box-shadow: 0 0 20px rgba(249, 115, 22, 0.1);
          }
          .input-group textarea {
            min-height: 120px;
            resize: vertical;
          }
          .submit-btn {
            width: 100%;
            padding: 16px 36px;
            background: linear-gradient(135deg, #F97316, #FF6B35);
            color: #ffffff;
            font-size: 1rem;
            font-weight: 600;
            border: none;
            border-radius: 10px;
            cursor: pointer;
            letter-spacing: 0.05em;
            box-shadow: 0 10px 40px rgba(249, 115, 22, 0.3);
            margin-top: 10px;
            transition: transform 0.2s, box-shadow 0.2s;
          }
          .submit-btn:hover {
            transform: scale(1.02);
            box-shadow: 0 15px 50px rgba(249, 115, 22, 0.5);
          }
          .success-box {
            background: rgba(34, 197, 94, 0.1);
            border: 1px solid rgba(34, 197, 94, 0.3);
            border-radius: 10px;
            padding: 16px;
            text-align: center;
            margin-bottom: 20px;
          }
          .success-text {
            color: #22c55e;
            font-size: 0.95rem;
            font-weight: 500;
            margin: 0;
          }
          .error-box {
            background: rgba(239, 68, 68, 0.1);
            border: 1px solid rgba(239, 68, 68, 0.3);
            border-radius: 10px;
            padding: 16px;
            text-align: center;
            margin-bottom: 20px;
          }
          .error-text {
            color: #ef4444;
            font-size: 0.95rem;
            font-weight: 500;
            margin: 0;
          }
          @media (max-width: 768px) {
            .contact-section {
              padding: 120px 16px 60px 16px;
            }
            .contact-form {
              padding: 25px 20px;
            }
          }
          @media (max-width: 480px) {
            .contact-section {
              padding: 110px 12px 50px 12px;
            }
            .contact-form {
              padding: 20px 16px;
            }
          }
        `}</style>
      </div>
      <Footer />
    </>
  );
}
