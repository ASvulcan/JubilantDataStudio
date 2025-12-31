import{G as u,u as f,j as e,m as t}from"./ui-pahkfLYj.js";import{r as m}from"./vendor-DKeh2Sq1.js";import{a as g,b,c as j,d as y}from"./index-meg14V5i.js";import{u as N}from"./index-y5P2OlUk.js";import"./utils-Dhw3rTjO.js";function v(o){return u({attr:{role:"img",viewBox:"0 0 24 24"},child:[{tag:"path",attr:{d:"M18.901 1.153h3.68l-8.04 9.19L24 22.846h-7.406l-5.8-7.584-6.638 7.584H.474l8.6-9.83L0 1.154h7.594l5.243 6.932ZM17.61 20.644h2.039L6.486 3.24H4.298Z"},child:[]}]})(o)}const w=[{Icon:g,label:"Facebook",href:"#",color:"#1877F2"},{Icon:v,label:"X",href:"https://x.com/jubilant_studio",color:"#000000"},{Icon:b,label:"Instagram",href:"#",color:"#E4405F"},{Icon:j,label:"LinkedIn",href:"#",color:"#0077B5"},{Icon:y,label:"WhatsApp",href:"#",color:"#25D366"}],k=[{name:"Home",sectionId:"home",index:0},{name:"Our Expertise",sectionId:"expertise",index:2},{name:"Contact",sectionId:"contact",index:3}];function F(){const o=m.useRef(null),a=f(o,{once:!0,margin:"-50px"}),{scrollToSection:x,scrollToIndex:i}=N(),c={hidden:{opacity:0},visible:{opacity:1,transition:{staggerChildren:.1,delayChildren:.2}}},l={hidden:{opacity:0,y:30},visible:{opacity:1,y:0,transition:{duration:.6,ease:[.25,.46,.45,.94]}}},p=s=>{i(s)};return e.jsxs("footer",{ref:o,className:"footer",children:[e.jsx("div",{className:"footer-glow-orb"}),e.jsxs(t.div,{className:"footer-container",variants:c,initial:"hidden",animate:a?"visible":"hidden",children:[e.jsxs("div",{className:"footer-grid",children:[e.jsxs(t.div,{className:"footer-column",variants:l,children:[e.jsx("h5",{className:"footer-heading",children:"Connect With Us"}),e.jsx("p",{className:"footer-text",children:"Follow us on social media for the latest updates and insights."}),e.jsx("div",{className:"footer-social-container",children:w.map(({Icon:s,label:r,href:n,color:d},h)=>e.jsx(t.a,{href:n,"aria-label":r,title:r,target:n&&n.startsWith("http")?"_blank":void 0,rel:n&&n.startsWith("http")?"noopener noreferrer":void 0,className:"footer-social-icon",style:{color:d},whileHover:{backgroundColor:d,color:"#ffffff",borderColor:d,scale:1.1},whileTap:{scale:.95},initial:{opacity:0,scale:0},animate:a?{opacity:1,scale:1}:{},transition:{delay:.3+h*.1},children:e.jsx(s,{size:24,"aria-hidden":!0,focusable:!1})},r))})]}),e.jsxs(t.div,{className:"footer-column",variants:l,children:[e.jsx("h5",{className:"footer-heading",children:"Quick Links"}),e.jsx("ul",{className:"footer-link-list",children:k.map((s,r)=>e.jsx(t.li,{initial:{opacity:0,x:-20},animate:a?{opacity:1,x:0}:{},transition:{delay:.4+r*.1},children:e.jsx("button",{onClick:()=>p(s.index),className:"footer-link",children:e.jsxs(t.span,{className:"footer-link-content",whileHover:{color:"#F97316",x:8},transition:{duration:.2},style:{display:"flex",alignItems:"center",gap:"10px"},children:[e.jsx("span",{className:"footer-link-dot"}),s.name]})})},s.sectionId))})]}),e.jsxs(t.div,{className:"footer-column",variants:l,children:[e.jsx("h5",{className:"footer-heading",children:"Contact"}),e.jsxs("ul",{className:"footer-link-list",children:[e.jsx("li",{className:"footer-contact-email",children:e.jsx(t.span,{whileHover:{color:"#F97316"},style:{cursor:"pointer"},children:"info@jubilantds.co.in"})}),e.jsx("li",{className:"footer-contact-email",children:e.jsx(t.span,{whileHover:{color:"#F97316"},style:{cursor:"pointer"},children:"jubilantdatastudio@gmail.com"})})]}),e.jsxs(t.div,{className:"footer-cta-box",whileHover:{border:"1px solid rgba(249, 115, 22, 0.3)",boxShadow:"0 8px 30px rgba(249, 115, 22, 0.12)"},children:[e.jsx("p",{className:"footer-cta-text",children:"Ready to transform your data into impact?"}),e.jsx(t.a,{href:"mailto:Jubilantdatastudio@gmail.com",className:"footer-cta-button",whileHover:{x:5},style:{textDecoration:"none"},children:"Let's talk →"})]})]})]}),e.jsx(t.div,{className:"footer-bottom",initial:{opacity:0},animate:a?{opacity:1}:{},transition:{delay:.8},children:e.jsxs("p",{children:["© ",new Date().getFullYear()," Jubilant Data Studio. All rights reserved."]})})]})]})}function H(){const[o,a]=m.useState(""),x=async i=>{i.preventDefault(),a("Sending....");const c=new FormData(i.target);c.append("access_key","66ec5f9e-38c2-4fc3-a20b-96fa1e15e0fd"),(await(await fetch("https://api.web3forms.com/submit",{method:"POST",body:c})).json()).success?(a("Form Submitted Successfully"),i.target.reset()):a("Error")};return e.jsxs(e.Fragment,{children:[e.jsxs("div",{className:"contact-section",children:[e.jsxs("div",{className:"contact-container",children:[e.jsxs("div",{className:"contact-header",children:[e.jsx("div",{className:"contact-accent-line"}),e.jsx("h2",{className:"contact-title",children:"Contact Us"}),e.jsx("p",{className:"contact-subtitle",children:"Let's discuss how we can help transform your data into actionable insights."})]}),o==="Form Submitted Successfully"&&e.jsx("div",{className:"success-box",children:e.jsx("p",{className:"success-text",children:"Thank you! Your message has been sent successfully."})}),o==="Error"&&e.jsx("div",{className:"error-box",children:e.jsx("p",{className:"error-text",children:"Failed to send message. Please try again."})}),e.jsxs("form",{onSubmit:x,className:"contact-form",children:[e.jsxs("div",{className:"input-group",children:[e.jsx("label",{children:"Name"}),e.jsx("input",{type:"text",name:"name",placeholder:"Your name",required:!0})]}),e.jsxs("div",{className:"input-group",children:[e.jsx("label",{children:"Email"}),e.jsx("input",{type:"email",name:"email",placeholder:"your@email.com",required:!0})]}),e.jsxs("div",{className:"input-group",children:[e.jsx("label",{children:"Message"}),e.jsx("textarea",{name:"message",placeholder:"Enter your message here...",required:!0})]}),e.jsx("button",{type:"submit",className:"submit-btn",children:"Submit Form"})]})]}),e.jsx("style",{children:`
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
        `})]}),e.jsx(F,{})]})}export{H as default};
