// ...existing code...
import React, { useState } from 'react'
import contactStyles from '../assets/dummyStyles'
import { FaComment, FaEnvelope, FaPaperPlane, FaPhone, FaTag, FaUser, FaCheck } from 'react-icons/fa';

const ContactUS = () => {

 const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: ''
  });
  const [showToast, setShowToast] = useState(false);

  const whatsappNumber = '08108230678'

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }))
  }

const handleSubmit = (e) => {
  e.preventDefault();
  const{name, email, phone, subject, message} = formData;
  if(!name || !email || !phone || !subject || !message) {
    alert('Please fill all fields')
    return;
  }

  const text = 
      `Name: ${name}\n` +
      `Email: ${email}\n` +
      `Phone: ${phone}\n` +
      `Subject: ${subject}\n` +
      `Message: ${message}`;

    // Open WhatsApp Web with pre-filled message
    const url = 
      `https://web.whatsapp.com/send?phone=${whatsappNumber}&text=${encodeURIComponent(text)}`;
    window.open(url, '_blank');

    setShowToast(true)
    setTimeout(() => setShowToast(false), 2000)
    setFormData({ name: '',
    email: '',
    phone: '',
    subject: '',
    message: ''})
}

    return(
        <div className={contactStyles.pageContainer}>
          {showToast && (
            <div className='toast-notification'>
              <div className={contactStyles.toast}>
                <FaCheck className='mr-2'/>
                Message opened in WhatsApp!
              </div>
            </div>
          )}

          <div className={contactStyles.centeredContainer}>
            <div className={contactStyles.headingContainer}>
            <h1 className={contactStyles.heading}>
              Contact FreshGrocers
            </h1>

            <div className={contactStyles.divider}>

            </div>
            <br />

            <div className={contactStyles.contactFormContainer}>
            <div className='absolute  inset-0 bg-emerald-500 bg-opacity-90 backdrop-blur-sm z-0'>
            {/* ... */}
            </div>
            </div>

            <form onSubmit={handleSubmit} className={contactStyles.form}>
                 <div className={contactStyles.formField}>
            <div className={contactStyles.inputContainer}>
              <div className={contactStyles.inputIconContainer}>
              <FaUser className={contactStyles.inputIcon}/>
              </div>
              <input type="text" id='name' name='name' value={formData.name} onChange={handleChange} className={contactStyles.formInput} placeholder='Mr Kunle' required/>
            </div>
            </div>


            <div className={contactStyles.formField}>
            <div className={contactStyles.inputContainer}>
              <div className={contactStyles.inputIconContainer}>
              <FaEnvelope className={contactStyles.inputIcon}/>
              </div>
              <input type="email" id='email' name='email' value={formData.email} onChange={handleChange} className={contactStyles.formInput} placeholder='Bolexexample.com' required/>
            </div>
            </div>


            
            <div className={contactStyles.formField}>
            <div className={contactStyles.inputContainer}>
              <div className={contactStyles.inputIconContainer}>
              <FaPhone className={contactStyles.inputIcon}/>
              </div>
              <input type="tel" id='phone' name='phone' value={formData.phone} onChange={handleChange} className={contactStyles.formInput} placeholder='(+234) 37262008' required/>
            </div>
            </div>


            
            <div className={contactStyles.formField}>
            <div className={contactStyles.inputContainer}>
              <div className={contactStyles.inputIconContainer}>
              <FaTag className={contactStyles.inputIcon}/>
              </div>
              <input type="text" id='subject' name='subject' value={formData.subject} onChange={handleChange} className={contactStyles.formInput} placeholder='Order Inquiry' required/>
            </div>
            </div>

              <div className={contactStyles.formField}>
            <div className={contactStyles.inputContainer}>
              <div className={contactStyles.inputIconContainer}>
              <FaComment className={contactStyles.inputIcon}/>
              </div>
             <textarea name="message" id="message" rows="5" value={formData.message} onChange={handleChange} className={contactStyles.formTextarea} placeholder='Type your message... here' required></textarea>
            </div>
            </div>

            <button type='submit' className={contactStyles.submitButton}>
            <span className={contactStyles.submitButtonText}>
              Send Message
            </span>
            <FaPaperPlane className='h-5 w-5 text-black'/>
            </button>
            </form>
            </div>
          </div>

          <style>
            {contactStyles.customCSS}
          </style>
        </div>
    )
}
export default ContactUS
// ...existing code...




