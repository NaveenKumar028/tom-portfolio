import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FaCloudUploadAlt, FaEye, FaFilePdf } from 'react-icons/fa';

const Resume = () => {
    const [resumeFile, setResumeFile] = useState(null);
    const [previewUrl, setPreviewUrl] = useState(null);

    const handleFileChange = (e) => {
        const file = e.target.files[0];
        if (file) {
            setResumeFile(file);
            // Create a fake local URL for preview
            const url = URL.createObjectURL(file);
            setPreviewUrl(url);
        }
    };

    const handleViewResume = () => {
        if (previewUrl) {
            window.open(previewUrl, '_blank');
        } else {
            alert("Please upload a resume first!");
        }
    };

    return (
        <section id="resume" className="py-5" style={{ backgroundColor: '#1a1a1a' }}>
            <div className="container py-5">
                <h2 className="display-4 fw-bold text-center text-white mb-5">
                    <span className="gradient-text">Resume</span>
                </h2>

                <div className="row justify-content-center">
                    <div className="col-md-8 col-lg-6">
                        <motion.div
                            className="card bg-dark border-secondary p-4 text-center"
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5 }}
                        >
                            <div className="mb-4">
                                <FaFilePdf className="text-danger display-1 mb-3" />
                                <h3 className="text-white">Upload Your Resume</h3>
                                <p className="text-muted">Upload a PDF to preview and share.</p>
                            </div>

                            <div className="d-grid gap-3">
                                <div className="position-relative">
                                    <input
                                        type="file"
                                        accept=".pdf"
                                        className="form-control visually-hidden"
                                        id="resumeUpload"
                                        onChange={handleFileChange}
                                    />
                                    <label
                                        htmlFor="resumeUpload"
                                        className="btn btn-outline-primary w-100 py-3 dashed-border"
                                        style={{ borderStyle: 'dashed', borderWidth: '2px' }}
                                    >
                                        <FaCloudUploadAlt className="me-2 fs-4" />
                                        {resumeFile ? resumeFile.name : "Choose PDF File"}
                                    </label>
                                </div>

                                {resumeFile && (
                                    <motion.button
                                        className="btn btn-success btn-lg w-100"
                                        onClick={handleViewResume}
                                        initial={{ opacity: 0 }}
                                        animate={{ opacity: 1 }}
                                    >
                                        <FaEye className="me-2" /> View Resume
                                    </motion.button>
                                )}
                            </div>
                        </motion.div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Resume;
