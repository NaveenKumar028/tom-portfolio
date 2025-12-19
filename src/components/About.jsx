import React from 'react';

const About = () => {
    return (
        <section id="about" className="py-5 bg-dark text-white">
            <div className="container py-5">
                <div className="row align-items-center">
                    <div className="col-md-6 mb-4 mb-md-0">
                        <h2 className="display-4 fw-bold mb-4"><span className="gradient-text">About Me</span></h2>
                        <p className="lead text-secondary">
                            I am an HR professional with an MSW (HRM) background and hands-on experience in recruitment, payroll coordination, and HR operations. I have worked with corporate HR teams and gained practical exposure through internships and professional roles. I am a quick learner with strong communication skills and a passion for contributing to organizational growth.
                        </p>
                        <p className="text-secondary">
                            I am highly motivated, quick to adapt, and eager to learn. I aim to grow in a dynamic organization where I can contribute effectively to HR operations while continuously developing my professional skills.
                        </p>
                    </div>
                    <div className="col-md-6 text-center">
                        <div className="p-4 border border-secondary rounded-3 d-inline-block custom-card-shadow">
                            <img src="https://via.placeholder.com/400x400?text=Profile" alt="Profile" className="img-fluid rounded" />
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default About;
