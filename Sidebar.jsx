import { Link } from "react-router-dom";
import { FaHospital, FaAmbulance, FaExclamationTriangle, FaMapMarkedAlt, FaTachometerAlt } from "react-icons/fa";

export default function Sidebar() {
  return (
    <div className="w-60 bg-gray-900 p-4 space-y-6 text-gray-200">

      {/* LOGO */}
      <div className="flex items-center gap-2 text-xl font-bold text-white">
        <FaHospital className="text-blue-400" />
        ResQCare
      </div>

      <nav className="space-y-3 text-sm">

        <Link
          to="/"
          className="flex items-center gap-3 hover:text-blue-400 transition"
        >
          <FaTachometerAlt />
          Dashboard
        </Link>

        <Link
          to="/ambulance"
          className="flex items-center gap-3 hover:text-blue-400 transition"
        >
          <FaAmbulance />
          Ambulance
        </Link>

        <Link
          to="/emergency"
          className="flex items-center gap-3 hover:text-blue-400 transition"
        >
          <FaExclamationTriangle />
          Emergency
        </Link>

        <Link
          to="/map"
          className="flex items-center gap-3 hover:text-blue-400 transition"
        >
          <FaMapMarkedAlt />
          Map
        </Link>

      </nav>

    </div>
  );
}