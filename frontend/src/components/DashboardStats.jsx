import { motion } from "framer-motion";
import {
  FiBookOpen,
  FiUsers,
  FiActivity,
  FiCheckCircle,
} from "react-icons/fi";

const stats = [
  {
    title: "Total Courses",
    value: "12",
    icon: FiBookOpen,
    gradient: "from-blue-500 to-indigo-500",
  },
  {
    title: "Books Read",
    value: "38",
    icon: FiCheckCircle,
    gradient: "from-emerald-500 to-teal-500",
  },
  {
    title: "Active Sessions",
    value: "3",
    icon: FiActivity,
    gradient: "from-orange-500 to-amber-500",
  },
  {
    title: "Profile Completion",
    value: "85%",
    icon: FiUsers,
    gradient: "from-pink-500 to-rose-500",
  },
];

function DashboardStats() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6 mb-8">
      {stats.map((item, index) => (
        <motion.div
          key={item.title}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: index * 0.1 }}
          whileHover={{ y: -4 }}
          className="
            bg-white rounded-2xl shadow-lg p-5
            border border-slate-100
            hover:shadow-xl transition
          "
        >
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-slate-500">{item.title}</p>
              <h3 className="text-2xl font-bold text-slate-800 mt-1">
                {item.value}
              </h3>
            </div>

            <div
              className={`
                w-12 h-12 rounded-xl flex items-center justify-center
                bg-gradient-to-r ${item.gradient}
                text-white text-xl
              `}
            >
              <item.icon />
            </div>
          </div>
        </motion.div>
      ))}
    </div>
  );
}

export default DashboardStats;
