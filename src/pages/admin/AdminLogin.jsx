import { useNavigate } from "react-router-dom";
import Button from "../../components/Button";

const AdminLogin = () => {
  const navigate = useNavigate();

  return (
    <div className="flex min-h-screen items-center justify-center bg-ice px-6">
      <div className="w-full max-w-md rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">
        <div className="text-center">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-primary text-white text-sm font-bold">
            AS
          </div>
          <h1 className="mt-4 text-2xl font-semibold text-slate-900">Admin Login</h1>
          <p className="mt-2 text-sm text-slate-600">
            Mock login screen. No authentication required.
          </p>
        </div>
        <form
          className="mt-8 space-y-4"
          onSubmit={(event) => {
            event.preventDefault();
            navigate("/admin/projects");
          }}
        >
          <input className="input-base" placeholder="Email" type="email" required />
          <input className="input-base" placeholder="Password" type="password" required />
          <Button type="submit" className="w-full justify-center">
            Enter Admin
          </Button>
        </form>
      </div>
    </div>
  );
};

export default AdminLogin;
