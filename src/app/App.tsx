import { RouterProvider } from "react-router";
import { router } from "./routes";
import { Toaster } from "sonner";

export default function App() {
  return (
    <>
      <RouterProvider router={router} />
      <Toaster position="bottom-right" toastOptions={{ style: { background: '#FBF4EB', color: '#1E1E1E', border: '1px solid #E8D8D2' } }} />
    </>
  );
}
