import { getPlans } from "@/core/services/api/plans/api";
import { redirect } from "next/navigation";
import { cookies } from "next/headers";

export default async function Plans() {
  const cookieStore = await cookies();
  const token = cookieStore.get("auth-token");

  if (!token) {
    redirect("/login");
  }

  try {
    const { data: plan } = await getPlans(token.value);

    if (!plan) {
      return (
        <div className="p-6 max-w-4xl mx-auto">
          <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
            <p className="text-yellow-700">No plan information available.</p>
          </div>
        </div>
      );
    }

    return (
      <div className="p-6 max-w-4xl mx-auto">
        <h1 className="text-2xl font-bold mb-6">Current Plan</h1>

        <div className="bg-white rounded-lg shadow-md p-6">
          <h2 className="text-xl font-semibold text-blue-600">
            {plan.planTitle}
          </h2>
          <p className="text-gray-600 mt-2">{plan.planDescription}</p>

          <div className="mt-4 space-y-2">
            <div className="flex justify-between border-b pb-2">
              <span className="text-gray-600">Chat Usage</span>
              <span className="font-medium">
                {plan.chatUsed} / {plan.chatLimit}
              </span>
            </div>

            <div className="flex justify-between border-b pb-2">
              <span className="text-gray-600">Expires On</span>
              <span className="font-medium">
                {new Date(plan.expireAt).toLocaleDateString()}
              </span>
            </div>

            <div className="flex justify-between pb-2">
              <span className="text-gray-600">Plan Status</span>
              <span
                className={`font-medium ${
                  plan.deleted ? "text-red-600" : "text-green-600"
                }`}
              >
                {plan.deleted ? "Inactive" : "Active"}
              </span>
            </div>
          </div>
        </div>
      </div>
    );
  } catch (error: any) {
    if (error.code === 401) {
      redirect("/login");
    }

    return (
      <div className="p-6 max-w-4xl mx-auto">
        <div className="bg-red-50 border border-red-200 rounded-lg p-4">
          <p className="text-red-700">
            {error.message ||
              "An error occurred while loading plan information."}
          </p>
        </div>
      </div>
    );
  }
}
