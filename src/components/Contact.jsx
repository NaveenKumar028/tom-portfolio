import React, { useState } from 'react';
import { FaEnvelope, FaPhone, FaMapMarkerAlt } from 'react-icons/fa';

const Contact = () => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        message: ''
    });
    const [status, setStatus] = useState('');

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!formData.name || !formData.email || !formData.message) {
            setStatus('Please fill in all fields.');
            return;
        }
        // Simulate sending
        setStatus('Sending...');
        setTimeout(() => {
            setStatus('Message sent successfully! (Demo)');
            setFormData({ name: '', email: '', message: '' });
        }, 1500);
    };

    return (
        <section id="contact" className="py-5" style={{ backgroundColor: '#121212' }}>
            <div className="container py-5">
                <div className="row justify-content-center">
                    <div className="col-lg-8 text-center mb-5">
                        <h2 className="display-4 fw-bold text-white mb-3">Get In Touch</h2>
                        <p className="text-secondary">Have a project in mind or just want to say hi? Feel free to send me a message.</p>
                    </div>
                </div>

                <div className="row justify-content-center">
                    <div className="col-lg-5 mb-5 mb-lg-0">
                        <div className="h-100 d-flex flex-column justify-content-center">
                            <h3 className="text-white mb-4">Contact Info</h3>

                            <div className="d-flex align-items-center mb-4">
                                <div className="bg-dark border border-secondary p-3 rounded-circle me-3 text-primary">
                                    <FaEnvelope className="fs-4" />
                                </div>
                                <div>
                                    <h5 className="text-white mb-1">Email</h5>
                                    <p className="text-secondary mb-0">thamarairavi12@gmail.com</p>
                                </div>
                            </div>

                            <div className="d-flex align-items-center mb-4">
                                <div className="bg-dark border border-secondary p-3 rounded-circle me-3 text-primary">
                                    <FaPhone className="fs-4" />
                                </div>
                                <div>
                                    <h5 className="text-white mb-1">Phone</h5>
                                    <p className="text-secondary mb-0">+91 99439 16874</p>
                                </div>
                            </div>

                            <div className="d-flex align-items-center">
                                <div className="bg-dark border border-secondary p-3 rounded-circle me-3 text-primary">
                                    <FaMapMarkerAlt className="fs-4" />
                                </div>
                                <div>
                                    <h5 className="text-white mb-1">Location</h5>
                                    <p className="text-secondary mb-0">Karaikal, India</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="col-lg-7">
                        <div className="card bg-dark border-secondary p-4">
                            <form onSubmit={handleSubmit}>
                                <div className="mb-3">
                                    <label htmlFor="name" className="form-label text-white">Name</label>
                                    <input
                                        type="text"
                                        className="form-control bg-dark text-white border-secondary"
                                        id="name"
                                        name="name"
                                        value={formData.name}
                                        onChange={handleChange}
                                    />
                                </div>
                                <div className="mb-3">
                                    <label htmlFor="email" className="form-label text-white">Email</label>
                                    <input
                                        type="email"
                                        className="form-control bg-dark text-white border-secondary"
                                        id="email"
                                        name="email"
                                        value={formData.email}
                                        onChange={handleChange}
                                    />
                                </div>
                                <div className="mb-3">
                                    <label htmlFor="message" className="form-label text-white">Message</label>
                                    <textarea
                                        className="form-control bg-dark text-white border-secondary"
                                        id="message"
                                        name="message"
                                        rows="5"
                                        value={formData.message}
                                        onChange={handleChange}
                                    ></textarea>
                                </div>
                                {status && <div className={`alert ${status.includes('success') ? 'alert-success' : 'alert-warning'}`} role="alert">{status}</div>}
                                <div className="d-grid">
                                    <button type="submit" className="btn btn-primary btn-lg">Send Message</button>
                                </div>
                            </form>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Contact;
