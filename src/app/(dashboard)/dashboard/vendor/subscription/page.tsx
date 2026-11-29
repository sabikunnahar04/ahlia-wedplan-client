
"use client";

import { useEffect, useState } from "react";
import { toast } from "sonner";
import api from "@/lib/api";

type UserResponse = {
  success: boolean;
  data: {
    name: string;
    email: string;
    role: string;
    subscriptionPlan?: string;
    subscriptionExpiresAt?: string;
  };
};

type CheckoutResponse = {
  success: boolean;
  message: string;
  data: {
    redirectUrl: string;
  };
};

const VendorSubscriptionPage = () => {
  const [loading, setLoading] = useState(false);
  const [profileLoading, setProfileLoading] = useState(true);
  const [subscriptionPlan, setSubscriptionPlan] = useState("free");
  const [subscriptionExpiresAt, setSubscriptionExpiresAt] =
    useState<string | null>(null);

  useEffect(() => {
    const getProfile = async () => {
      try {
        const result = await api.get<UserResponse>("/api/users/me");

        if (result.success) {
          setSubscriptionPlan(
            result.data.subscriptionPlan || "free"
          );

          setSubscriptionExpiresAt(
            result.data.subscriptionExpiresAt || null
          );
        }
      } catch (error) {
        console.error(error);
        toast.error("Unable to load subscription information.");
      } finally {
        setProfileLoading(false);
      }
    };

    getProfile();
  }, []);

  const handleUpgrade = async () => {
    try {
      setLoading(true);

      const result = await api.post<CheckoutResponse>(
        "/api/subscription/create-checkout-session"
      );

      if (result.success && result.data.redirectUrl) {
        window.location.href = result.data.redirectUrl;
      }
    } catch (error) {
      console.error(error);
      toast.error("Unable to start payment. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  if (profileLoading) {
    return (
      <div className="p-6">
        <h1 className="text-2xl font-bold text-[#245C45]">
          Subscription
        </h1>
        <p className="mt-4 text-gray-600">
          Loading subscription information...
        </p>
      </div>
    );
  }

  const isPremium = subscriptionPlan === "premium";

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold text-[#245C45]">
        Subscription
      </h1>

      <p className="mt-2 text-gray-600">
        Manage your subscription plan.
      </p>

      <div className="mt-6 rounded-xl border border-[#245C45] bg-[#f4f3ed] p-5">
        <p className="text-sm text-gray-600">
          Current Plan
        </p>

        <h2 className="mt-1 text-2xl font-bold capitalize text-[#245C45]">
          {subscriptionPlan}
        </h2>

        {isPremium && subscriptionExpiresAt && (
          <p className="mt-2 text-sm text-gray-600">
            Premium expires on:{" "}
            {new Date(subscriptionExpiresAt).toLocaleDateString()}
          </p>
        )}
      </div>

      <div className="mt-8 grid gap-6 md:grid-cols-2">
        {/* Free Plan */}
        <div className="rounded-xl border p-6">
          <h2 className="text-xl font-bold text-[#245C45]">
            Free Plan
          </h2>

          <p className="mt-3 text-3xl font-bold">
            $0
            <span className="text-sm font-normal text-gray-500">
              {" "}/ month
            </span>
          </p>

          <ul className="mt-6 space-y-3 text-gray-600">
            <li>✓ Maximum 3 active services</li>
            <li>✓ Basic dashboard</li>
            <li>✓ Booking request management</li>
          </ul>

          <button
            disabled
            className="mt-8 w-full rounded-lg bg-gray-200 py-3 font-medium text-gray-600"
          >
            {isPremium ? "Free Plan" : "Current Plan"}
          </button>
        </div>

        {/* Premium Plan */}
        <div className="rounded-xl border-2 border-[#245C45] p-6">
          <h2 className="text-xl font-bold text-[#245C45]">
            Premium Plan
          </h2>

          <p className="mt-3 text-3xl font-bold">
            $19.99
            <span className="text-sm font-normal text-gray-500">
              {" "} / one-time
            </span>
          </p>

          <ul className="mt-6 space-y-3 text-gray-600">
            <li>✓ Unlimited active services</li>
            <li>✓ Premium Vendor Badge</li>
            <li>✓ Basic dashboard</li>
            <li>✓ Booking request management</li>
            <li>✓ 1 year Premium access</li>
          </ul>

          <button
            onClick={handleUpgrade}
            disabled={loading || isPremium}
            className="mt-8 w-full rounded-lg bg-[#245C45] py-3 font-medium text-white hover:bg-[#173F31] disabled:cursor-not-allowed disabled:opacity-60"
          >
            {isPremium
              ? "Current Premium Plan"
              : loading
                ? "Please wait..."
                : "Upgrade to Premium"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default VendorSubscriptionPage;
