import { Link } from "react-router-dom";

const NotFound = () => {
  return (
    <section className="px-5 py-24 text-center">
      <h1 className="text-4xl font-bold text-[#25252c]">404</h1>
      <p className="mt-2 text-sm text-[#77717e]">Ye page maujood nahi hai.</p>
      <Link
        to="/"
        className="mt-6 inline-block text-sm font-semibold text-[#7349b5] hover:underline"
      >
        Back to home
      </Link>
    </section>
  );
};

export default NotFound;