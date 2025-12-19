
import React from 'react';
import timelineData from '../data/projects';

const Timeline = () => {
    return (
        <section id="experience" className="py-5" style={{ backgroundColor: '#181818' }}>
            <div className="container py-5">
                <h2 className="display-4 fw-bold text-center text-white mb-5"><span className="gradient-text">Experience & Education</span></h2>

                <div className="row justify-content-center">
                    <div className="col-lg-8">
                        <div className="timeline position-relative">
                            {/* Vertical Line */}
                            <div className="position-absolute start-0 top-0 bottom-0 ms-4 border-start border-secondary border-2"></div>

                            {timelineData.map((item, index) => (
                                <div key={index} className="position-relative ps-4 ps-md-5 mb-5">
                                    {/* Dot */}
                                    <div className="position-absolute start-0 top-0 mt-1 ms-3 translate-middle-x bg-primary rounded-circle" style={{ width: '16px', height: '16px', border: '3px solid #181818' }}></div>

                                    <div className="card bg-dark border-secondary hover-scale ms-2 ms-md-0">
                                        <div className="card-body">
                                            <span className="badge bg-primary mb-2">{item.year}</span>
                                            <h6 className="card-subtitle mb-2 text-white fw-bold">{item.company}</h6>
                                            <h5 className="card-title text-white ">{item.title}</h5>

                                            <p className="card-text text-secondary">{item.description}</p>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Timeline;