// ...existing code...
// import React, { useState } from 'react'
// import contactStyles from '../assets/dummyStyles'
// import { FaComment, FaEnvelope, FaPaperPlane, FaPhone, FaTag, FaUser, FaCheck } from 'react-icons/fa';

// const ContactUS = () => {

//  const [formData, setFormData] = useState({
//     name: '',
//     email: '',
//     phone: '',
//     subject: '',
//     message: ''
//   });
//   const [showToast, setShowToast] = useState(false);

//   const backendBase = process.env.REACT_APP_API_URL || 'http://localhost:5000';

//   const handleChange = (e) => {
//     const { name, value } = e.target;
//     setFormData(prev => ({ ...prev, [name]: value }))
//   }

// const handleSubmit = async (e) => {
//   e.preventDefault();
//   const{name, email, phone, subject, message} = formData;
//   if(!name || !email || !phone || !subject || !message) {
//     alert('Please fill all fields')
//     return;
//   }

//   try {
//     const res = await fetch(`${backendBase}/api/contact`, {
//       method: 'POST',
//       headers: { 'Content-Type': 'application/json' },
//       body: JSON.stringify({ name, email, phone, subject, message })
//     });
//     if (!res.ok) {
//       const err = await res.json();
//       throw new Error(err.message || 'Failed to save contact');
//     }

//     // Open WhatsApp (optional)
//     const whatsappNumber = '08108230678';
//     const text = `Name: ${name}\nEmail: ${email}\nPhone: ${phone}\nSubject: ${subject}\nMessage: ${message}`;
//     const url = `https://web.whatsapp.com/send?phone=${whatsappNumber}&text=${encodeURIComponent(text)}`;
//     window.open(url, '_blank');

//     setShowToast(true);
//     setTimeout(() => setShowToast(false), 2000);
//     setFormData({ name: '', email: '', phone: '', subject: '', message: '' });
//   } catch (err) {
//     console.error(err);
//     alert('Could not submit form: ' + err.message);
//   }
// }

//     return(
//         <div className={contactStyles.pageContainer}>
//           {showToast && (
//             <div className='toast-notification'>
//               <div className={contactStyles.toast}>
//                 <FaCheck className='mr-2'/>
//                 Message opened in WhatsApp!
//               </div>
//             </div>
//           )}

//           <div className={contactStyles.centeredContainer}>
//             <div className={contactStyles.headingContainer}>
//             <h1 className={contactStyles.heading}>
//               Contact FreshGrocers
//             </h1>

//             <div className={contactStyles.divider}></div>
//             <br />

//             <div className={contactStyles.contactFormContainer}>
//               <div className='absolute inset-0 bg-emerald-500 bg-opacity-90 backdrop-blur-sm z-0'></div>
//             </div>

//             <form onSubmit={handleSubmit} className={contactStyles.form}>
//               {/* inputs unchanged */}
//               <div className={contactStyles.formField}>
//                 <div className={contactStyles.inputContainer}>
//                   <div className={contactStyles.inputIconContainer}><FaUser className={contactStyles.inputIcon}/></div>
//                   <input type="text" id='name' name='name' value={formData.name} onChange={handleChange} className={contactStyles.formInput} placeholder='Mr Kunle' required/>
//                 </div>
//               </div>

