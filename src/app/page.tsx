import ProtectedRoute from '@/components/common/ProtectedRoute';

export default function Home() {
  return (
    <ProtectedRoute>
      <div className="min-h-screen flex items-center justify-center bg-gray-100">
        <h1 className="text-4xl font-bold text-blue-600">
          Welcome to AI Admin Panel
        </h1>
      </div>
    </ProtectedRoute>
  );
}
