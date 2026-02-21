import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { signupStyles } from '../assets/dummyStyles'
import { Link } from 'react-router-dom'
import { FaArrowLeft, FaCheck, FaEnvelope, FaEye, FaEyeSlash, FaLock, FaUser } from 'react-icons/fa'

const Signup = () => { 
      const [formData, setFormData] = useState({
        name: "",
        email: '',
        password: '',
        remember: true
      })
      // Fix 1: Initialize showPassword as a boolean instead of an object
      const [showPassword, setShowPassword] = useState(false)
  
      const [showToast, setShowToast] = useState(false)
      const [errors, setErrors] = useState({})
      const navigate = useNavigate();

      useEffect(() => {
        if(showToast) {
          const timer = setTimeout(() => {
            setShowToast(false)
            navigate("/login")
          }, 2000)
          return () => clearTimeout(timer)
        }
      }, [showToast, navigate]) 

      // Fix 2: Correct handleChange function syntax
      const handleChange = (e) => {
        const { name, value, type, checked } = e.target;
        setFormData(prev => ({
          ...prev,
          [name]: type === 'checkbox' ? checked : value,
        }))

        if(errors[name]) {
          setErrors(prev => ({...prev, [name]: ''}))
        }
      }

      const validate = () => {
          const newErrors = {};
          if(!formData.name.trim()) newErrors.name = 'Name is required';
          if(!formData.email.trim()) newErrors.email = 'Email is required';
          else if (!/\S+@\S+\.\S+/.test(formData.email)) newErrors.email = 'Invalid email format';
          if(!formData.password) newErrors.password = 'Password is required';

          setErrors(newErrors);
          return Object.keys(newErrors).length === 0;
      };

      const handleSubmit = (e) => {
        e.preventDefault();
        if(validate()) {
          setShowToast(true)
        }
      }

      // Fix 3: Simplify password visibility toggle
      const togglePasswordVisibility = () => {
        setShowPassword(prev => !prev)
      }

      return (
        <div className={signupStyles.page}>
          {/* ...existing code... */}

          <form onSubmit={handleSubmit} className={signupStyles.form}>
            <div className={signupStyles.inputContainer}>
              <FaUser className={signupStyles.inputIcon}/>
              <input 
                type="text" 
                name="name" 
                value={formData.name} 
                onChange={handleChange} 
                placeholder="Full Name" 
                required 
                className={signupStyles.input}
              />
              {errors.name && <p className={signupStyles.error}>{errors.name}</p>} 
            </div>

            <div className={signupStyles.inputContainer}>
              <FaEnvelope className={signupStyles.inputIcon}/>
              <input 
                type="email" 
                name="email" 
                value={formData.email} 
                onChange={handleChange} 
                placeholder="Email Address" 
                required 
                className={signupStyles.input}
              />
              {errors.email && <p className={signupStyles.error}>{errors.email}</p>} 
            </div>

            <div className={signupStyles.inputContainer}>
              <FaLock className={signupStyles.inputIcon}/>
              <input 
                type={showPassword ? 'text' : 'password'}
                name="password" 
                value={formData.password} 
                onChange={handleChange} 
                placeholder="Password" 
                required 
                className={signupStyles.passwordInput}
              />
              <button 
                type="button" 
                onClick={togglePasswordVisibility} 
                className={signupStyles.toggleButton}
                aria-label={showPassword ? 'Hide password' : 'Show Password'}
              > 
                {showPassword ? <FaEyeSlash/> : <FaEye/>}
              </button>
              {errors.password && <p className={signupStyles.error}>{errors.password}</p>} 
            </div>
  
            <div className={signupStyles.termsContainer}>
              <label className={signupStyles.termsLabel}>
                <input 
                  type="checkbox" 
                  name="remember" 
                  checked={formData.remember} 
                  onChange={handleChange} 
                  className={signupStyles.termsCheckbox} 
                  required
                />
                I agree to the Terms and Conditions
              </label>
            </div>

            <button type="submit" className={signupStyles.submitButton}>
              Sign Up
            </button>
          </form>

         
           {/* <p className={signupStyles.siginText}>
          Already have an account?{' '}  
          <Link to='/login' className={signupStyles.signinLink}>
          Sign In
          </Link> 
          </p> */}
          {/* ...rest of the existing code... */}
        </div>
      )
}

export default Signup
