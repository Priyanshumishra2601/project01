import { useState, type FormEvent } from 'react';
import toast from 'react-hot-toast';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: '',
  });

  const [isSubmitting, setIsSubmitting] = useState(false);

  // Email validation regex
  const isValidEmail = (email: string): boolean => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  };

  // Form validation
  const validateForm = (): boolean => {
    // Check if required fields are empty
    if (!formData.name.trim()) {
      toast.error('Name is required', {
        duration: 3000,
        position: 'top-center',
      });
      return false;
    }

    if (!formData.email.trim()) {
      toast.error('Email is required', {
        duration: 3000,
        position: 'top-center',
      });
      return false;
    }

    if (!isValidEmail(formData.email)) {
      toast.error('Please enter a valid email address', {
        duration: 3000,
        position: 'top-center',
      });
      return false;
    }

    if (!formData.message.trim()) {
      toast.error('Message is required', {
        duration: 3000,
        position: 'top-center',
      });
      return false;
    }

    return true;
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    
    // Validate form
    if (!validateForm()) {
      return;
    }

    setIsSubmitting(true);

    // Show loading toast
    const loadingToast = toast.loading('Submitting your message...', {
      position: 'top-center',
    });

    try {
      const response = await fetch('https://vernanbackend.ezlab.in/api/contact-us/', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          phone: formData.phone,
          message: formData.message,
        }),
      });

      // Dismiss loading toast
      toast.dismiss(loadingToast);

      if (response.ok) {
        const data = await response.json();
        console.log('Form submitted successfully:', data);
        
        // Show success toast
        toast.success('Form Submitted Successfully! We will get back to you soon.', {
          duration: 5000,
          position: 'top-center',
          icon: '✅',
        });
        
        // Reset form after successful submission
        setFormData({
          name: '',
          email: '',
          phone: '',
          message: '',
        });
      } else {
        const errorData = await response.json().catch(() => ({}));
        const errorMessage = errorData.message || 'Failed to submit form. Please try again.';
        
        // Show error toast
        toast.error(errorMessage, {
          duration: 4000,
          position: 'top-center',
        });
      }
    } catch (error) {
      console.error('Error submitting form:', error);
      
      // Dismiss loading toast
      toast.dismiss(loadingToast);
      
      // Show network error toast
      toast.error('Network error. Please check your connection and try again.', {
        duration: 4000,
        position: 'top-center',
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  return (
    <div className="w-full xl:w-screen min-h-screen xl:h-screen shrink-0">
      <div
        style={{ backgroundRepeat: 'repeat', backgroundSize: 'cover' }}
        className="w-full h-full overflow-auto relative scrollbar-hide"
      >
        <div className="relative min-h-screen xl:h-screen w-full flex flex-col xl:flex-row items-center justify-center xl:justify-between px-5 md:px-12 xl:px-24 2xl:px-48 py-12 xl:py-0 containe_class-end shadow-2xl z-20">
          <img
            alt="MandalaBG1"
            loading="lazy"
            width="1080"
            height="1080"
            decoding="async"
            className="absolute w-[300px] 2xl:w-[400px] top-0 right-0 z-0 pointer-events-none"
            style={{ color: 'transparent' }}
            src="https://d1rfnlu736lxx1.cloudfront.net/vernan-films/Contact/MandalaTop.png"
          />
          <img
            alt="MandalaBG1"
            loading="lazy"
            width="1080"
            height="1080"
            decoding="async"
            className="absolute w-[300px] 2xl:w-[400px] bottom-0 left-0 z-0 pointer-events-none"
            style={{ color: 'transparent' }}
            src="https://d1rfnlu736lxx1.cloudfront.net/vernan-films/Contact/MandalaBottom.png"
          />
          <div className="flex flex-col xl:flex-row items-center justify-center gap-8 xl:gap-48 2xl:gap-72 z-10 w-full">
            <p
              className="font-instrument text-charcol text-fs-14 md:text-fs-16 xl:text-fs-18 2xl:text-fs-24 w-full xl:w-1/2 text-center xl:text-left"
              style={{ transform: 'translateX(0)' }}
            >
              Whether you have an idea, a question, or simply want to explore how we can work
              together, we're just a message away.<br />
              Let's catch up over coffee. <br />
              Great stories always begin with a good conversation
            </p>
            <div className="w-full xl:w-1/2 flex flex-col text-center gap-3 xl:scale-[0.8] 2xl:scale-100">
              <h2 className="font-halant text-charcol text-fs-24 md:text-fs-32 2xl:text-fs-40">
                Join the Story
              </h2>
              <p className="font-instrument text-charcol text-fs-14 md:text-fs-16 xl:text-fs-18 2xl:text-fs-24">
                Ready to bring your vision to life? Let's talk.
              </p>
              <form className="flex flex-col gap-5 mt-6 md:mt-10 2xl:mt-20 w-full" onSubmit={handleSubmit}>
                <div>
                  <input
                    type="text"
                    placeholder="Your name*"
                    className="w-full p-3 rounded-sm font-instrument border border-light-gray focus:outline-border focus:border-primary"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    disabled={isSubmitting}
                  />
                </div>
                <div>
                  <input
                    type="email"
                    placeholder="Your email*"
                    className="w-full p-3 rounded-sm font-instrument border border-light-gray focus:outline-border focus:border-primary"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    disabled={isSubmitting}
                  />
                </div>
                <div>
                  <input
                    type="text"
                    placeholder="Phone"
                    className="w-full p-3 rounded-sm font-instrument border border-light-gray focus:outline-border focus:border-primary"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    disabled={isSubmitting}
                  />
                </div>
                <div>
                  <textarea
                    placeholder="Your message*"
                    name="message"
                    className="w-full p-3 rounded-sm h-[120px] resize-none font-instrument border border-light-gray focus:outline-border focus:border-primary"
                    value={formData.message}
                    onChange={handleChange}
                    disabled={isSubmitting}
                  ></textarea>
                </div>
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className={`w-fit self-center font-instrument text-white text-fs-18 px-4 py-3 rounded-full transition-colors ${
                    isSubmitting
                      ? 'bg-gray-400 cursor-not-allowed'
                      : 'bg-[#F15D2B] hover:bg-orange-600'
                  }`}
                >
                  {isSubmitting ? 'Submitting...' : 'Submit'}
                </button>
              </form>
              <div className="flex flex-row gap-5 items-center mt-10 2xl:mt-20 self-center">
                <a href="mailto:vernita@varnanfilms.co.in">
                  <p className="font-halant text-primary text-fs-16 font-bold">
                    vernita@varnanfilms.co.in
                  </p>
                </a>
                <div className="w-px h-10 bg-primary"></div>
                <a href="tel:+919873684567">
                  <p className="font-halant text-primary text-fs-16 font-bold">
                    +91 98736 84567
                  </p>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;

