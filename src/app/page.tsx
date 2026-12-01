
"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { api } from "@/lib/api";

type Service = {
  _id: string;
  name: string;
  category: string;
  location: string;
  price: string;
  description: string;
  image?: string;
  status: string;
  isActive?: boolean;
};

const categories = [
  "Photography & Videography",
  "Wedding Venues",
  "Decoration & Florist",
  "Catering Services",
  "Makeup & Styling",
  "Wedding Fashion",
];

const benefits = [
  {
    title: "Trusted Vendors",
    description:
      "Discover wedding service providers and choose the right vendors for your special day.",
  },
  {
    title: "Easy Booking",
    description:
      "Find services and send booking requests easily from one platform.",
  },
  {
    title: "Everything in One Place",
    description:
      "Explore venues, photography, decoration, catering and more in one place.",
  },
];

const steps = [
  {
    number: "01",
    title: "Explore Services",
    description:
      "Browse wedding services and find the options that match your needs.",
  },
  {
    number: "02",
    title: "Choose a Vendor",
    description:
      "View service details and select the vendor you prefer.",
  },
  {
    number: "03",
    title: "Request Booking",
    description:
      "Submit your booking request and track its status from your dashboard.",
  },
];

export default function Home() {
  const [services, setServices] = useState<Service[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchServices = async () => {
      try {
        const result = await api.get<{ data: Service[] }>("/api/services");

        const approvedServices = (result.data || []).filter(
          (service) =>
            service.status === "approved" && service.isActive !== false
        );

        setServices(approvedServices.slice(0, 6));
      } catch (error) {
        console.log(error);
      } finally {
        setLoading(false);
      }
    };

    fetchServices();
  }, []);

  return (
    <main>
      {/* Hero Section */}
      <section className="relative min-h-[550px] flex items-center">
        <Image
          src="/wedding-hero.png"
          alt="Beautiful outdoor wedding decoration"
          fill
          priority
          className="object-cover"
        />

        <div className="absolute inset-0 bg-black/45"></div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="relative z-10 max-w-7xl mx-auto px-6 py-20 text-white"
        >
          <p className="text-[#E8C58A] font-semibold uppercase tracking-widest">
            Welcome to WedPlan
          </p>

          <h1 className="text-4xl md:text-6xl font-bold max-w-2xl mt-4 leading-tight">
            Plan Your Dream Wedding With Us
          </h1>

          <p className="max-w-xl mt-5 text-lg text-gray-100">
            Discover trusted wedding vendors and find everything
            you need to make your special day unforgettable.
          </p>

          <Link
            href="/services"
            className="inline-block mt-8 bg-[#245C45] hover:bg-[#173F31] text-white px-7 py-3 rounded-md font-semibold transition"
          >
            Explore Wedding Services
          </Link>
        </motion.div>
      </section>

      {/* Featured Services */}
      <section className="max-w-7xl mx-auto px-4 py-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <h2 className="text-3xl font-bold text-[#245C45]">
            Featured Services
          </h2>

          <p className="mt-3 text-gray-600">
            Explore our popular wedding services.
          </p>
        </motion.div>

        {loading ? (
          <p className="text-center mt-10">Loading services...</p>
        ) : services.length === 0 ? (
          <p className="text-center mt-10 text-gray-500">
            No services available yet.
          </p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-10">
            {services.map((service, index) => (
              <motion.div
                key={service._id}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                className="border rounded-lg p-6 shadow-sm hover:shadow-md transition"
              >
                {service.image && (
                  <div className="relative w-full h-48 mb-4">
                    <Image
                      src={service.image}
                      alt={service.name}
                      fill
                      className="object-cover rounded-md"
                    />
                  </div>
                )}

                <h3 className="text-xl font-semibold text-[#245C45]">
                  {service.name}
                </h3>

                <p className="mt-3 text-gray-600">
                  Category: {service.category}
                </p>

                <p className="text-gray-600">
                  Location: {service.location}
                </p>

                <p className="mt-2 font-semibold">
                  Price: {service.price}
                </p>

                <Link
                  href={`/services/${service._id}`}
                  className="inline-block mt-5 bg-[#245C45] text-white px-4 py-2 rounded-md hover:bg-[#173F31]"
                >
                  View Details
                </Link>
              </motion.div>
            ))}
          </div>
        )}

        <div className="text-center mt-10">
          <Link
            href="/services"
            className="inline-block border border-[#245C45] text-[#245C45] px-6 py-3 rounded-md hover:bg-[#245C45] hover:text-white transition"
          >
            View All Services
          </Link>
        </div>
      </section>

      {/* Wedding Service Categories */}
      <section className="max-w-7xl mx-auto px-4 py-16">
        <div className="text-center">
          <h2 className="text-3xl font-bold text-[#245C45]">
            Wedding Service Categories
          </h2>

          <p className="mt-3 text-gray-600">
            Explore services by category.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-10">
          {categories.map((category) => (
            <Link
              key={category}
              href={`/services?category=${encodeURIComponent(category)}`}
              className="border rounded-lg p-8 text-center shadow-sm hover:shadow-md hover:bg-[#f4f3ed] transition"
            >
              <h3 className="text-lg font-semibold text-[#245C45]">
                {category}
              </h3>

              <p className="mt-2 text-gray-600">
                Explore Services →
              </p>
            </Link>
          ))}
        </div>
      </section>

      {/* Why Choose WedPlan */}
      <section className="bg-[#f4f3ed] py-16 px-4">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center"
          >
            <h2 className="text-3xl font-bold text-[#245C45]">
              Why Choose WedPlan?
            </h2>

            <p className="mt-3 text-gray-600">
              We make your wedding planning easier and more convenient.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-10">
            {benefits.map((benefit, index) => (
              <motion.div
                key={benefit.title}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                className="bg-white rounded-lg p-8 text-center shadow-sm"
              >
                <h3 className="text-xl font-semibold text-[#245C45]">
                  {benefit.title}
                </h3>

                <p className="mt-3 text-gray-600">
                  {benefit.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="max-w-7xl mx-auto px-4 py-16">
        <div className="text-center">
          <h2 className="text-3xl font-bold text-[#245C45]">
            How It Works
          </h2>

          <p className="mt-3 text-gray-600">
            Plan your wedding in three simple steps.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-10">
          {steps.map((step, index) => (
            <motion.div
              key={step.number}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
              className="border rounded-lg p-8 text-center shadow-sm"
            >
              <p className="text-3xl font-bold text-[#C49A5A]">
                {step.number}
              </p>

              <h3 className="text-xl font-semibold text-[#245C45] mt-4">
                {step.title}
              </h3>

              <p className="mt-3 text-gray-600">
                {step.description}
              </p>
            </motion.div>
          ))}
        </div>
      </section>
    </main>
  );
}
