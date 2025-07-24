import ProtectedRoute from "@/components/common/ProtectedRoute";
import MainLayout from "@/components/layout/MainLayout";

export default function Home() {
  return (
    <ProtectedRoute>
      <MainLayout>
        <div className="min-h-screen flex items-center justify-center bg-gray-100">
          <h1 className="text-4xl font-bold text-blue-600">
            Welcome to AI Admin Panel
          </h1>
        </div>
      </MainLayout>
    </ProtectedRoute>
  );
}
