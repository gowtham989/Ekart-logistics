import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";

const services = [
    {
        title: "Express Delivery",
        description: "Fast and reliable delivery service across the country.",
        icon: "bi bi-truck",
    },
    {
        title: "Warehousing",
        description: "Secure and spacious warehousing solutions for your goods.",
        icon: "bi bi-box-seam",
    },
    {
        title: "Order Tracking",
        description: "Real-time tracking for all your shipments.",
        icon: "bi bi-search",
    },
    {
        title: "Reverse Logistics",
        description: "Efficient returns and reverse logistics management.",
        icon: "bi bi-arrow-repeat",
    },
];

function Ourservices() {
    return (
        <div className="container py-5">
            <h2 className="text-center mb-4">Our Services</h2>
            <div className="row">
                {services.map((service, idx) => (
                    <div className="col-md-6 col-lg-3 mb-4" key={idx}>
                        <div className="card h-100 text-center shadow-sm">
                            <div className="card-body">
                                <i className={`${service.icon} display-4 mb-3 text-primary`}></i>
                                <h5 className="card-title">{service.title}</h5>
                                <p className="card-text">{service.description}</p>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}

export default Ourservices;