//               <div className={contactStyles.formField}>
//                 <div className={contactStyles.inputContainer}>
//                   <div className={contactStyles.inputIconContainer}><FaEnvelope className={contactStyles.inputIcon}/></div>
//                   <input type="email" id='email' name='email' value={formData.email} onChange={handleChange} className={contactStyles.formInput} placeholder='you@example.com' required/>
//                 </div>
//               </div>

//               <div className={contactStyles.formField}>
//                 <div className={contactStyles.inputContainer}>
//                   <div className={contactStyles.inputIconContainer}><FaPhone className={contactStyles.inputIcon}/></div>
//                   <input type="tel" id='phone' name='phone' value={formData.phone} onChange={handleChange} className={contactStyles.formInput} placeholder='(+234) 37262008' required/>
//                 </div>
//               </div>

//               <div className={contactStyles.formField}>
//                 <div className={contactStyles.inputContainer}>
//                   <div className={contactStyles.inputIconContainer}><FaTag className={contactStyles.inputIcon}/></div>
//                   <input type="text" id='subject' name='subject' value={formData.subject} onChange={handleChange} className={contactStyles.formInput} placeholder='Order Inquiry' required/>
//                 </div>
//               </div>

//               <div className={contactStyles.formField}>
//                 <div className={contactStyles.inputContainer}>
//                   <div className={contactStyles.inputIconContainer}><FaComment className={contactStyles.inputIcon}/></div>
//                   <textarea name="message" id="message" rows="5" value={formData.message} onChange={handleChange} className={contactStyles.formTextarea} placeholder='Type your message... here' required></textarea>
//                 </div>
//               </div>

//               <button type='submit' className={contactStyles.submitButton}>
//                 <span className={contactStyles.submitButtonText}>Send Message</span>
//                 <FaPaperPlane className='h-5 w-5 text-black'/>
//               </button>
//             </form>
//             </div>
//           </div>

//           <style>{contactStyles.customCSS}</style>
//         </div>
//     )
// }
// export default ContactUS
// // ...existing code...


















// import React, { useState } from 'react'
// import contactStyles from '../assets/dummyStyles'
// import { FaComment, FaEnvelope, FaPaperPlane, FaPhone, FaTag, FaUser, FaCheck } from 'react-icons/fa';

// const ContactUS = () => {

//  const [formData, setFormData] = useState({
//     name: '',
//     email: '',
//     phone: '',
//     subject: '',
//     message: ''
//   });
//   const [showToast, setShowToast] = useState(false);
//   const [loading, setLoading] = useState(false);
//   const [toastMessage, setToastMessage] = useState('Message saved!');

//   const backendBase = process.env.REACT_APP_API_URL || 'http://localhost:5000';
//   const whatsappNumber = '08108230678'

//   const handleChange = (e) => {
//     const { name, value } = e.target;
//     setFormData(prev => ({ ...prev, [name]: value }))
//   }

// const handleSubmit = async (e) => {
//   e.preventDefault();
//   const{name, email, phone, subject, message} = formData;
//   if(!name || !email || !phone || !subject || !message) {
//     alert('Please fill all fields')
//     return;
//   }

//   setLoading(true);
//   try {
//     // Save to backend
//     const res = await fetch(`${backendBase}/api/contact`, {
//       method: 'POST',
//       headers: { 'Content-Type': 'application/json' },
//       body: JSON.stringify({ name, email, phone, subject, message })
//     });

//     if (!res.ok) {
//       const err = await res.json();
//       throw new Error(err.message || 'Failed to save contact');
//     }

//     const data = await res.json();
//     console.log('Contact saved:', data);

//     // Open WhatsApp after backend saves
//     const text = 
//       `Name: ${name}\n` +
//       `Email: ${email}\n` +
//       `Phone: ${phone}\n` +
//       `Subject: ${subject}\n` +
//       `Message: ${message}`;

//     const url = 
//       `https://web.whatsapp.com/send?phone=${whatsappNumber}&text=${encodeURIComponent(text)}`;
//     window.open(url, '_blank');

