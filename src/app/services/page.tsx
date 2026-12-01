
"use client";

import { useEffect, useState } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { api } from "@/lib/api";

type Service = {
    _id: string;
    name: string;
    category: string;
    location: string;
    price: string;
    description: string;
    status: string;
    image?: string;
    isActive?: boolean;
};

export default function BrowseServicesPage() {
    const searchParams = useSearchParams();
    const router = useRouter();

    const category = searchParams.get("category") || "all";

    const [services, setServices] = useState<Service[]>([]);
    const [loading, setLoading] = useState(true);

    const [search, setSearch] = useState("");
    const [location, setLocation] = useState("all");
    const [sort, setSort] = useState("default");

    useEffect(() => {
        const fetchServices = async () => {
            try {
                const result = await api.get<{ data: Service[] }>("/api/services");

                setServices(
                    (result.data || []).filter(
                        (service) =>
                            service.status === "approved" &&
                            service.isActive !== false
                    )
                );
            } catch (error) {
                console.log(error);
            } finally {
                setLoading(false);
            }
        };

        fetchServices();
    }, []);

    const categories = [
        ...new Set(services.map((service) => service.category))
    ];

    const locations = [
        ...new Set(services.map((service) => service.location))
    ];

    const filteredServices = services
        .filter((service) => {
            const matchesSearch = service.name
                .toLowerCase()
                .includes(search.toLowerCase());

            const matchesCategory =
                category === "all" ||
                service.category.trim().toLowerCase() ===
                category.trim().toLowerCase();

            const matchesLocation =
                location === "all" || service.location === location;

            return matchesSearch && matchesCategory && matchesLocation;
        })
        .sort((a, b) => {
            const priceA = Number(String(a.price).replace(/[^0-9.]/g, ""));
            const priceB = Number(String(b.price).replace(/[^0-9.]/g, ""));

            if (sort === "low") {
                return priceA - priceB;
            }

            if (sort === "high") {
                return priceB - priceA;
            }

            return 0;
        });

    return (
        <div className="max-w-7xl mx-auto px-4 py-10">
            <h1 className="text-3xl font-bold text-[#245C45]">
                Browse Services
            </h1>

            <p className="mt-2 text-gray-600">
                Find the perfect services for your wedding.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mt-6">
                <input
                    type="text"
                    placeholder="Search by service name..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    className="w-full border rounded-md p-3"
                />

                <select
                    value={category}
                    onChange={(e) => {
                        const value = e.target.value;

                        if (value === "all") {
                            router.push("/services");
                        } else {
                            router.push(
                                `/services?category=${encodeURIComponent(value)}`
                            );
                        }
                    }}
                    className="border rounded-md p-3"
                >
                    <option value="all">All Categories</option>

                    {categories.map((item) => (
                        <option key={item} value={item}>
                            {item}
                        </option>
                    ))}
                </select>

                <select
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                    className="border rounded-md p-3"
                >
                    <option value="all">All Locations</option>

                    {locations.map((item) => (
                        <option key={item} value={item}>
                            {item}
                        </option>
                    ))}
                </select>

                <select
                    value={sort}
                    onChange={(e) => setSort(e.target.value)}
                    className="border rounded-md p-3"
                >
                    <option value="default">Sort by Price</option>
                    <option value="low">Price: Low to High</option>
                    <option value="high">Price: High to Low</option>
                </select>
            </div>

            {loading ? (
                <p className="mt-8">Loading services...</p>
            ) : filteredServices.length === 0 ? (
                <p className="mt-8 text-gray-500">
                    No services found.
                </p>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
                    {filteredServices.map((service) => (
                        <div
                            key={service._id}
                            className="border rounded-lg p-5 shadow-sm"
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

                            <h2 className="text-xl font-semibold text-[#245C45]">
                                {service.name}
                            </h2>

                            <p className="mt-2 text-gray-600">
                                Category: {service.category}
                            </p>

                            <p className="text-gray-600">
                                Location: {service.location}
                            </p>

                            <p className="mt-2 font-semibold">
                                Price: {service.price}
                            </p>

                            <p className="mt-2 text-gray-600">
                                {service.description}
                            </p>

                            <Link
                                href={`/services/${service._id}`}
                                className="inline-block mt-4 bg-[#245C45] text-white px-4 py-2 rounded-md"
                            >
                                View Details
                            </Link>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}
