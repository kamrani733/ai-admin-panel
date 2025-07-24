import LoginForm from "@/components/auth/LoginForm";

export default function LoginPage() {
  console.log("Rendering login page"); // Add this debug log
  
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <LoginForm />
    </div>
  );
}