//     setToastMessage('Message saved successfully!');
//     setShowToast(true)
//     setTimeout(() => setShowToast(false), 2000)
//     setFormData({ name: '',
//     email: '',
//     phone: '',
//     subject: '',
//     message: ''})
//   } catch (err) {
//     console.error(err);
//     setToastMessage(`Error: ${err.message}`);
//     setShowToast(true);
//     setTimeout(() => setShowToast(false), 3000);
//   } finally {
//     setLoading(false);
//   }
// }

//     return(
//         <div className={contactStyles.pageContainer}>
//           {showToast && (
//             <div className='toast-notification'>
//               <div className={contactStyles.toast}>
//                 <FaCheck className='mr-2'/>
//                 {toastMessage}
//               </div>
//             </div>
//           )}

//           <div className={contactStyles.centeredContainer}>
//             <div className={contactStyles.headingContainer}>
//             <h1 className={contactStyles.heading}>
//               Contact FreshGrocers
//             </h1>

//             <div className={contactStyles.divider}>

//             </div>
//             <br />

//             <div className={contactStyles.contactFormContainer}>
//             <div className='absolute  inset-0 bg-emerald-500 bg-opacity-90 backdrop-blur-sm z-0'>
//             {/* ... */}
//             </div>
//             </div>

//             <form onSubmit={handleSubmit} className={contactStyles.form}>
//                  <div className={contactStyles.formField}>
//             <div className={contactStyles.inputContainer}>
//               <div className={contactStyles.inputIconContainer}>
//               <FaUser className={contactStyles.inputIcon}/>
//               </div>
//               <input type="text" id='name' name='name' value={formData.name} onChange={handleChange} className={contactStyles.formInput} placeholder='Mr Kunle' required disabled={loading}/>
//             </div>
//             </div>


//             <div className={contactStyles.formField}>
//             <div className={contactStyles.inputContainer}>
//               <div className={contactStyles.inputIconContainer}>
//               <FaEnvelope className={contactStyles.inputIcon}/>
//               </div>
//               <input type="email" id='email' name='email' value={formData.email} onChange={handleChange} className={contactStyles.formInput} placeholder='you@example.com' required disabled={loading}/>
//             </div>
//             </div>


            
//             <div className={contactStyles.formField}>
//             <div className={contactStyles.inputContainer}>
//               <div className={contactStyles.inputIconContainer}>
//               <FaPhone className={contactStyles.inputIcon}/>
//               </div>
//               <input type="tel" id='phone' name='phone' value={formData.phone} onChange={handleChange} className={contactStyles.formInput} placeholder='(+234) 37262008' required disabled={loading}/>
//             </div>
//             </div>


            
//             <div className={contactStyles.formField}>
//             <div className={contactStyles.inputContainer}>
//               <div className={contactStyles.inputIconContainer}>
//               <FaTag className={contactStyles.inputIcon}/>
//               </div>
//               <input type="text" id='subject' name='subject' value={formData.subject} onChange={handleChange} className={contactStyles.formInput} placeholder='Order Inquiry' required disabled={loading}/>
//             </div>
//             </div>

//               <div className={contactStyles.formField}>
//             <div className={contactStyles.inputContainer}>
//               <div className={contactStyles.inputIconContainer}>
//               <FaComment className={contactStyles.inputIcon}/>
//               </div>
//              <textarea name="message" id="message" rows="5" value={formData.message} onChange={handleChange} className={contactStyles.formTextarea} placeholder='Type your message... here' required disabled={loading}></textarea>
//             </div>
//             </div>

//             <button type='submit' className={contactStyles.submitButton} disabled={loading}>
//             <span className={contactStyles.submitButtonText}>
//               {loading ? 'Sending...' : 'Send Message'}
//             </span>
//             <FaPaperPlane className='h-5 w-5 text-black'/>
//             </button>
//             </form>
//             </div>
//           </div>

//           <style>
//             {contactStyles.customCSS}
//           </style>
//         </div>
//     )
// }
// export default ContactUS