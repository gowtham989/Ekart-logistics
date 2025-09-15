import React from "react";

const Contactus = () => {
    return (
        <div className="container mt-5">
            <h2 className="mb-4 text-center">Contact Us</h2>
            <div className="row">
                <div className="col-md-6 mb-4">
                    <div className="card p-4">
                        <h5>Contact Details</h5>
                        <p>
                            <strong>Address:</strong> 123 Ekart Street, Logistics City, 560001
                        </p>
                        <p>
                            <strong>Email:</strong> support@ekart.com
                        </p>
                        <p>
                            <strong>Phone:</strong> +91 98765 43210
                        </p>
                        <p>
                            <strong>Working Hours:</strong> Mon-Fri, 9:00 AM - 6:00 PM
                        </p>
                    </div>
                </div>
                <div className="col-md-6 mb-4">
                    <div className="card p-4">
                        <h5>Send Us a Message</h5>
                        <form>
                            <div className="mb-3">
                                <label htmlFor="name" className="form-label">Name</label>
                                <input type="text" className="form-control" id="name" placeholder="Your Name" />
                            </div>
                            <div className="mb-3">
                                <label htmlFor="email" className="form-label">Email</label>
                                <input type="email" className="form-control" id="email" placeholder="Your Email" />
                            </div>
                            <div className="mb-3">
                                <label htmlFor="message" className="form-label">Message</label>
                                <textarea className="form-control" id="message" rows="4" placeholder="Your Message"></textarea>
                            </div>
                            <button type="submit" className="btn btn-primary w-100">Send</button>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Contactus;